import { useEffect, useState } from "react";

import HeroScene from "./scenes/HeroScene";

import Navbar from "./components/layout/Navbar";
import LoadingScreen from "./components/common/LoadingScreen";
import CustomCursor from "./components/common/CustomCursor";

import HeroSection from "./components/sections/HeroSection";
import AISection from "./components/sections/AISection";
import RoboticsSection from "./components/sections/RoboticsSection";
import EventSection from "./components/sections/EventSection";
import Footer from "./components/sections/Footer";

function App() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          return 100;
        }
        return p + 2;
      });
    }, 40);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <LoadingScreen progress={progress} />
      <CustomCursor />
      <Navbar />

      {/* Fixed 3D Background */}
      <div className="fixed inset-0 -z-10">
        <HeroScene />
      </div>

      {/* HTML Overlay */}
      <main>

        <section
  id="hero-section"
  className="h-screen"
>
  <HeroSection />
</section>

<section
  id="ai-section"
  className="h-screen"
>
  <AISection />
</section>

<section
  id="robotics-section"
  className="h-screen"
>
  <RoboticsSection />
</section>

<section
  id="events-section"
  className="h-screen"
>
  <EventSection />
</section>

<section
  id="footer-section"
>
  <Footer />
</section>

        

        <Footer />

      </main>
    </>
  );
}

export default App;