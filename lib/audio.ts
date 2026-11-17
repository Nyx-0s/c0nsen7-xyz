/* Choral-orchestral ambient score — the epic choral style, written
   from scratch: formant-filtered synthetic choir singing a slow modal
   progression (Am – F – C – G), low strings under it, and a long
   orchestral swell over the whole bed. This is an original
   composition engine, not any existing soundtrack — no melody is
   reproduced.

   To use a real licensed recording instead, drop an mp3 at
   public/audio/score.mp3 — it is detected on first enable and plays
   on loop in place of the synthesizer.

   Synthesized, no autoplay, created on first user gesture only. */

const TRACK_PATH = '/audio/score.mp3';

/** open, chant-like voicings — fifths and octaves only, in the
    archaic manner of a monastic choir (harmony idiom, no melody) */
const PROGRESSION: { notes: [number, number, number, number]; bass: [number, number] }[] = [
  { notes: [110.0, 164.81, 220.0, 329.63], bass: [55.0, 110.0] }, // A E A E
  { notes: [87.31, 130.81, 174.61, 261.63], bass: [43.65, 87.31] }, // F C F C
  { notes: [130.81, 196.0, 261.63, 392.0], bass: [65.41, 130.81] }, // C G C G
  { notes: [98.0, 146.83, 196.0, 293.66], bass: [49.0, 98.0] }, // G D G D
];

const CHORD_MS = 14000;

/** vowel formants for "ah" — F1 F2 F3, shifted per voice register */
const FORMANTS: [number, number, number][] = [
  [660, 1080, 2650],
  [700, 1150, 2750],
  [760, 1250, 2900],
  [820, 1360, 3050],
];

const VOICE_GAINS = [0.1, 0.09, 0.075, 0.06];

class AmbientEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private voiceOscs: OscillatorNode[] = [];
  private bassOscs: OscillatorNode[] = [];
  private chordIndex = 0;
  private chordTimer = 0;
  private running = false;

  /** drop-in licensed track, if present */
  private track: HTMLAudioElement | null = null;
  private trackChecked = false;

  private async detectTrack(): Promise<boolean> {
    if (this.trackChecked) return !!this.track;
    this.trackChecked = true;
    try {
      const head = await fetch(TRACK_PATH, { method: 'HEAD' });
      if (!head.ok) return false;
      const el = new Audio(TRACK_PATH);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;
      this.track = el;
      return true;
    } catch {
      return false;
    }
  }

  private buildSynth(): boolean {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return false;

    const ctx = new Ctor();

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -22;
    comp.knee.value = 26;
    comp.ratio.value = 3;
    comp.attack.value = 0.04;
    comp.release.value = 0.4;

    // orchestral swell: the bed breathes in long arcs
    const swell = ctx.createGain();
    swell.gain.value = 0.72;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(swell);
    swell.connect(comp);
    comp.connect(ctx.destination);

    const swellLfo = ctx.createOscillator();
    swellLfo.frequency.value = 1 / 16; // 16-second arc
    const swellDepth = ctx.createGain();
    swellDepth.gain.value = 0.24;
    swellLfo.connect(swellDepth).connect(swell.gain);
    swellLfo.start();

    const chord = PROGRESSION[0];

    // --- choir: saw pair per voice through parallel formant filters ---
    FORMANTS.forEach((formants, i) => {
      const freq = chord.notes[i];

      const voiceGain = ctx.createGain();
      voiceGain.gain.value = VOICE_GAINS[i];
      voiceGain.connect(master);

      // subtle vibrato — choirs are never perfectly still
      const vib = ctx.createOscillator();
      vib.frequency.value = 4.2 + i * 0.3;
      const vibDepth = ctx.createGain();
      vibDepth.gain.value = 1.3; // ±1.3 cents — chant stillness
      vib.connect(vibDepth);
      vib.start();

      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = freq;
      vibDepth.connect(osc.detune);

      const osc2 = ctx.createOscillator();
      osc2.type = 'sawtooth';
      osc2.frequency.value = freq;
      osc2.detune.value = 7 + i * 2;
      vibDepth.connect(osc2.detune);

      formants.forEach((f, fi) => {
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = f;
        bp.Q.value = fi === 0 ? 5 : 7 + fi * 2;
        const fg = ctx.createGain();
        fg.gain.value = fi === 0 ? 1 : fi === 1 ? 0.7 : 0.4;
        osc.connect(bp).connect(fg).connect(voiceGain);
        osc2.connect(bp);
      });

      osc.start();
      osc2.start();
      this.voiceOscs.push(osc, osc2);
    });

    // --- low strings: dark bowed foundation -------------------------
    chord.bass.forEach((f, i) => {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = i === 0 ? 340 : 520;
      lp.Q.value = 0.6;

      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.11 : 0.07;
      lp.connect(g).connect(master);

      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = f;
      osc.detune.value = i === 0 ? -5 : 6;
      osc.connect(lp);
      osc.start();
      this.bassOscs.push(osc);
    });

    // --- breath: a trace of air over the ensemble -------------------
    const air = ctx.createBufferSource();
    air.buffer = this.noiseBuffer(ctx);
    air.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1600;
    bp.Q.value = 0.5;
    const ag = ctx.createGain();
    ag.gain.value = 0.02;
    air.connect(bp).connect(ag).connect(master);
    air.start();

    this.ctx = ctx;
    this.master = master;
    this.scheduleChord();
    return true;
  }

  private noiseBuffer(ctx: AudioContext): AudioBuffer {
    const len = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  /** slow portamento between chords — the ensemble moves as one */
  private scheduleChord() {
    if (!this.running || !this.ctx) return;
    this.chordTimer = window.setTimeout(
      () => {
        this.chordIndex = (this.chordIndex + 1) % PROGRESSION.length;
        const chord = PROGRESSION[this.chordIndex];
        const now = this.ctx!.currentTime;
        this.voiceOscs.forEach((osc, idx) => {
          const slot = Math.floor(idx / 2) % chord.notes.length;
          osc.frequency.setTargetAtTime(chord.notes[slot], now, 1.15);
        });
        this.bassOscs.forEach((osc, i) => {
          osc.frequency.setTargetAtTime(chord.bass[i], now, 1.4);
        });
        this.scheduleChord();
      },
      CHORD_MS + Math.random() * 1600,
    );
  }

  async enable(): Promise<boolean> {
    // a licensed track wins over the synthesizer, if one is present
    if (await this.detectTrack()) {
      const el = this.track!;
      el.currentTime = el.currentTime || 0;
      try {
        await el.play();
      } catch {
        return false;
      }
      this.fadeTrack(0.72, 3.0);
      this.running = true;
      return true;
    }

    if (!this.ctx && !this.buildSynth()) return false;
    const ctx = this.ctx!;
    if (ctx.state === 'suspended') await ctx.resume();
    this.running = true;
    this.scheduleChord();
    const now = ctx.currentTime;
    this.master!.gain.cancelScheduledValues(now);
    this.master!.gain.setValueAtTime(this.master!.gain.value, now);
    this.master!.gain.linearRampToValueAtTime(0.11, now + 3.2);
    return true;
  }

  private fadeTrack(to: number, seconds: number) {
    const el = this.track;
    if (!el) return;
    const from = el.volume;
    const start = performance.now();
    const step = () => {
      if (!this.running) return;
      const t = Math.min(1, (performance.now() - start) / (seconds * 1000));
      el.volume = from + (to - from) * t;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  disable() {
    this.running = false;
    if (this.track) {
      const el = this.track;
      const from = el.volume;
      const start = performance.now();
      const step = () => {
        const t = Math.min(1, (performance.now() - start) / 900);
        el.volume = from * (1 - t);
        if (t < 1) requestAnimationFrame(step);
        else el.pause();
      };
      requestAnimationFrame(step);
      return;
    }
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0, now + 1.2);
    window.clearTimeout(this.chordTimer);
    window.setTimeout(() => {
      if (!this.running && this.ctx && this.ctx.state === 'running')
        this.ctx.suspend();
    }, 1400);
  }

  get isRunning() {
    return this.running;
  }
}

export const ambient = new AmbientEngine();
