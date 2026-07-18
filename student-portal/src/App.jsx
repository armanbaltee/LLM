import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './pages/Dashboard';
import MyCourses from './pages/MyCourses';
import LiveClasses from './pages/LiveClasses';
import RecordedLectures from './pages/RecordedLectures';
import StudyMaterials from './pages/StudyMaterials';
import OnlineTests from './pages/OnlineTests';
import Assignments from './pages/Assignments';
import DiscussionForum from './pages/DiscussionForum';
import Settings from './pages/Settings';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState('Dashboard');
  if (!isLoggedIn) return <Login onLogin={() => setIsLoggedIn(true)} />;
  return (
    <>
      <AnimatedBackground />
      <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="main-content">
        <TopNav activePage={activePage} />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard setActivePage={setActivePage} />} />
            <Route path="/courses" element={<MyCourses />} />
            <Route path="/live" element={<LiveClasses />} />
            <Route path="/recorded" element={<RecordedLectures />} />
            <Route path="/materials" element={<StudyMaterials />} />
            <Route path="/tests" element={<OnlineTests />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/forum" element={<DiscussionForum />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
      </div>
    </>
  );
}
