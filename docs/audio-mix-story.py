"""Mix a full story or a cover from its recorded sections, following the marks in its script.

Step 1, on this computer, needs only Python:
  python3 docs/audio-mix-story.py plan <script.story.md> <words-dir> <lang> > plan.json
  <words-dir>/<lang>1.json ... hold the word times of each recorded section:
  [{"text": "Abu", "start": 0.1, "end": 0.3}, ...]

Step 2, needs ffmpeg, numpy, soundfile and pyloudnorm (the ElevenLabs sandbox has them):
  python3 audio-mix-story.py mix plan.json <in-dir> <out.wav> <times.json> [<words.json>]
  <in-dir> holds v1.mp3, v2.mp3 ... and one mp3 for every sound, such as market.mp3
  <words.json> gets the start of every word, one list per heading or paragraph. Subtitles need it. Only for stories

The title and the first "##" section are recorded together. Every other "##" or "###" section is one recording.
Levels are those of contents/sounds.yaml. See docs/audio-guide.md.
"""
import json, re, sys

CUE = re.compile(r"^\{\{(.*)\}\}$")
QUOTES = "\"“”"


def plan(script, words_dir, lang):
    text = open(script, encoding="utf-8").read().split("---", 2)[2]
    parts = re.split(r"\n(?=###? )", text)
    # A cover has no headings and is one recording.
    parts = [parts[0] + "\n\n" + parts[1]] + parts[2:] if len(parts) > 1 else parts
    words, cues, blocks, quotes, whispers = [], [], [], [], []
    for s, part in enumerate(parts):
        said = json.load(open(f"{words_dir}/{lang}{s + 1}.json", encoding="utf-8"))
        spoken, whispering = [], False
        base = len(words)
        for para in re.split(r"\n\s*\n", part):
            first = True
            for line in (l.strip() for l in para.split("\n")):
                if not line:
                    continue
                cue = CUE.match(line)
                here = base + len(spoken)
                if cue:
                    if cues and cues[-1]["word"] == here:
                        cues[-1]["do"].append(cue[1])
                    else:
                        cues.append({"word": here, "do": [cue[1]]})
                    continue
                for token in re.findall(r"\[[^\]]*\]|[^\s\[]+", re.sub(r"^#+ ", "", line)):
                    if token[0] == "[":
                        if "pause" not in token:
                            whispering = token == "[whispers]"
                        continue
                    here = base + len(spoken)
                    if first and not line.startswith("# "):
                        blocks.append(here)
                    first = False
                    if token[0] in QUOTES:
                        quotes.append(here)
                    if whispering:
                        whispers.append(here)
                    spoken.append(token)
        heard = [w["text"] for w in said]
        if heard != spoken:
            i = next((i for i, (a, b) in enumerate(zip(heard, spoken)) if a != b), min(len(heard), len(spoken)))
            sys.exit(f"section {s + 1}, word {i}: times say {heard[i:i + 4]}, script says {spoken[i:i + 4]}")
        words += [[s, w["start"], w["end"]] for w in said]
    at = lambda i: words[i] if 0 <= i < len(words) else None
    return {
        "sections": len(parts),
        "cues": [{"before": at(c["word"] - 1), "after": at(c["word"]), "do": c["do"]} for c in cues],
        "blocks": [at(i) for i in blocks],
        "quotes": [at(i) for i in quotes],
        "words": [[at(i) for i in range(a, b)] for a, b in zip(blocks, blocks[1:] + [len(words)])],
        "whisper": [at(whispers[0]), at(whispers[-1])] if whispers else None,
    }


LUFS = {"palm-breeze": -34, "desert-wind": -33, "crowd": -28, "battle": -27, "market": -32, "caravan": -31,
        "cave": -34, "footsteps": -27, "cloth-tear": -26, "sacks": -26, "rumble": -26, "pen": -31, "gate": -27,
        "sea": -32}
# How much a sound is lowered while the narrator speaks.
UNDER_VOICE = {"footsteps": 0.32, "crowd": 0.56, "sacks": 0.4, "cloth-tear": 0.4, "rumble": 0.4, "battle": 0.7, "gate": 0.4}
# Seconds a sound is heard alone before the next word.
ALONE = {"crowd": 1.3, "footsteps": 1.5, "battle": 1.5, "sacks": 1.8, "cloth-tear": 2.1, "rumble": 5.2, "gate": 2.5}
SR, LEAD, TAIL = 44100, 2.5, 4.5


