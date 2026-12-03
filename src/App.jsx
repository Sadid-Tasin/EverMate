import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Landing from './pages/Landing.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Health from './pages/Health.jsx';
import Reminders from './pages/Reminders.jsx';
import Voice from './pages/Voice.jsx';
import Ask from './pages/Ask.jsx';
import Family from './pages/Family.jsx';
import Emergency from './pages/Emergency.jsx';
import Settings from './pages/Settings.jsx';
import Learning from './pages/Learning.jsx';
import Tools from './pages/Tools.jsx';
import SmartHome from './pages/SmartHome.jsx';
import FindMate from './pages/FindMate.jsx';

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route element={<Layout />}>
                <Route path="/findmate" element={<FindMate />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/health" element={<Health />} />
                <Route path="/reminders" element={<Reminders />} />
                <Route path="/voice" element={<Voice />} />
                <Route path="/ask" element={<Ask />} />
                <Route path="/family" element={<Family />} />
                <Route path="/emergency" element={<Emergency />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/learning" element={<Learning />} />
                <Route path="/smart-home" element={<SmartHome />} />
                <Route path="/tools" element={<Tools />} />
            </Route>
        </Routes>
    );
}