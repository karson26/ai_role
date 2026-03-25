import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useCallback, useMemo } from 'react';
import { setScene, setPersona, setStarted, clearReasoning, setFeedback } from '../store/appSlice';
import '../styles/Start.scss';
import utils from '../utils';

const Start = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { scene, persona } = useSelector((state) => state.app);

  const startRolePlay = useCallback(() => {
    if (!scene || !persona) return alert('请选择场景和人设');
    dispatch(clearReasoning());
    dispatch(setFeedback(null));
    dispatch(setStarted(true));
    navigate('/conversation');
  }, [scene, persona, dispatch, navigate]);

  const scenes = useMemo(() => utils.SCENES(), []);
  const personas = useMemo(() => utils.PERSONAS(), []);

  return (
    <div className="container">
      <div className="card header-card">
        <h1>AI 销售角色模拟器</h1>
      </div>

      <div className="nav-links">
        <Link to="/admin" className="nav-link">进入管理页面</Link>
      </div>

      <div className="card selection-card">
        <h2>选择场景</h2>
        <div className="button-grid">
          {scenes.map(s => (
            <button 
              key={s.id} 
              onClick={() => dispatch(setScene(s))}
              className={`selection-button ${scene?.id === s.id ? 'active' : ''}`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="card selection-card">
        <h2>选择客户人设</h2>
        <div className="button-grid">
          {personas.map(p => (
            <button 
              key={p.id} 
              onClick={() => dispatch(setPersona(p))}
              className={`selection-button ${persona?.id === p.id ? 'active' : ''}`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="card info-card">
        <div className="info-item">
          <span className="icon">🎯</span>
          <div className="content">
            <div className="label">场景目标</div>
            <div className="value">{scene?.goal || '请选择场景'}</div>
          </div>
        </div>
        <div className="info-item">
          <span className="icon">👤</span>
          <div className="content">
            <div className="label">客户风格</div>
            <div className="value">{persona?.tone || '请选择人设'}</div>
          </div>
        </div>
      </div>

      <button 
        className="start-button" 
        onClick={startRolePlay}
        disabled={!scene || !persona}
      >
        开始角色扮演
      </button>
    </div>
  );
};

export default Start;
