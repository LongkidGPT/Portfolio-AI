import { useCallback, useRef, useState } from "react";

import {
  experience,
  projects,
  workIntro,
} from "./portfolio-data.js";
import { CaseStudyModal } from "./CaseStudyModal.jsx";
import { ContactSection } from "./ContactSection.jsx";
import { ExperienceSection } from "./ExperienceSection.jsx";
import { HeroSection } from "./HeroSection.jsx";
import { PointerLight } from "./PointerLight.jsx";
import { ProjectCard } from "./ProjectCard.jsx";
import { VisitorMonitor } from "./VisitorMonitor.jsx";

function SectionLabel({ number, children }) {
  return (
    <p className="section-label">
      <span>{number}</span>
      {children}
    </p>
  );
}

export function App() {
  const backgroundRef = useRef(null);
  const returnFocusRef = useRef(null);
  const [selectedCaseId, setSelectedCaseId] = useState(null);
  const selectedProject = projects.find(
    (project) => project.id === selectedCaseId,
  );
  const handleOpenCase = useCallback((caseId) => {
    returnFocusRef.current = document.activeElement;
    setSelectedCaseId(caseId);
  }, []);
  const handleCloseCase = useCallback(() => setSelectedCaseId(null), []);

  return (
    <>
      <PointerLight />
      <div ref={backgroundRef}>
        <HeroSection />

        <main className="content-layer">
          <section
            className="section work"
            id="work"
            data-track-section
            data-track-label="SELECTED WORK"
          >
            <div className="shell">
              <SectionLabel number="01">SELECTED WORK</SectionLabel>
              <header className="section-heading">
                <h2>PROOF THROUGH PROJECTS</h2>
                <p>{workIntro}</p>
              </header>
              <div className="project-grid">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onOpenCase={handleOpenCase}
                  />
                ))}
              </div>
            </div>
          </section>

          <ExperienceSection items={experience} />

          <ContactSection />
        </main>
        <VisitorMonitor />
      </div>
      <CaseStudyModal
        caseId={selectedCaseId}
        title={selectedProject?.title ?? ""}
        onClose={handleCloseCase}
        backgroundRef={backgroundRef}
        returnFocusRef={returnFocusRef}
      />
    </>
  );
}
