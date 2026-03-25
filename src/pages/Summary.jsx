import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';

import '../styles/Summary.scss';

import { 
  setStarted, 
  clearReasoning, 
  setFeedback,
} from '../store/appSlice';
import utils from '../utils';
import { getPreviousResponseId } from '../utils/responseID';
import { getConversationDuration, formatDuration } from '../utils/conversationTimer';
import { getConversationHistory } from '../utils/conversationHistory';

const Summary = () => {
  const { feedback, scene, persona } = useSelector((state) => state.app);
  const dispatch = useDispatch();
  const [loading, setLoadingState] = useState(false);
  const [error, setError] = useState(false);
  const hasGeneratedRef = useRef(false);

  const generateFeedback = useCallback(async () => {
    if (hasGeneratedRef.current) return;
    hasGeneratedRef.current = true;

    setLoadingState(true);
    setError('');
    const id = getPreviousResponseId();

    if (id) {
      const result = await utils.callLLM();
      if (result) {
        const originSummary = result?.output?.[0]?.content?.[0]?.text;
        const summary = JSON.parse(originSummary || '{}');
        dispatch(setFeedback(summary));
      }
    } else {
      setError('您还没有说话呢');
    }
    setLoadingState(false);
  }, [dispatch]);

  useEffect(() => {
    dispatch(setStarted(false));
    dispatch(clearReasoning());
    generateFeedback();
  }, [dispatch, generateFeedback]);

  const turn = useMemo(() => {
    const history = getConversationHistory();
    return Math.floor((history?.length || 0) / 2);
  }, []);

  const formattedDuration = useMemo(() => {
    return formatDuration(getConversationDuration());
  }, []);

  return (
    <div className="container">
      <div className="card header-card">
        <h1>训练总结</h1>
      </div>
      {loading && (
        <div className="card loading-card">
          <p>正在生成总结...</p>
        </div>
      )}
      {error && (<div className="card feedback-card">
        <div className="feedback-header">
            <div className="title">
              {error}
            </div>
          </div>
      </div>)}

      {!loading && feedback && (
        <div className="card feedback-card">
          <div className="feedback-header">
            <div className="score-badge">
              {feedback.score.replace('分', '')}
            </div>
            <div className="title">
              <h3>训练反馈</h3>
              <p>本次训练评分</p>
            </div>
          </div>
          
          <div className="feedback-items">
            <div className={`feedback-item good`}>
              <span className="icon">✅</span>
              <div className="content">
                <p className="label">优点</p>
                <p className="text">{feedback.good}</p>
              </div>
            </div>
            
            <div className={`feedback-item bad`}>
              <span className="icon">❌</span>
              <div className="content">
                <p className="label">不足</p>
                <p className="text">{feedback.bad}</p>
              </div>
            </div>
            
            <div className={`feedback-item suggestion`}>
              <span className="icon">📌</span>
              <div className="content">
                <p className="label">建议</p>
                <p className="text">{feedback.suggest}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {scene && persona && (
        <div className="card info-card">
          <div className="info-item">
            <span className="icon">🎯</span>
            <div className="content">
              <div className="label">场景</div>
              <div className="value">{scene.name}</div>
            </div>
          </div>
          <div className="info-item">
            <span className="icon">👤</span>
            <div className="content">
              <div className="label">客户人设</div>
              <div className="value">{persona.name}</div>
            </div>
          </div>
          <div className="info-item">
            <span className="icon">⏱️</span>
            <div className="content">
              <div className="label">对话时长</div>
              <div className="value">{formattedDuration}</div>
            </div>
          </div>
          <div className="info-item">
            <span className="icon">💬</span>
            <div className="content">
              <div className="label">对话轮数</div>
              <div className="value">{turn} 轮</div>
            </div>
          </div>
        </div>
      )}
      
      <div className="card export-section">
        <button 
          onClick={utils.exportConversationHistory}
          className="export-button"
        >
          导出对话记录
        </button>
      </div>

      <div className="card export-section">
        <Link to="/" className="home-button">
          返回首页
        </Link>
      </div>
    </div>
  );
};

export default Summary;
