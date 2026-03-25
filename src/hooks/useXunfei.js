// src/hooks/useXunfei.js
import { useState, useEffect, useRef, useCallback } from 'react';
import CryptoJS from 'crypto-js';
import { XUNFEI_CONFIG } from '../utils/constants';

export const useXunfei = ({
  stopAudioVisualizer,
  stopListeningTimer,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [tempText, setTempText] = useState('');
  const [error, setError] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const mediaStreamRef = useRef(null);
  const websocketRef = useRef(null);
  const audioContextRef = useRef(null);
  const scriptProcessorRef = useRef(null);
  const resultTextRef = useRef('');
  const resultTextTempRef = useRef('');
  const isStoppingRef = useRef(false);

  // Base64 编码
  const toBase64 = useCallback((buffer) => {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  }, []);

  // HMAC-SHA256 签名
  const hmacSha256 = useCallback((signatureOrigin, apiSecret) => {
    const signatureSha = CryptoJS.HmacSHA256(signatureOrigin, apiSecret);
    return CryptoJS.enc.Base64.stringify(signatureSha);
  }, []);

  // 获取 WebSocket URL
  const getWebSocketUrl = useCallback(() => {
    const url = XUNFEI_CONFIG.WS_URL;
    const host = XUNFEI_CONFIG.HOST;
    const apiKey = XUNFEI_CONFIG.API_KEY;
    const apiSecret = XUNFEI_CONFIG.API_SECRET;
    const date = new Date().toUTCString();
    const algorithm = 'hmac-sha256';
    const headers = 'host date request-line';
    const signatureOrigin = `host: ${host}\ndate: ${date}\nGET /v2/iat HTTP/1.1`;
    const signature = hmacSha256(signatureOrigin, apiSecret);
    const authorizationOrigin = `api_key="${apiKey}", algorithm="${algorithm}", headers="${headers}", signature="${signature}"`;
    const authorization = btoa(authorizationOrigin);
    const wsUrl = `${url}?authorization=${authorization}&date=${encodeURIComponent(date)}&host=${host}`;
    console.log('讯飞 WebSocket URL:', wsUrl);
    return wsUrl;
  }, [hmacSha256]);

  // 解析识别结果
  const renderResult = useCallback((resultData) => {
    try {
      const jsonData = JSON.parse(resultData);
      if (jsonData.data && jsonData.data.result) {
        let str = '';
        const ws = jsonData.data.result.ws;
        for (let i = 0; i < ws.length; i++) {
          str += ws[i].cw[0].w;
        }

        if (jsonData.data.result.pgs) {
          if (jsonData.data.result.pgs === 'apd') {
            resultTextRef.current = resultTextTempRef.current;
          }
          resultTextTempRef.current = resultTextRef.current + str;
        } else {
          resultTextRef.current += str;
        }

        const finalText = resultTextTempRef.current || resultTextRef.current || '';
        setTempText(finalText);
        setRecognizedText(finalText);
      }

      if (jsonData.code !== 0) {
        console.error('讯飞识别错误:', jsonData);
        setError(`识别错误: ${jsonData.message || jsonData.code}`);
      }
    } catch (err) {
      console.error('解析结果失败:', err);
    }
  }, []);

  // 停止录音
  const stopListening = useCallback(() => {
    if (isStoppingRef.current) return;
    isStoppingRef.current = true;

    // 断开 ScriptProcessor
    if (scriptProcessorRef.current) {
      try {
        scriptProcessorRef.current.disconnect();
      } catch (e) {
        console.warn('ScriptProcessor.disconnect() 失败:', e);
      }
      scriptProcessorRef.current = null;
    }

    // 关闭 MediaStream
    if (mediaStreamRef.current) {
      try {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
      } catch (e) {
        console.warn('MediaStream.stop() 失败:', e);
      }
      mediaStreamRef.current = null;
    }

    // 关闭 AudioContext
    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (e) {
        console.warn('AudioContext.close() 失败:', e);
      }
      audioContextRef.current = null;
    }

    // 关闭 WebSocket
    if (websocketRef.current) {
      try {
        if (websocketRef.current.readyState === WebSocket.OPEN) {
          websocketRef.current.close();
        }
      } catch (e) {
        console.warn('WebSocket.close() 失败:', e);
      }
      websocketRef.current = null;
    }

    if (stopAudioVisualizer) {
      try {
        stopAudioVisualizer();
      } catch (e) {
        console.warn('stopAudioVisualizer 失败:', e);
      }
    }
    if (stopListeningTimer) {
      try {
        stopListeningTimer();
      } catch (e) {
        console.warn('stopListeningTimer 失败:', e);
      }
    }

    setIsListening(false);
    setIsConnecting(false);

    setTimeout(() => {
      isStoppingRef.current = false;
    }, 100);
  }, [stopAudioVisualizer, stopListeningTimer]);

  // 开始录音并识别
  const startListening = useCallback(async () => {
    if (isListening || isStoppingRef.current) return;

    try {
      setError(null);
      setIsConnecting(true);
      resultTextRef.current = '';
      resultTextTempRef.current = '';
      setRecognizedText('');
      setTempText('');

      // 获取麦克风权限
      mediaStreamRef.current = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          channelCount: 1,
          sampleRate: 16000,
        },
      });

      // 创建 AudioContext
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)({
        sampleRate: 16000,
      });

      // 创建 ScriptProcessor 处理音频数据
      scriptProcessorRef.current = audioContextRef.current.createScriptProcessor(4096, 1, 1);

      let audioSendCount = 0;

      scriptProcessorRef.current.onaudioprocess = (event) => {
        if (isStoppingRef.current) return;
        if (!audioContextRef.current || !websocketRef.current) return;

        try {
          const inputData = event.inputBuffer.getChannelData(0);

          // 转换为 16 位有符号整数
          const int16Array = new Int16Array(inputData.length);
          for (let i = 0; i < inputData.length; i++) {
            int16Array[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7fff;
          }

          // 通过 WebSocket 发送
          if (websocketRef.current && websocketRef.current.readyState === WebSocket.OPEN) {
            websocketRef.current.send(JSON.stringify({
              data: {
                status: 1,
                format: 'audio/L16;rate=16000',
                encoding: 'raw',
                audio: toBase64(int16Array.buffer),
              },
            }));
            audioSendCount++;
            if (audioSendCount % 50 === 0) {
              console.log('已发送音频帧数:', audioSendCount);
            }
          }
        } catch (err) {
          console.error('处理音频数据失败:', err);
        }
      };

      // 连接音频流到处理器
      const source = audioContextRef.current.createMediaStreamSource(mediaStreamRef.current);
      source.connect(scriptProcessorRef.current);
      scriptProcessorRef.current.connect(audioContextRef.current.destination);

      // 连接 WebSocket
      const websocketUrl = getWebSocketUrl();
      websocketRef.current = new WebSocket(websocketUrl);

      websocketRef.current.onopen = () => {
        console.log('讯飞 WebSocket 连接成功');
        setIsConnecting(false);
        setIsListening(true);

        // 发送开始参数
        websocketRef.current.send(JSON.stringify({
          common: {
            app_id: XUNFEI_CONFIG.APP_ID,
          },
          business: {
            language: 'zh_cn',
            domain: 'iat',
            accent: 'mandarin',
            vad_eos: 5000,
            dwa: 'wpgs',
          },
          data: {
            status: 0,
            format: 'audio/L16;rate=16000',
            encoding: 'raw',
          },
        }));
      };

      websocketRef.current.onmessage = (e) => {
        console.log('讯飞收到消息:', e.data);
        renderResult(e.data);
      };

      websocketRef.current.onerror = (e) => {
        console.error('讯飞 WebSocket 错误:', e);
        setError('网络连接错误');
        stopListening();
      };

      websocketRef.current.onclose = (e) => {
        console.log('讯飞 WebSocket 关闭:', e.code, e.reason);
        stopListening();
      };

    } catch (err) {
      setError(`无法访问麦克风: ${err.message}`);
      console.error('❌ 录音错误:', err);
      setIsConnecting(false);
      stopListening();
    }
  }, [isListening, getWebSocketUrl, renderResult, stopListening, toBase64]);

  // 取消识别
  const cancelListening = useCallback(() => {
    resultTextRef.current = '';
    resultTextTempRef.current = '';
    setRecognizedText('');
    setTempText('');
    stopListening();
  }, [stopListening]);

  // 重置识别结果
  const resetText = useCallback(() => {
    setRecognizedText('');
    setTempText('');
    resultTextRef.current = '';
    resultTextTempRef.current = '';
  }, []);

  // 清理资源
  const cleanup = useCallback(() => {
    stopListening();
  }, [stopListening]);

  // 组件卸载时清理
  useEffect(() => {
    return () => {
      if (isListening || isConnecting) {
        stopListening();
      }
    };
  }, []);

  return {
    isListening,
    isConnecting,
    recognizedText,
    tempText,
    error,
    startListening,
    stopListening,
    cancelListening,
    resetText,
    cleanup,
  };
};