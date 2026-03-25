import { SOUND_SPRITES } from '../types/game';

class SoundService {
  private audioCtx: AudioContext | null = null;
  private sfxBuffer: AudioBuffer | null = null;
  private bgBuffer: AudioBuffer | null = null;
  private bgSource: AudioBufferSourceNode | null = null;
  private isMuted = false;
  private isMusicMuted = false;

  async load() {
    this.audioCtx = new AudioContext();
    try {
      const [sfxResp, bgResp] = await Promise.all([
        fetch('/sounds/towerrush/sounds.mp3'),
        fetch('/sounds/towerrush/background.mp3'),
      ]);
      const [sfxBuf, bgBuf] = await Promise.all([
        this.audioCtx.decodeAudioData(await sfxResp.arrayBuffer()),
        this.audioCtx.decodeAudioData(await bgResp.arrayBuffer()),
      ]);
      this.sfxBuffer = sfxBuf;
      this.bgBuffer = bgBuf;
    } catch (e) {
      console.warn('Failed to load sounds:', e);
    }
  }

  play(name: keyof typeof SOUND_SPRITES) {
    if (this.isMuted || !this.audioCtx || !this.sfxBuffer) return;
    const sprite = SOUND_SPRITES[name];
    if (!sprite) return;

    const source = this.audioCtx.createBufferSource();
    source.buffer = this.sfxBuffer;
    source.connect(this.audioCtx.destination);
    source.start(0, sprite[0] / 1000, sprite[1] / 1000);
  }

  startMusic() {
    if (this.isMusicMuted || !this.audioCtx || !this.bgBuffer || this.bgSource) return;
    this.bgSource = this.audioCtx.createBufferSource();
    this.bgSource.buffer = this.bgBuffer;
    this.bgSource.loop = true;
    this.bgSource.connect(this.audioCtx.destination);
    this.bgSource.start();
  }

  stopMusic() {
    this.bgSource?.stop();
    this.bgSource = null;
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  toggleMusic() {
    this.isMusicMuted = !this.isMusicMuted;
    if (this.isMusicMuted) this.stopMusic();
    else this.startMusic();
    return this.isMusicMuted;
  }
}

export const soundService = new SoundService();
