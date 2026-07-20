import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import LeetCode from "@/components/LeetCode";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SectionWrapper from "@/components/SectionWrapper";

export default function Home() {
  return (
    <>
      {/* Fixed bg layers */}
      <div className="noise-overlay" aria-hidden="true" />
      <div className="grid-bg" aria-hidden="true" />

      {/* Cursor glow */}
      <div
        id="cursor-glow"
        aria-hidden="true"
        style={{
          position: "fixed", pointerEvents: "none", zIndex: 8,
          width: "380px", height: "380px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,111,247,0.05) 0%, transparent 70%)",
          transform: "translate(-50%, -50%)",
          mixBlendMode: "screen",
          left: "-999px", top: "-999px",
          transition: "opacity 0.4s",
        }}
      />

      <div style={{ position: "relative", zIndex: 10 }}>
        <Navbar />
        <main>
          {/* Hero — no wrapper, animates itself */}
          <Hero />

          {/* Tech marquee — slide in from bottom */}
          <SectionWrapper variant="fadeUp" delay={0}>
            <TechStack />
          </SectionWrapper>

          {/* About — fade from left */}
          <SectionWrapper variant="fadeLeft" delay={0}>
            <About />
          </SectionWrapper>

          {/* Experience — clip reveal */}
          <SectionWrapper variant="clipReveal" delay={0}>
            <Experience />
          </SectionWrapper>

          {/* Skills — scale up */}
          <SectionWrapper variant="scaleUp" delay={0}>
            <Skills />
          </SectionWrapper>

          {/* Projects — fade from right */}
          <SectionWrapper variant="fadeRight" delay={0}>
            <Projects />
          </SectionWrapper>

          {/* Certs — fade up */}
          <SectionWrapper variant="fadeUp" delay={0}>
            <Certifications />
          </SectionWrapper>

          {/* LeetCode — scale up */}
          <SectionWrapper variant="scaleUp" delay={0}>
            <LeetCode />
          </SectionWrapper>

          {/* Contact — fade up */}
          <SectionWrapper variant="fadeUp" delay={0}>
            <Contact />
          </SectionWrapper>
        </main>
        <Footer />
      </div>

      {/* Cursor glow script */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){
            var g=document.getElementById('cursor-glow');
            if(!g)return;
            var mx=0,my=0,cx=0,cy=0;
            document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;g.style.opacity='1';});
            document.addEventListener('mouseleave',function(){g.style.opacity='0';});
            function tick(){cx+=(mx-cx)*0.07;cy+=(my-cy)*0.07;g.style.left=cx+'px';g.style.top=cy+'px';requestAnimationFrame(tick);}
            tick();
          })();`,
        }}
      />
    </>
  );
}
