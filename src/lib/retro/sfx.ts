/**
 * Synthesized 16-bit / arcade WebAudio UI sound effects.
 * Zero audio files shipped; muted by default until the user toggles SFX on.
 */

export type RetroSound = 'blip' | 'confirm' | 'type' | 'powerOn' | 'alert' | 'zig'

const STORAGE_KEY = 'land3r-sfx'

class RetroSfx {
  private ctx: AudioContext | null = null
  private enabled = false
  private listeners = new Set<(enabled: boolean) => void>()

  constructor() {
    try {
      this.enabled = localStorage.getItem(STORAGE_KEY) === 'on'
    } catch {
      this.enabled = false
    }
  }

  private ensure(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return null
      this.ctx = new Ctor()
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    return this.ctx
  }

  isEnabled(): boolean {
    return this.enabled
  }

  setEnabled(next: boolean): void {
    this.enabled = next
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off')
    } catch {
      // ignore storage failures in private browsing
    }
    for (const fn of this.listeners) fn(next)
    if (next) this.play('powerOn', true)
  }

  toggle(): boolean {
    this.setEnabled(!this.enabled)
    return this.enabled
  }

  subscribe(fn: (enabled: boolean) => void): () => void {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  private tone(
    ctx: AudioContext,
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    endFreq?: number,
  ) {
    const now = ctx.currentTime + startOffset
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, now)
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration)
    }
    gain.gain.setValueAtTime(volume, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    osc.connect(gain).connect(ctx.destination)
    osc.start(now)
    osc.stop(now + duration + 0.01)
  }

  play(sound: RetroSound, force = false): void {
    if (!this.enabled && !force) return
    const ctx = this.ensure()
    if (!ctx) return

    switch (sound) {
      case 'blip':
        this.tone(ctx, 660, 0, 0.035, 'square', 0.035)
        break
      case 'type':
        this.tone(ctx, 880, 0, 0.018, 'square', 0.018)
        break
      case 'confirm':
        this.tone(ctx, 523.25, 0, 0.055, 'square', 0.04)
        this.tone(ctx, 783.99, 0.05, 0.09, 'square', 0.04)
        break
      case 'powerOn':
        // "MAIN SCREEN TURN ON" rising phosphor sweep
        this.tone(ctx, 180, 0, 0.14, 'sawtooth', 0.035, 920)
        this.tone(ctx, 523.25, 0.12, 0.07, 'square', 0.035)
        this.tone(ctx, 1046.5, 0.18, 0.12, 'square', 0.035)
        break
      case 'alert':
        // "SOMEBODY SET UP US THE BOMB" warning klaxon
        this.tone(ctx, 440, 0, 0.11, 'sawtooth', 0.04, 320)
        this.tone(ctx, 440, 0.14, 0.14, 'sawtooth', 0.04, 280)
        break
      case 'zig':
        // "TAKE OFF EVERY 'ZIG'" launch arpeggio
        this.tone(ctx, 330, 0, 0.07, 'square', 0.04)
        this.tone(ctx, 440, 0.065, 0.07, 'square', 0.04)
        this.tone(ctx, 554.37, 0.13, 0.07, 'square', 0.04)
        this.tone(ctx, 659.25, 0.195, 0.09, 'square', 0.04)
        this.tone(ctx, 880, 0.28, 0.22, 'square', 0.045)
        break
    }
  }
}

export const retroSfx = new RetroSfx()
