import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setPersona } from '../../store/appSlice';
import utils from '../../utils';

const PersonasManagement = () => {
  const dispatch = useDispatch();
  const { persona } = useSelector((state) => state.app);
  const [editingPersonaId, setEditingPersonaId] = useState(null);
  const [editPersonaData, setEditPersonaData] = useState({ name: '', tone: '' });
  const [newPersona, setNewPersona] = useState({ name: '', tone: '' });

  const handleEditPersona = (personaItem) => {
    setEditingPersonaId(personaItem.id);
    setEditPersonaData({ name: personaItem.name, tone: personaItem.tone });
  };

  const handleSavePersona = (personaData) => {
    const savedPersona = utils.addPersona(personaData);
    dispatch(setPersona(savedPersona));
    setNewPersona({ name: '', tone: '' });
  };

  const handleDeletePersona = (id) => {
    utils.deletePersona(id);
    if (persona?.id === id) {
      dispatch(setPersona(null));
    }
    if (editingPersonaId === id) {
      setEditingPersonaId(null);
      setEditPersonaData({ name: '', tone: '' });
    }
  };

  const handleUpdatePersona = (id, updatedData) => {
    utils.updatePersona(id, updatedData);
    if (persona?.id === id) {
      dispatch(setPersona({ ...persona, ...updatedData }));
    }
    setEditingPersonaId(null);
    setEditPersonaData({ name: '', tone: '' });
  };

  const handleCancelEdit = () => {
    setEditingPersonaId(null);
    setEditPersonaData({ name: '', tone: '' });
  };

  return (
    <div className="personas-management">
      <h2>人设列表</h2>
      <div className="button-grid">
        {utils.PERSONAS().map(personaItem => (
          <div key={personaItem.id} className="persona-item">
            {editingPersonaId === personaItem.id ? (
              <div className="edit-persona-form">
                <input
                  type="text"
                  placeholder="人设名称"
                  value={editPersonaData.name}
                  onChange={(e) => setEditPersonaData({ ...editPersonaData, name: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="人设特点"
                  value={editPersonaData.tone}
                  onChange={(e) => setEditPersonaData({ ...editPersonaData, tone: e.target.value })}
                />
                <button onClick={() => handleUpdatePersona(personaItem.id, editPersonaData)}>保存</button>
                <button onClick={handleCancelEdit}>取消</button>
              </div>
            ) : (
              <>
                <div className="persona-info">
                  <div className="persona-name">{personaItem.name}</div>
                  <div className="persona-tone">{personaItem.tone}</div>
                </div>
                <div className="persona-actions">
                  <button onClick={() => handleEditPersona(personaItem)}>编辑</button>
                  <button onClick={() => handleDeletePersona(personaItem.id)}>删除</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="add-persona-form">
        <h3>添加新人设</h3>
        <input
          type="text"
          placeholder="人设名称"
          value={newPersona.name}
          onChange={(e) => setNewPersona({ ...newPersona, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="人设特点"
          value={newPersona.tone}
          onChange={(e) => setNewPersona({ ...newPersona, tone: e.target.value })}
        />
        <button onClick={() => handleSavePersona(newPersona)}>添加人设</button>
      </div>
    </div>
  );
};

export default PersonasManagement;
