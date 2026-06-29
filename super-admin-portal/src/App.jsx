import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './pages/Dashboard';
import SchoolManagement from './pages/SchoolManagement';
import TeacherManagement from './pages/TeacherManagement';
import StudentManagement from './pages/StudentManagement';
import CourseManagement from './pages/CourseManagement';
import Reports from './pages/Reports';
import Subscriptions from './pages/Subscriptions';
import Blog from './pages/Blog';
import Jobs from './pages/Jobs';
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
            <Route path="/schools" element={<SchoolManagement />} />
            <Route path="/teachers" element={<TeacherManagement />} />
            <Route path="/students" element={<StudentManagement />} />
            <Route path="/courses" element={<CourseManagement />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/subscriptions" element={<Subscriptions />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
