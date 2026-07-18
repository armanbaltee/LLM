import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import Teachers from './pages/Teachers';
import Students from './pages/Students';
import Attendance from './pages/Attendance';
import ExamSchedule from './pages/ExamSchedule';
import Announcements from './pages/Announcements';
import SchoolSettings from './pages/SchoolSettings';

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
            <Route path="/courses" element={<Courses />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/students" element={<Students />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/exams" element={<ExamSchedule />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/settings" element={<SchoolSettings />} />
          </Routes>
        </div>
      </div>
      </div>
    </>
  );
}
