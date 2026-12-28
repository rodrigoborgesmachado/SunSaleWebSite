import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/home/home'
import ProjectsPage from './pages/projectsPage/projectsPage';
import ProjectPage from './pages/projectPage/projectPage';
import ContactPage from './pages/contactPage/contactPage';
import PrivacyPage from './pages/privacyPage/privacyPage';

function App() {
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projetos" element={<ProjectsPage />} />
        <Route path="/projetos/:slug" element={<ProjectPage />} />
        <Route path="/contato" element={<ContactPage />} />
        <Route path="/privacidade" element={<PrivacyPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  )
}

export default App
