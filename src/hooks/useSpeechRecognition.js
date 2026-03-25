import { useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setIsListening, setTranscript } from '../store/appSlice';

let isRestarting = false;

export const useSpeechRecognition = ({
  stopAudioVisualizer,
  stopListeningTimer,
  setIslaunching
}) => {
  const dispatch = useDispatch();
  const isListening = useSelector((state) => state.app.isListening);
  
  const recognitionRef = useRef(null);
  const silenceTimerRef = useRef(null);
  const transcriptRef = useRef('');
  const isListeningRef = useRef(isListening);

  useEffect(() => {
    isListeningRef.current = isListening;
  }, [isListening]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error('浏览器不支持语音输入');
      alert('当前浏览器不支持麦克风, 请使用chrome, 谢谢！')
      return;
    }

    const rec = new SpeechRecognition();
    // rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'zh-CN';

    rec.onresult = (e) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = e.resultIndex; i < e.results.length; i++) {
        const result = e.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript;
        } else {
          interimTranscript += result[0].transcript;
        }
      }

      const currentTranscript = finalTranscript || interimTranscript;
      transcriptRef.current = currentTranscript;
      dispatch(setTranscript(currentTranscript));

      // if (silenceTimerRef.current) {
      //   clearTimeout(silenceTimerRef.current);
      // }

      // if (finalTranscript) {
      //   silenceTimerRef.current = setTimeout(() => {
      //     if (rec.state === 'recording') {
      //       rec.stop();
      //     }
      //   }, 2000);
      // }
    };

    rec.onerror = (event) => {
       if (event.error === "network" && isListeningRef.current) {
        console.log("⚠️ 瞬时网络错误，自动重试（无需处理）");
        return;
      }
      console.error("致命错误：", event.error);
      if (event.error === "not-allowed") alert("请允许麦克风权限！");
    };

    rec.onend = () => {
      if (isListeningRef.current && !isRestarting) {
        isRestarting = true;
        // 延迟100ms重启，给浏览器预热时间
        setTimeout(() => {
          try {
            rec.start();
            setIslaunching(false)
          } catch (e) {}
          isRestarting = false;
        }, 500);
      }
    };

    recognitionRef.current = rec;

    return () => {
      // if (silenceTimerRef.current) {
      //   clearTimeout(silenceTimerRef.current);
      // }
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startRecognition = () => {
    if (isListening) return;
    dispatch(setIsListening(true));
    recognitionRef.current.start();
  };

  const stopRecognition = () => {
    if (!recognitionRef.current || !isListening) return;
    
    // if (silenceTimerRef.current) {
    //   clearTimeout(silenceTimerRef.current);
    // }
    
    stopAudioVisualizer();
    stopListeningTimer();
    
    const finalText = transcriptRef.current.trim();
    transcriptRef.current = '';
    dispatch(setTranscript(''));
    // isListening = false;
  isRestarting = false;
    
    if (finalText) {
      recognitionRef.current.stop();
      dispatch(setIsListening(false));
      return finalText;
    } else {
      recognitionRef.current.stop();
      dispatch(setIsListening(false));
      return null;
    }
  };

  const cancelRecognition = () => {
    if (!recognitionRef.current || !isListening) return;
    
    // if (silenceTimerRef.current) {
    //   clearTimeout(silenceTimerRef.current);
    // }
    stopAudioVisualizer();
    stopListeningTimer();
    recognitionRef.current.stop();
    transcriptRef.current = '';
    dispatch(setIsListening(false));
    dispatch(setTranscript(''));
  };

  return {
    startRecognition,
    stopRecognition,
    cancelRecognition
  };
};
