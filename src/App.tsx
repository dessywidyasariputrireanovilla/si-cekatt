import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import PatientStatus from './pages/PatientStatus';
import Timeline from './pages/Timeline';
import RecoveryUpdate from './pages/RecoveryUpdate';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/patient" element={<PatientStatus />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/recovery" element={<RecoveryUpdate />} />
      </Routes>
    </BrowserRouter>
  );
}
