import { Routes, Route } from 'react-router-dom';
import About from './pages/about/About.js';
import Blog from './pages/blog/Blog.js';
import Contact from './pages/contact/Contact.js';
import Portfolio from './pages/portfolio/Portfolio.js';
import Resume from './pages/resume/Resume.js';
import Sidebar from './components/sidebar/Sidebar.js';
import Navbar from './components/navbar/Navbar.js';
import './App.css';



function App() {
  return (
    <main>
      <Sidebar />
      <div className='main-content'>
        <Navbar />
        <Routes>
          <Route path='/' element={<About />} />
          <Route path='blog' element={<Blog />} />
          <Route path='contact' element={<Contact />} />
          <Route path='portfolio' element={<Portfolio />} />
          <Route path='resume' element={<Resume />} />
          <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
      </div>
    </main>
  );
}

export default App;











