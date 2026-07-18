import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollVideoBackground from './components/ScrollVideoBackground';
import Home from './pages/Home';
import CourseLibrary from './pages/CourseLibrary';
import Notes from './pages/Notes';

export default function App() {
  return (
    <>
      {/* Fixed full-page animated background (scrubs with scroll) */}
      <ScrollVideoBackground />

      {/* All page content sits above the canvas */}
      <div className="page-content">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<CourseLibrary />} />
          <Route path="/notes" element={<Notes />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
}
