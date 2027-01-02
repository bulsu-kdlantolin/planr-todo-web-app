import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { audioManager } from './audio';

describe('AudioManager Audio Synthesizer', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'Audio',
      vi.fn(() => ({
        src: '',
        loop: false,
        volume: 0,
        currentTime: 0,
        play: vi.fn().mockResolvedValue(undefined),
        pause: vi.fn()
      }))
    );
    audioManager.init();
    audioManager.setVolume(0.5);
  });

  afterEach(() => {
    audioManager.stopAmbient();
    vi.unstubAllGlobals();
  });

  it('initializes and manages volume correctly', () => {
    expect(audioManager.getVolume()).toBe(0.5);
    audioManager.setVolume(0.8);
    expect(audioManager.getVolume()).toBe(0.8);

    // Test volume boundary limits
    audioManager.setVolume(1.5);
    expect(audioManager.getVolume()).toBe(1);

    audioManager.setVolume(-0.5);
    expect(audioManager.getVolume()).toBe(0);
  });

  it('triggers playTick and playChime without throwing errors', () => {
    expect(() => audioManager.playTick()).not.toThrow();
    expect(() => audioManager.playChime()).not.toThrow();
  });

  it('triggers task and item sound effects without throwing errors', () => {
    expect(() => audioManager.playTaskComplete()).not.toThrow();
    expect(() => audioManager.playTaskUncomplete()).not.toThrow();
    expect(() => audioManager.playSubtaskComplete()).not.toThrow();
    expect(() => audioManager.playDelete()).not.toThrow();
    expect(() => audioManager.playTaskCreate()).not.toThrow();
  });

  it('manages soundEffectsEnabled toggle correctly', () => {
    audioManager.setSoundEffectsEnabled(true);
    expect(audioManager.isSoundEffectsEnabled()).toBe(true);
    expect(() => audioManager.playTaskComplete()).not.toThrow();

    audioManager.setSoundEffectsEnabled(false);
    expect(audioManager.isSoundEffectsEnabled()).toBe(false);
    // When disabled, methods should safely short-circuit
    expect(() => audioManager.playTaskComplete()).not.toThrow();
    expect(() => audioManager.playDelete()).not.toThrow();
    expect(() => audioManager.playTaskCreate()).not.toThrow();

    // Re-enable for subsequent tests
    audioManager.setSoundEffectsEnabled(true);
  });

  it('triggers reminder sound variations without throwing errors', () => {
    expect(() => audioManager.playBell()).not.toThrow();
    expect(() => audioManager.playMarimba()).not.toThrow();
    expect(() => audioManager.playBeep()).not.toThrow();
    expect(() => audioManager.playHarp()).not.toThrow();
    expect(() => audioManager.playReminderSound('chime')).not.toThrow();
    expect(() => audioManager.playReminderSound('bell')).not.toThrow();
    expect(() => audioManager.playReminderSound('marimba')).not.toThrow();
    expect(() => audioManager.playReminderSound('beep')).not.toThrow();
    expect(() => audioManager.playReminderSound('harp')).not.toThrow();
  });

  it('starts and stops ambient soundscapes smoothly', () => {
    expect(() => audioManager.startAmbient('rain')).not.toThrow();
    expect(() => audioManager.startAmbient('forest')).not.toThrow();
    expect(() => audioManager.startAmbient('drone')).not.toThrow();
    expect(() => audioManager.startAmbient('noise')).not.toThrow();
    expect(() => audioManager.stopAmbient()).not.toThrow();
  });

  it('plays the bundled field recording and stops it even while play is pending', async () => {
    let resolvePlay!: () => void;
    const playPromise = new Promise<void>((resolve) => {
      resolvePlay = resolve;
    });
    const audio = {
      src: '',
      loop: false,
      volume: 0,
      currentTime: 0,
      play: vi.fn(() => playPromise),
      pause: vi.fn()
    };
    vi.stubGlobal('Audio', vi.fn(() => audio));

    audioManager.startAmbient('rain');

    expect(audio.src).toBe('/audio/rain.ogg');
    expect(audio.loop).toBe(true);
    expect(audio.play).toHaveBeenCalledOnce();

    audioManager.stopAmbient();
    expect(audio.pause).toHaveBeenCalledOnce();

    resolvePlay();
    await playPromise;
    await Promise.resolve();
    expect(audio.pause).toHaveBeenCalledTimes(2);
  });
});
