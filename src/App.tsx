import { lazy, Suspense, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ResearchSection } from './components/ResearchSection';
import { EducationSection } from './components/EducationSection';
import { QualificationsSection } from './components/QualificationsSection';
import { FieldworkAndSkillsSection } from './components/FieldworkAndSkillsSection';
import { ContactFooter } from './components/ContactFooter';
import { LeafClickBurst } from './components/ui/LeafClickBurst';

const CvModal = lazy(() => import('./components/ui/CvModal'));

export function App() {
  const [cvOpen, setCvOpen] = useState(false);
  const [cvMounted, setCvMounted] = useState(false);

  const handleOpenCv = () => {
    setCvMounted(true);
    setCvOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink antialiased">
        <Navbar onOpenCv={handleOpenCv} />
        <main>
          <HeroSection />
          <ResearchSection />
          <EducationSection />
          <QualificationsSection />
          <FieldworkAndSkillsSection />
        </main>
        <ContactFooter />
        {cvMounted && (
          <Suspense fallback={null}>
            <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
          </Suspense>
        )}
        <LeafClickBurst />
      </div>
    </MotionConfig>
  );
}

export default App;
