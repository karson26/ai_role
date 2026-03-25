import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Admin.scss';
import ScenesManagement from './admin/ScenesManagement';
import PersonasManagement from './admin/PersonasManagement';
import SpeechSettings from './admin/SpeechSettings';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('scenes');

  return (
    <div className="container">
      <div className="card header-card">
        <h1>管理页面</h1>
      </div>

      <div className="nav-links">
        <Link to="/" className="nav-link">返回首页</Link>
      </div>

      <div className="card admin-tabs">
        <button 
          className={activeTab === 'scenes' ? 'active' : ''}
          onClick={() => setActiveTab('scenes')}
        >
          场景管理
        </button>
        <button 
          className={activeTab === 'personas' ? 'active' : ''}
          onClick={() => setActiveTab('personas')}
        >
          人设管理
        </button>
        <button 
          className={activeTab === 'speech' ? 'active' : ''}
          onClick={() => setActiveTab('speech')}
        >
          朗读设置
        </button>
      </div>

      <div className="card">
        {activeTab === 'scenes' && <ScenesManagement />}
        {activeTab === 'personas' && <PersonasManagement />}
        {activeTab === 'speech' && <SpeechSettings />}
      </div>
    </div>
  );
};

export default Admin;
