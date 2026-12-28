import { getState } from "./store";

let ctx: AudioContext | undefined;
export function cue(freq = 520, length = 0.08) {
  if (getState().muted) return;
  ctx ??= new AudioContext();
  void ctx.resume();
  const t = ctx.currentTime, osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.4, t + length);
  gain.gain.setValueAtTime(0.05, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length);
}
