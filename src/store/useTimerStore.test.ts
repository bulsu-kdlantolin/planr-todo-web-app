import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { useTimerStore } from './useTimerStore';
import { audioManager } from '../utils/audio';

describe('useTimerStore', () => {
  beforeEach(() => {
    vi.spyOn(audioManager, 'startAmbient').mockImplementation(() => {});
    vi.spyOn(audioManager, 'stopAmbient').mockImplementation(() => {});
    useTimerStore.getState().resetTimer();
    useTimerStore.getState().setFocusSessions([]);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('sets presets correctly', () => {
    useTimerStore.getState().setPreset('deep', 50);
    expect(useTimerStore.getState().currentPreset).toBe('deep');
    expect(useTimerStore.getState().durationSec).toBe(50 * 60);
    expect(useTimerStore.getState().remainingSec).toBe(50 * 60);
  });

  it('toggles timer running state', () => {
    expect(useTimerStore.getState().isRunning).toBe(false);
    useTimerStore.getState().toggleTimer();
    expect(useTimerStore.getState().isRunning).toBe(true);
    useTimerStore.getState().toggleTimer();
    expect(useTimerStore.getState().isRunning).toBe(false);
  });

  it('sets ambient type', () => {
    useTimerStore.getState().setAmbientType('rain');
    expect(useTimerStore.getState().ambientType).toBe('rain');
    useTimerStore.getState().setAmbientType('none');
    expect(useTimerStore.getState().ambientType).toBe('none');
  });

  it('stops ambient audio when paused and resumes it when the timer starts again', () => {
    useTimerStore.getState().setAmbientType('rain');
    useTimerStore.getState().startTimer();
    useTimerStore.getState().pauseTimer();

    expect(useTimerStore.getState().isRunning).toBe(false);
    expect(audioManager.stopAmbient).toHaveBeenCalled();

    useTimerStore.getState().startTimer();

    expect(useTimerStore.getState().isRunning).toBe(true);
    expect(audioManager.startAmbient).toHaveBeenCalledWith('rain');
  });

  it('completes session and logs focus session', async () => {
    const session = await useTimerStore.getState().completeSession('Deep Architecture Review');

    expect(session.id).toBeDefined();
    expect(session.taskTitle).toBe('Deep Architecture Review');
    expect(useTimerStore.getState().focusSessions.length).toBe(1);
  });
});
