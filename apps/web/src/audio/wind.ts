/**
 * A soft wind, made in the browser, behind introductions that have no recording yet.
 * There are no instruments anywhere on the site. Ask the owner before adding music.
 */
export const startWind = (): (() => void) => {
  try {
    const context = new AudioContext();
    const buffer = context.createBuffer(1, context.sampleRate * 4, context.sampleRate);
    const samples = buffer.getChannelData(0);
    let previous = 0;
    for (let i = 0; i < samples.length; i++) {
      previous = 0.985 * previous + 0.015 * (Math.random() * 2 - 1);
      samples[i] = previous * 6;
    }
    const noise = new AudioBufferSourceNode(context, { buffer, loop: true });
    const filter = new BiquadFilterNode(context, { type: 'bandpass', frequency: 420, Q: 0.7 });
    const gusts = new OscillatorNode(context, { frequency: 0.13 });
    const gustDepth = new GainNode(context, { gain: 210 });
    const volume = new GainNode(context, { gain: 0 });
    gusts.connect(gustDepth).connect(filter.frequency);
    noise.connect(filter).connect(volume).connect(context.destination);
    volume.gain.linearRampToValueAtTime(0.16, context.currentTime + 2);
    noise.start();
    gusts.start();

    let stopped = false;
    return () => {
      if (stopped) return;
      stopped = true;
      volume.gain.cancelScheduledValues(context.currentTime);
      volume.gain.setValueAtTime(0.12, context.currentTime);
      volume.gain.linearRampToValueAtTime(0, context.currentTime + 0.6);
      setTimeout(() => void context.close(), 800);
    };
  } catch {
    // No Web Audio. The introduction still works without the wind.
    return () => {};
  }
};
