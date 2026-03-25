import { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import { 
  setStarted, 
  addReasoning, 
  clearReasoning, 
  setLoading,
  addMessage,
  setFeedback,
  updateMessage,
  setSpeakingIndex
} from '../store/appSlice';
import { useXunfei } from '../hooks/useXunfei';
import { useAudioVisualizer } from '../hooks/useAudioVisualizer';
import { useTimer } from '../hooks/useTimer';
import { useNavigate } from 'react-router-dom';
import utils from '../utils';
import '../styles/Conversation.scss';
import { addConversationRecord, clearConversationHistory } from '../utils/conversationHistory';
import { startConversationTimer, stopConversationTimer } from '../utils/conversationTimer';

const { callLLMStream, handleStreamResponse, speak, stopSpeech, MIC_ICON } = utils;

export default function Conversation() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { scene, persona, responseMsg, speakingIndex } = useSelector((state) => state.app);
  
  const abortController = useRef(null);
  const canvasRef = useRef(null);
  const { duration: listeningDuration, startTimer: startListeningTimer, stopTimer: stopListeningTimer } = useTimer();
  const { initAudioVisualizer, drawWaveform, stopAudioVisualizer } = useAudioVisualizer();
  
  // 使用讯飞进行语音识别
  const {
    isListening: isVoskListening,
    isConnecting: isVoskConnecting,
    recognizedText,
    tempText,
    error: voskError,
    startListening: startVoskListening,
    stopListening: stopVoskListening,
    cancelListening: cancelVoskListening,
    resetText: resetVoskText
  } = useXunfei({
    stopAudioVisualizer,
    stopListeningTimer,
  });

  const openingAddedRef = useRef(false);

  useEffect(() => {
    stopSpeech();
    clearConversationHistory()
    startConversationTimer();
  }, [])

  useEffect(() => {
    if (scene && responseMsg.length === 0 && scene.opening && !openingAddedRef.current) {
      openingAddedRef.current = true;
      dispatch(addMessage({ sender: 'ai', text: scene.opening }));
      addConversationRecord({ sender: 'ai', text: scene.opening })
    }
  }, []);

  const startListening = () => {
    startVoskListening();
    startListeningTimer();
    
    setTimeout(async () => {
      if (canvasRef.current) {
        const success = await initAudioVisualizer(canvasRef.current);
        if (success) {
          drawWaveform(canvasRef.current, true);
        }
      }
    }, 500);
  };

  const stopListening = () => {
    stopVoskListening();
    stopListeningTimer();
    stopAudioVisualizer();

    if (recognizedText) {
      onUserSpeak(recognizedText);
      resetVoskText();
    }
  };

  const cancelListening = () => {
    stopVoskListening();
    stopListeningTimer();
    stopAudioVisualizer();
    resetVoskText();
  };

  const toggleListening = () => {
    if (isVoskListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const toggleSpeech = (text, index) => {
    if (speakingIndex === index) {
      stopSpeech();
      dispatch(setSpeakingIndex(null));
    } else {
      speak(
        text,
        () => dispatch(setSpeakingIndex(index)),
        () => dispatch(setSpeakingIndex(null)),
        () => dispatch(setSpeakingIndex(null))
      );
    }
  };

  const onUserSpeak = async (text) => {
    dispatch(addMessage({ sender: 'user', text }));
    dispatch(setLoading(true));
    
    abortController.current = new AbortController();

    try {
      dispatch(addMessage({ sender: 'ai', text: '正在处理中...' }));
      
      const responseBody = await callLLMStream(text, scene, persona, abortController.current.signal);
      const fullText = await handleStreamResponse(responseBody, (fullText) => {
        dispatch((dispatch, getState) => {
          const currentMessages = getState().app.responseMsg;
          dispatch(updateMessage({ index: currentMessages.length - 1, text: fullText }));
        });
      });

      if (fullText) {
        const currentMessages = responseMsg.length + 1;
        setTimeout(() => {
          speak(
            fullText,
            () => dispatch(setSpeakingIndex(currentMessages)),
            () => dispatch(setSpeakingIndex(null)),
            () => dispatch(setSpeakingIndex(null))
          );
        }, 100);
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('API调用错误:', err);
        dispatch(addReasoning({ sender: 'ai', text: '抱歉，系统暂时无法响应，请稍后再试。' }));
      }
    } finally {
      dispatch(setLoading(false));
    }
  };

  const endSession = () => {
    stopSpeech();
    stopConversationTimer();
    navigate('/summary');
  };

  return (
    <div className="container">
      <div className="card header-card">
        <div className="header-content">
          <div>
            <h2>AI 销售角色模拟器</h2>
            <p>场景：{scene.name} | 客户：{persona.name}</p>
          </div>
          <button className="end-button" onClick={endSession}>
            结束会话
          </button>
        </div>
      </div>

      <div className="card chat-card">
        <div className="chat-container">
          {responseMsg.map((m, i) => (
            <div key={i} className={`message ${m.sender === 'user' ? 'user' : ''}`}>
              {m.sender === 'ai' && (
                <div className="speech-bar">
                  <button 
                    className={`speech-button ${speakingIndex === i ? 'playing' : ''}`}
                    onClick={() => toggleSpeech(m.text, i)}
                  >
                    {speakingIndex === i ? (
                      <span className="speech-icon pause">⏸</span>
                    ) : (
                      <span className="speech-icon play">▶</span>
                    )}
                  </button>
                  <div className="speech-wave">
                    {speakingIndex === i && (
                      <div className="wave-animation">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    )}
                  </div>
                </div>
              )}
              <div className={`message-bubble ${m.sender === 'user' ? 'user' : ''}`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {isVoskListening && tempText && (
          <div className="recognition-indicator">
            <div className="content">
              <span className="dot"></span>
              正在识别: {tempText}
            </div>
          </div>
        )}
        <button 
          className={`voice-button ${isVoskListening ? 'listening' : ''}`}
          onClick={toggleListening}
          disabled={isVoskConnecting}
        >
          {isVoskConnecting ? (
            <div className="button-content">
              <span>连接中...</span>
            </div>
          ) : isVoskListening ? (
            <>
              <canvas ref={canvasRef} width={600} height={60} className="canvas" />
              <div className="button-content">
                <span className="pulse-dot"></span>
                <span>'正在识别'</span>
                <span className="timer">{listeningDuration}s</span>
              </div>
            </>
          ) : (
            <div className="button-content">
              <span className="mic-icon" dangerouslySetInnerHTML={{ __html: MIC_ICON }}></span>
              点击开始识别
            </div>
          )}
        </button>

        {isVoskListening && (
          <button className="cancel-button" onClick={cancelListening}>
            取消
          </button>
        )}
      </div>
    </div>
  );
}
