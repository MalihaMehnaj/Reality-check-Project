import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import How from './pages/How';
import Scan from './pages/Scan';
import SignUp from './pages/SignUp';
import './App.css';

export default function App() {
  return (
    <div className="app-container">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/how" element={<How />} />
          <Route path="/scan" element={<Scan />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}