import { Suspense } from 'react';
import HeroSection from '../HeroSection';
// import AboutSection from '../AboutSection'; 
// import RecentScrimsSection from '../RecentScrimsSection';
// import AchievementsSection from '../AchievementsSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Suspense fallback={<div className="h-40" />}>
      </Suspense>
      <Suspense fallback={<div className="h-40" />}>
      </Suspense>
    </>
  );
}
