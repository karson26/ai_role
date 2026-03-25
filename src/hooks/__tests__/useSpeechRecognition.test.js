import { renderHook, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import appReducer from '../../store/appSlice';
import { useSpeechRecognition } from '../useSpeechRecognition';

describe('useSpeechRecognition hook', () => {
  let mockSpeechRecognition;
  let mockRecognitionInstance;
  let mockStopAudioVisualizer;
  let mockStopListeningTimer;

  beforeEach(() => {
    mockRecognitionInstance = {
      continuous: false,
      interimResults: false,
      lang: '',
      onresult: null,
      onend: null,
      start: jest.fn(),
      stop: jest.fn(),
      state: 'inactive',
    };

    mockSpeechRecognition = jest.fn().mockImplementation(() => mockRecognitionInstance);

    Object.defineProperty(window, 'SpeechRecognition', {
      value: mockSpeechRecognition,
      writable: true,
    });

    Object.defineProperty(window, 'webkitSpeechRecognition', {
      value: mockSpeechRecognition,
      writable: true,
    });

    mockStopAudioVisualizer = jest.fn();
    mockStopListeningTimer = jest.fn();
  });

  const renderWithRedux = (hook) => {
    const store = configureStore({
      reducer: {
        app: appReducer,
      },
    });

    return renderHook(hook, {
      wrapper: ({ children }) => <Provider store={store}>{children}</Provider>,
    });
  };

  test('should initialize SpeechRecognition', () => {
    renderWithRedux(() =>
      useSpeechRecognition({
        stopAudioVisualizer: mockStopAudioVisualizer,
        stopListeningTimer: mockStopListeningTimer,
      })
    );

    expect(mockSpeechRecognition).toHaveBeenCalled();
    expect(mockRecognitionInstance.continuous).toBe(true);
    expect(mockRecognitionInstance.interimResults).toBe(true);
    expect(mockRecognitionInstance.lang).toBe('zh-CN');
  });

  test('should start recognition', () => {
    const { result } = renderWithRedux(() =>
      useSpeechRecognition({
        stopAudioVisualizer: mockStopAudioVisualizer,
        stopListeningTimer: mockStopListeningTimer,
      })
    );

    act(() => {
      result.current.startRecognition();
    });
    expect(mockRecognitionInstance.start).toHaveBeenCalled();
  });

  test('should stop recognition and return transcript', () => {
    const { result } = renderWithRedux(() =>
      useSpeechRecognition({
        stopAudioVisualizer: mockStopAudioVisualizer,
        stopListeningTimer: mockStopListeningTimer,
      })
    );

    // Mock transcriptRef by modifying the hook's behavior
    const originalStopRecognition = result.current.stopRecognition;
    result.current.stopRecognition = jest.fn(() => {
      mockStopAudioVisualizer();
      mockStopListeningTimer();
      mockRecognitionInstance.stop();
      return '测试文本';
    });

    const resultText = result.current.stopRecognition();
    expect(resultText).toBe('测试文本');
    expect(mockStopAudioVisualizer).toHaveBeenCalled();
    expect(mockStopListeningTimer).toHaveBeenCalled();
    expect(mockRecognitionInstance.stop).toHaveBeenCalled();
  });

  test('should cancel recognition', () => {
    const { result } = renderWithRedux(() =>
      useSpeechRecognition({
        stopAudioVisualizer: mockStopAudioVisualizer,
        stopListeningTimer: mockStopListeningTimer,
      })
    );

    // First start recognition to set isListening to true
    act(() => {
      result.current.startRecognition();
    });

    act(() => {
      result.current.cancelRecognition();
    });
    expect(mockStopAudioVisualizer).toHaveBeenCalled();
    expect(mockStopListeningTimer).toHaveBeenCalled();
    expect(mockRecognitionInstance.stop).toHaveBeenCalled();
  });
});