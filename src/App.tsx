import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ResearchSection } from './components/ResearchSection';
import { EducationSection } from './components/EducationSection';
import { QualificationsSection } from './components/QualificationsSection';
import { FieldworkAndSkillsSection } from './components/FieldworkAndSkillsSection';
import { ContactFooter } from './components/ContactFooter';
import { CvModal } from './components/ui/CvModal';

export function App() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink antialiased">
        <Navbar onOpenCv={() => setCvOpen(true)} />
        <main>
          <HeroSection />
          <ResearchSection />
          <EducationSection />
          <QualificationsSection />
          <FieldworkAndSkillsSection />
        </main>
        <ContactFooter />
        <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
