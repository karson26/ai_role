import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setScene } from '../../store/appSlice';
import utils from '../../utils';

const ScenesManagement = () => {
  const dispatch = useDispatch();
  const { scene } = useSelector((state) => state.app);
  const [editingSceneId, setEditingSceneId] = useState(null);
  const [editSceneData, setEditSceneData] = useState({ name: '', goal: '', opening: '' });
  const [newScene, setNewScene] = useState({ name: '', goal: '', opening: '' });

  const handleEditScene = (sceneItem) => {
    setEditingSceneId(sceneItem.id);
    setEditSceneData({ name: sceneItem.name, goal: sceneItem.goal, opening: sceneItem.opening });
  };

  const handleSaveScene = (sceneData) => {
    const savedScene = utils.addScene(sceneData);
    dispatch(setScene(savedScene));
    setNewScene({ name: '', goal: '', opening: '' });
  };

  const handleDeleteScene = (id) => {
    utils.deleteScene(id);
    if (scene?.id === id) {
      dispatch(setScene(null));
    }
    if (editingSceneId === id) {
      setEditingSceneId(null);
      setEditSceneData({ name: '', goal: '', opening: '' });
    }
  };

  const handleUpdateScene = (id, updatedData) => {
    utils.updateScene(id, updatedData);
    if (scene?.id === id) {
      dispatch(setScene({ ...scene, ...updatedData }));
    }
    setEditingSceneId(null);
    setEditSceneData({ name: '', goal: '', opening: '' });
  };

  const handleCancelEdit = () => {
    setEditingSceneId(null);
    setEditSceneData({ name: '', goal: '', opening: '' });
  };

  return (
    <div className="scenes-management">
      <h2>场景列表</h2>
      <div className="button-grid">
        {utils.SCENES().map(sceneItem => (
          <div key={sceneItem.id} className="scene-item">
            {editingSceneId === sceneItem.id ? (
              <div className="edit-scene-form">
                <input
                  type="text"
                  placeholder="场景名称"
                  value={editSceneData.name}
                  onChange={(e) => setEditSceneData({ ...editSceneData, name: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="场景目标"
                  value={editSceneData.goal}
                  onChange={(e) => setEditSceneData({ ...editSceneData, goal: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="客户开场白"
                  value={editSceneData.opening}
                  onChange={(e) => setEditSceneData({ ...editSceneData, opening: e.target.value })}
                />
                <button onClick={() => handleUpdateScene(sceneItem.id, editSceneData)}>保存</button>
                <button onClick={handleCancelEdit}>取消</button>
              </div>
            ) : (
              <>
                <div className="scene-info">
                  <div className="scene-name">{sceneItem.name}</div>
                  <div className="scene-goal">{sceneItem.goal}</div>
                  <div className="scene-opening">{sceneItem.opening}</div>
                </div>
                <div className="scene-actions">
                  <button onClick={() => handleEditScene(sceneItem)}>编辑</button>
                  <button onClick={() => handleDeleteScene(sceneItem.id)}>删除</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="add-scene-form">
        <h3>添加新场景</h3>
        <input
          type="text"
          placeholder="场景名称"
          value={newScene.name}
          onChange={(e) => setNewScene({ ...newScene, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="场景目标"
          value={newScene.goal}
          onChange={(e) => setNewScene({ ...newScene, goal: e.target.value })}
        />
        <input
          type="text"
          placeholder="客户开场白"
          value={newScene.opening}
          onChange={(e) => setNewScene({ ...newScene, opening: e.target.value })}
        />
        <button onClick={() => handleSaveScene(newScene)}>添加场景</button>
      </div>
    </div>
  );
};

export default ScenesManagement;
