import { useState, useEffect } from 'react';
import utils from '../../utils';

const SpeechSettings = () => {
  const [speechRate, setSpeechRate] = useState(utils.getSpeechRate() || 1);
  const [speechPitch, setSpeechPitch] = useState(utils.getSpeechPitch() || 1);
  const [speechVoice, setSpeechVoice] = useState(utils.getSpeechVoice() || null);
  const [availableVoices, setAvailableVoices] = useState([]);

  useEffect(() => {
    setSpeechRate(utils.getSpeechRate() || 1);
    setSpeechPitch(utils.getSpeechPitch() || 1);
    setSpeechVoice(utils.getSpeechVoice() || null);

    const loadVoices = () => {
      const voices = utils.getAvailableVoices();
      setAvailableVoices(voices);
      
      if (voices.length > 0 && !speechVoice) {
        const defaultVoice = voices.find(v => v.lang === 'zh-CN') || voices[0];
        setSpeechVoice(defaultVoice);
        utils.setSpeechVoice(defaultVoice);
      }
    };

    // Chrome 需要等待 voiceschanged 事件
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      loadVoices();
      window.speechSynthesis.getVoices(); // 触发加载
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    }

    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      }
    };
  }, []);

  const handleSpeechRateChange = (rate) => {
    setSpeechRate(rate);
    utils.setSpeechRate(rate);
  };

  const handleSpeechPitchChange = (pitch) => {
    setSpeechPitch(pitch);
    utils.setSpeechPitch(pitch);
  };

  const handleSpeechVoiceChange = (voice) => {
    setSpeechVoice(voice);
    utils.setSpeechVoice(voice);
  };

  return (
    <div className="speech-settings">
      <h2>朗读设置</h2>
      
      <div className="rate-control">
        <label>语速: {speechRate.toFixed(1)}</label>
        <input
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={speechRate}
          onChange={(e) => handleSpeechRateChange(parseFloat(e.target.value))}
        />
        <div className="rate-labels">
          <span>0.5x</span>
          <span>1.0x</span>
          <span>2.0x</span>
        </div>
      </div>
      
      <div className="rate-control">
        <label>语调: {speechPitch.toFixed(1)}</label>
        <input
          type="range"
          min="0"
          max="2"
          step="0.1"
          value={speechPitch}
          onChange={(e) => handleSpeechPitchChange(parseFloat(e.target.value))}
        />
        <div className="rate-labels">
          <span>低</span>
          <span>中</span>
          <span>高</span>
        </div>
      </div>
      
      <div className="rate-control">
        <label>声音风格</label>
        <select
          value={speechVoice ? speechVoice.name : ''}
          onChange={(e) => {
            const voice = availableVoices.find(v => v.name === e.target.value);
            if (voice) {
              handleSpeechVoiceChange(voice);
            }
          }}
        >
          <option value="">默认</option>
          {availableVoices.map((voice) => (
            <option key={voice.name} value={voice.name}>
              {voice.name} ({voice.lang})
            </option>
          ))}
        </select>
      </div>
      
      <div className="preview-section">
        <h3>试听</h3>
        <button onClick={() => utils.speak('这是语速测试，当前语速为' + speechRate + '倍，语调为' + speechPitch, null, null, null)}>试听</button>
      </div>
    </div>
  );
};

export default SpeechSettings;
