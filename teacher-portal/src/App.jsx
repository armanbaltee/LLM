import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './pages/Dashboard';
import MyCourses from './pages/MyCourses';
import StudentAttendance from './pages/StudentAttendance';
import QuizManager from './pages/QuizManager';
import ExamManager from './pages/ExamManager';
import LiveClass from './pages/LiveClass';
import RecordedLectures from './pages/RecordedLectures';
import Assignments from './pages/Assignments';
import Leaderboard from './pages/Leaderboard';
import Settings from './pages/Settings';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState('Dashboard');
  if (!isLoggedIn) return <Login onLogin={() => setIsLoggedIn(true)} />;
  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="main-content">
        <TopNav activePage={activePage} />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard setActivePage={setActivePage} />} />
            <Route path="/courses" element={<MyCourses />} />
            <Route path="/attendance" element={<StudentAttendance />} />
            <Route path="/quizzes" element={<QuizManager />} />
            <Route path="/exams" element={<ExamManager />} />
            <Route path="/live" element={<LiveClass />} />
            <Route path="/recorded" element={<RecordedLectures />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
