"""The mix of the approved Urdu trial: Asma, "Before Islam", read by Amjid.

An example, not a general tool. Every time below was read from the word timings of that one
recording. See docs/audio-guide.md.

Usage: python3 audio-mix-example.py <folder with the mp3 files> <output folder>
Needs: ffmpeg, numpy, pyloudnorm. Input: amjid.mp3, palm.mp3, desert.mp3, battle.mp3, crowd.mp3
"""

import subprocess
import sys

import numpy as np
import pyloudnorm as pyln

SR = 44100
SRC, OUT = sys.argv[1], sys.argv[2]
meter = pyln.Meter(SR)


def load(name, channels, effect='anull'):
    raw = subprocess.run(
        ['ffmpeg', '-v', 'error', '-i', f'{SRC}/{name}', '-af', effect,
         '-ac', str(channels), '-ar', str(SR), '-f', 'f32le', '-'],
        stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, channels).astype(np.float64)


def to_level(sound, lufs):
    return sound * 10 ** ((lufs - meter.integrated_loudness(sound)) / 20)


speech = to_level(load('amjid.mp3', 1)[:, 0], -17)

LEAD, TAIL, END = 2.5, 4.5, 69.4
# (time in the recording, seconds of silence to add). Each time is inside a silence of the voice.
GAPS = [(11.0, 0.8), (31.3, 1.6), (40.64, 1.1), (50.0, 1.6), (57.2, 1.5), (63.1, 1.0)]


def at(t):
    """Time in the finished file for a time in the recording."""
    return LEAD + t + sum(gap for cut, gap in GAPS if t >= cut)


total = at(END) + TAIL
length = int(total * SR)

voice = np.zeros(length)
previous = 0
fade = int(0.01 * SR)
for cut in [cut for cut, _ in GAPS] + [len(speech) / SR]:
    part = speech[int(previous * SR):int(cut * SR)].copy()
    part[:fade] *= np.linspace(0, 1, fade)
    part[-fade:] *= np.linspace(1, 0, fade)
    start = int(at(previous) * SR)
    voice[start:start + len(part)] += part
    previous = cut

background = np.zeros((length, 2))


def put(name, start, end, lufs, fade_in, fade_out, effect='anull', loop=False):
    sound = to_level(load(name, 2, effect), lufs)
    n = int((end - start) * SR)
    if len(sound) < n:
        if not loop:
            sys.exit(f'{name} is too short: {len(sound) / SR:.2f} s for {n / SR:.2f} s')
        sound = np.tile(sound, (n // len(sound) + 1, 1))
    sound = sound[:n].copy()
    a, b = int(fade_in * SR), int(fade_out * SR)
    sound[:a] *= (np.linspace(0, 1, a) ** 2)[:, None]
    sound[-b:] *= (np.linspace(1, 0, b) ** 2)[:, None]
    p = int(start * SR)
    n = min(n, length - p)
    background[p:p + n] += sound[:n]


put('palm.mp3', 0, at(31.3) - 0.2, -34, 1.5, 2.5, loop=True)
put('desert.mp3', at(30.8), at(49.48) + 0.5, -33, 2.0, 0.5, loop=True)
put('battle.mp3', at(40.3), at(49.48) + 0.3, -27, 1.2, 0.5, 'atempo=0.9')
put('crowd.mp3', at(57.7) - 1.3, at(62.65) + 0.1, -28, 0.6, 0.08)
put('palm.mp3', at(67.2), total, -33, 2.0, 3.5)

mix = to_level(voice[:, None] + background, -16)
encoder = subprocess.Popen(
    ['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-',
     '-af', 'alimiter=limit=0.89:level=false', '-b:a', '128k', f'{OUT}/mix.mp3'],
    stdin=subprocess.PIPE)
encoder.communicate(mix.astype(np.float32).tobytes())
if encoder.returncode:
    sys.exit('ffmpeg could not write the file')
print(f'{OUT}/mix.mp3, {total:.1f} s')
