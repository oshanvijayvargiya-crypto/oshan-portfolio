import { useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import ThreeHeroCanvas from './components/ThreeHeroCanvas';
import PillNav from './components/PillNav';
import HeroSection from './components/HeroSection';
import WhatIDoAndProficiency from './components/WhatIDoAndProficiency';
import ProjectsShowcase from './components/ProjectsShowcase';
import TechStackSection from './components/TechStackSection';
import AboutAndAIAssistant from './components/AboutAndAIAssistant';
import ContactSection from './components/ContactSection';
import ProjectModal from './components/ProjectModal';
import { FALLBACK_PROJECTS, PROFILE } from './data/portfolioData';

export default function App() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [dataSource, setDataSource] = useState('seed');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/projects')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.projects?.length) return;
        setProjects(data.projects);
        setDataSource(data.source || 'api');
      })
      .catch(() => {
        // Keep seeded fallback projects if API server is not started yet
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <Preloader />
      <ThreeHeroCanvas />
      <div className="ambient-blur-orb one" aria-hidden="true" />
      <div className="ambient-blur-orb two" aria-hidden="true" />
      <div className="grid-backdrop" aria-hidden="true" />

      <div className="app-content">
        <PillNav />
        <main>
          <HeroSection projectCount={projects.length} />
          <TechStackSection />
          <WhatIDoAndProficiency />
          <ProjectsShowcase
            projects={projects}
            dataSource={dataSource}
            onSelectProject={setSelectedProject}
          />
          <AboutAndAIAssistant />
          <ContactSection />
        </main>

        <footer className="footer">
          <div className="container footer-inner">
            <span>
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}. Built with MERN Stack, Three.js &amp; GSAP.
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
              MongoDB · Express.js · React.js · Node.js
            </span>
          </div>
        </footer>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
