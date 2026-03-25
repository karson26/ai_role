import { renderHook, act } from '@testing-library/react';
import { useTimer } from '../useTimer';

describe('useTimer hook', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('should initialize with duration 0', () => {
    const { result } = renderHook(() => useTimer());
    expect(result.current.duration).toBe(0);
  });

  test('should start timer and initialize duration to 0', () => {
    const { result } = renderHook(() => useTimer());

    act(() => {
      result.current.startTimer();
    });

    expect(result.current.duration).toBe(0);
  });

  test('should stop timer', () => {
    const { result } = renderHook(() => useTimer());

    act(() => {
      result.current.startTimer();
    });

    act(() => {
      result.current.stopTimer();
    });

    // 停止后，再次启动应该重置为0
    act(() => {
      result.current.startTimer();
    });

    expect(result.current.duration).toBe(0);
  });

  test('should reset duration when starting timer again', () => {
    const { result } = renderHook(() => useTimer());

    act(() => {
      result.current.startTimer();
    });

    act(() => {
      result.current.stopTimer();
    });

    act(() => {
      result.current.startTimer();
    });

    expect(result.current.duration).toBe(0);
  });
});