def mix(plan, folder, out, times_out, words_out=None):
    import subprocess
    import numpy as np, pyloudnorm as pyln, soundfile as sf

    meter = pyln.Meter(SR)

    def load(name, channels):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{folder}/{name}.mp3", "-ar", str(SR), "-ac",
                        str(channels), f"{folder}/{name}.wav"], check=True)
        return sf.read(f"{folder}/{name}.wav", always_2d=True)[0]

    def level(x, target):
        return x * 10 ** ((target - meter.integrated_loudness(x)) / 20)

    voices, offsets, total = [], [], 0.0
    for i in range(plan["sections"]):
        v = level(load(f"v{i + 1}", 1), -17)[:, 0]
        ramp = np.linspace(0, 1, int(0.02 * SR))
        v[:len(ramp)] *= ramp
        v[-len(ramp):] *= ramp[::-1]
        voices.append(v)
        offsets.append(total)
        total += len(v) / SR
    voice = np.concatenate(voices)
    glob = lambda w: (offsets[w[0]] + w[1], offsets[w[0]] + w[2])

    if plan["whisper"]:
        a, b = (int(t * SR) for t in (glob(plan["whisper"][0])[0], glob(plan["whisper"][1])[1]))
        loud = meter.integrated_loudness(voice[a:b])
        gain = min(1.8, max(1.0, 10 ** ((-20 - loud) / 20)))
        voice[a:b] *= gain
        print(f"whisper {loud:.1f} LUFS, raised x{gain:.2f}")

    hop = SR // 100
    n = len(voice) // hop
    db = 20 * np.log10(np.sqrt((voice[:n * hop].reshape(n, hop) ** 2).mean(1)) + 1e-9)
    quiet = db < -48

    def silence(t0, t1):
        """The longest silence between two times."""
        best, start = (0, 0), None
        lo, hi = max(0, int(t0 * 100)), min(n, int(t1 * 100))
        for i in range(lo, hi + 1):
            if i < hi and quiet[i]:
                start = i if start is None else start
            elif start is not None:
                if i - start > best[1] - best[0]:
                    best = (start, i)
                start = None
        return best[0] / 100, best[1] / 100

    cuts, shift, playing, ringing = [], 0.0, {}, None
    tracks, silences, report = [], [], []
    quotes = [glob(q)[0] for q in plan["quotes"]]

    for cue in plan["cues"]:
        first, last = cue["before"] is None, cue["after"] is None
        if first:
            a = z = 0.0
            now = 0.0
        elif last:
            a, _ = silence(sum(glob(cue["before"])) / 2, total)
            a = a or total
            z, now = None, a + shift + 0.3
        else:
            p, q = glob(cue["before"]), glob(cue["after"])
            a, z = silence(sum(p) / 2, sum(q) / 2)
            if z - a < 0.08:
                a = z = (p[1] + q[0]) / 2
                report.append(f"NO SILENCE at {a:.2f}")
            now = a + shift + 0.15
        begin = now
        # A single sound ends before a quotation, the next mark or its own end.
        if ringing:
            ringing["end"] = min(ringing["end"], now + 1.0)
            inside = [s for s in quotes if ringing["voice"] <= s < a]
            if inside:
                ringing["end"] = min(ringing["end"], inside[0] + shift - 0.1)
            still = ringing["end"] > now
            tracks.append(ringing)
            if still and any(d.startswith("SILENCE") for d in cue["do"]):
                now = ringing["end"]
            ringing = None
        for i, do in enumerate(cue["do"]):
            kind, *rest = do.split()
            if kind == "SILENCE":
                silences.append((now, now + int(rest[0])))
                now += int(rest[0])
                continue
            name, action = rest
            if action == "start":
                playing[name] = {"name": name, "start": now, "in": 1.5}
                now += LEAD if first else ALONE.get(name, 1.0)
            elif action == "stop":
                tracks.append(playing.pop(name) | {"end": now + 0.1, "out": 0.1})
                now += 0.1
            elif action == "fade":
                long = TAIL if last else 1.5 if any(d.startswith("SILENCE") for d in cue["do"][i:]) else 2.5
                # Beside a single sound, the background goes as that sound begins.
                at = ringing["start"] if ringing else now
                tracks.append(playing.pop(name) | {"end": at + long, "out": long})
                if long == 1.5 or last:
                    now += long
            else:
                if ringing:
                    ringing["end"] = min(ringing["end"], now + 0.3)
                    tracks.append(ringing)
                ringing = {"name": name, "start": now, "in": 0.05, "end": now + CLIP[name], "out": 0.8, "voice": z}
                now += ALONE.get(name, 1.5)
        if ringing and not last and any(abs(s - glob(cue["after"])[0]) < 0.01 for s in quotes):
            ringing["end"] = min(ringing["end"], now)
        if last:
            length = now
        else:
            extra = max(0.0, now - (z + shift))
            cuts.append(((a + z) / 2, extra, 0.0 if first else q[0]))
            shift += extra
        report.append(f"{begin:8.2f} +{0 if last else extra:4.2f}  own {0 if last else z - a:4.2f}  {' | '.join(cue['do'])}")
    if ringing:
        tracks.append(ringing)

    moved = lambda t: t + sum(e for _, e, word in cuts if word <= t + 1e-6)
    line = np.zeros(int(length * SR) + SR)
    ramp = np.linspace(0, 1, int(0.02 * SR))
    edges = [0.0] + [c for c, *_ in cuts] + [total]
    for i, (s, e) in enumerate(zip(edges, edges[1:])):
        piece = voice[int(s * SR):int(e * SR)].copy()
        if len(piece) <= 2 * len(ramp):
            continue
        piece[:len(ramp)] *= ramp
        piece[-len(ramp):] *= ramp[::-1]
        at = int((s + sum(x for _, x, _ in cuts[:i])) * SR)
        line[at:at + len(piece)] += piece[:len(line) - at]
    line = line[:int(length * SR)]

    # 1 while the narrator speaks, with soft edges.
    m = len(line) // hop
    active = (20 * np.log10(np.sqrt((line[:m * hop].reshape(m, hop) ** 2).mean(1)) + 1e-9) > -45).astype(float)
    held = np.convolve(active, np.ones(41), "same") > 0
    speaking = np.convolve(held.astype(float), np.ones(25) / 25, "same")
    speaking = np.interp(np.arange(len(line)) / hop, np.arange(m), speaking)

    bed = np.zeros((len(line), 2))
    for t in tracks:
        need = int((t["end"] - t["start"]) * SR)
        if need <= 0:
            continue
        clip = SOUND[t["name"]]
        if t["name"] in ONCE:
            x = np.zeros((need, 2))
            x[:min(need, len(clip))] = clip[:need]
        else:
            f = int(0.5 * SR)
            up = np.sqrt(np.linspace(0, 1, f))[:, None]
            step = clip.copy()
            step[:f] *= up
            step[-f:] *= up[::-1]
            x = np.zeros((need + len(clip), 2))
            for at in range(0, need, len(clip) - f):
                x[at:at + len(clip)] += step[:len(x) - at]
            x = x[:need]
        i, o = (min(int(t[k] * SR), need) for k in ("in", "out"))
        env = np.ones(need)
        env[:i] *= np.linspace(0, 1, i) ** 2
        env[need - o:] *= np.linspace(1, 0, o) ** 2
        s = int(t["start"] * SR)
        need = min(need, len(line) - s)
        duck = 1 - (1 - UNDER_VOICE.get(t["name"], 1.0)) * speaking[s:s + need]
        bed[s:s + need] += (x[:need].T * env[:need] * duck).T

    for s, e in silences:
        part = bed[int(s * SR) + 200:int(e * SR) - 200]
        if np.abs(part).max() > 1e-4:
            print(f"SOUND DURING SILENCE at {s:.2f}")
        if np.abs(line[int(s * SR):int(e * SR)]).max() > 0.02:
            print(f"VOICE DURING SILENCE at {s:.2f}")
    rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
    gaps = []
    for k in range(0, len(line) - 2 * SR, 2 * SR):
        w = slice(k, k + 2 * SR)
        if speaking[w].min() > 0.9 and rms(line[w]) > -35:
            gaps.append((rms(line[w]) - rms(bed[w].mean(1)), k / SR))
    print("\n".join(report))
    print("smallest distance from voice to background, dB at second:", [(round(g, 1), t) for g, t in sorted(gaps)[:6]])
    full = level(line[:, None] + bed, -16)
    sf.write(out, full, SR, subtype="FLOAT")
    json.dump([round(moved(glob(b)[0]), 2) for b in plan["blocks"]], open(times_out, "w"))
    if words_out:
        json.dump([[round(moved(glob(w)[0]), 2) for w in b] for b in plan["words"]], open(words_out, "w"),
                  separators=(",", ":"))
    print(f"length {length:.1f}s, peak {np.abs(full).max():.2f}, {len(silences)} silences checked")


if __name__ == "__main__":
    if sys.argv[1] == "plan":
        print(json.dumps(plan(*sys.argv[2:5]), separators=(",", ":")))
    else:
        import numpy as np, pyloudnorm as pyln, soundfile as sf, subprocess
        data = json.load(open(sys.argv[2]))
        used = {tuple(d.split()[1:]) for c in data["cues"] for d in c["do"] if d.startswith("SOUND")}
        ONCE = {name for name, action in used if action == "once"}
        SOUND, CLIP = {}, {}
        for name in {n for n, _ in used}:
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{sys.argv[3]}/{name}.mp3", "-ar", str(SR), "-ac", "2",
                            f"{sys.argv[3]}/{name}.wav"], check=True)
            x = sf.read(f"{sys.argv[3]}/{name}.wav", always_2d=True)[0]
            SOUND[name] = x * 10 ** ((LUFS[name] - pyln.Meter(SR).integrated_loudness(x)) / 20)
            CLIP[name] = len(x) / SR
        mix(data, *sys.argv[3:7])
