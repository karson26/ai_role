import { Routes, Route } from 'react-router-dom';
import Start from './pages/Start';
import Conversation from './pages/Conversation';
import Summary from './pages/Summary';
import Admin from './pages/Admin';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Start />} />
      <Route path="/conversation" element={<Conversation />} />
      <Route path="/summary" element={<Summary />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}

export default App;
