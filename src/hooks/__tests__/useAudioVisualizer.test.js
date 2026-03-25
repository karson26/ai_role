import { renderHook } from '@testing-library/react';
import { useAudioVisualizer } from '../useAudioVisualizer';

describe('useAudioVisualizer hook', () => {
  let mockGetUserMedia;
  let mockAudioContext;
  let mockAnalyser;
  let mockSource;

  beforeEach(() => {
    mockAnalyser = {
      fftSize: 0,
      frequencyBinCount: 128,
      getByteTimeDomainData: jest.fn(),
    };

    mockSource = {
      connect: jest.fn(),
    };

    mockAudioContext = jest.fn().mockImplementation(() => ({
      createAnalyser: jest.fn(() => mockAnalyser),
      createMediaStreamSource: jest.fn(() => mockSource),
      close: jest.fn(),
      state: 'running',
    }));

    mockGetUserMedia = jest.fn().mockResolvedValue({});

    Object.defineProperty(navigator, 'mediaDevices', {
      value: {
        getUserMedia: mockGetUserMedia,
      },
      writable: true,
    });

    Object.defineProperty(window, 'AudioContext', {
      value: mockAudioContext,
      writable: true,
    });

    Object.defineProperty(window, 'webkitAudioContext', {
      value: mockAudioContext,
      writable: true,
    });

    Object.defineProperty(window, 'requestAnimationFrame', {
      value: jest.fn((callback) => 1),
      writable: true,
    });

    Object.defineProperty(window, 'cancelAnimationFrame', {
      value: jest.fn(),
      writable: true,
    });
  });

  test('should initialize audio visualizer successfully', async () => {
    const { result } = renderHook(() => useAudioVisualizer());
    const canvasRef = { width: 600, height: 60 };

    const initResult = await result.current.initAudioVisualizer(canvasRef);
    expect(initResult).toBe(true);
    expect(mockGetUserMedia).toHaveBeenCalledWith({ audio: true });
    expect(mockAudioContext).toHaveBeenCalled();
  });

  test('should return false when getUserMedia fails', async () => {
    mockGetUserMedia.mockRejectedValue(new Error('Permission denied'));
    const { result } = renderHook(() => useAudioVisualizer());
    const canvasRef = { width: 600, height: 60 };

    const initResult = await result.current.initAudioVisualizer(canvasRef);
    expect(initResult).toBe(false);
  });

  test('should draw waveform', async () => {
    const { result } = renderHook(() => useAudioVisualizer());
    const canvasRef = {
      width: 600,
      height: 60,
      getContext: jest.fn(() => ({
        fillStyle: '',
        fillRect: jest.fn(),
        lineWidth: 0,
        strokeStyle: '',
        beginPath: jest.fn(),
        moveTo: jest.fn(),
        lineTo: jest.fn(),
        stroke: jest.fn(),
      })),
    };

    await result.current.initAudioVisualizer(canvasRef);
    result.current.drawWaveform(canvasRef, true);

    expect(window.requestAnimationFrame).toHaveBeenCalled();
  });

  test('should stop audio visualizer', async () => {
    const { result } = renderHook(() => useAudioVisualizer());
    const canvasRef = {
      width: 600,
      height: 60,
      getContext: jest.fn(() => ({
        fillStyle: '',
        fillRect: jest.fn(),
        lineWidth: 0,
        strokeStyle: '',
        beginPath: jest.fn(),
        moveTo: jest.fn(),
        lineTo: jest.fn(),
        stroke: jest.fn(),
      })),
    };

    await result.current.initAudioVisualizer(canvasRef);
    result.current.drawWaveform(canvasRef, true);
    result.current.stopAudioVisualizer();

    expect(window.cancelAnimationFrame).toHaveBeenCalled();
  });
});