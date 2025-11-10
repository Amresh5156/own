import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function ScrollPanels() {
  const panelsRef = useRef([]);

  useEffect(() => {

    const panels = panelsRef.current;
    if (!panels || panels.length < 2) return;

    // Initial setup: position all next panels below
    // panels.forEach((panel, i) => {
    //   gsap.set(panel, { y: i === 0 ? "0%" : "100%", opacity: 1 });
    // });

    panels.forEach((panel, i) => {
      if (i === panels.length - 1) return; // skip last
      const nextPanel = panels[i + 1];


      gsap
        .timeline({
          scrollTrigger: {
            trigger: panel,
            start: "top top",
            scrub: true,
            pin: true,
            end: "+=100%", 
          },
        })
        // current panel rotates and fades away quickly
        .to(panel, {
          opacity: 0,
          rotate: 10,
          scale: 0.6,
          duration: 0.2, 
          ease: "power2.out",
        })
        // next panel slides up quickly
        .fromTo(
          nextPanel,
          { y: "100%", opacity: 1 },
          { y: "0%", opacity: 1, duration: 1, ease: "power2.out" },
          "<"
        );
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  

  return (
    <main className="w-full">
      <section className="relative ">

        {/* Panel 1 */}
        <section
          ref={(el) => (panelsRef.current[0] = el)}
          className="h-[100vh] -mb-[200vh] flex items-center justify-center bg-gradient-to-br from-rose-500 to-rose-700 text-white text-6xl font-extrabold "
          style={{ position: "relative", zIndex: 1 }}
        >
          Panel 1
        </section>

        {/* Panel 2 */}
        <section
          ref={(el) => (panelsRef.current[1] = el)}
          className="min-h-screen flex items-center justify-center bg-emerald-700 text-white text-6xl font-extrabold"
          style={{ position: "relative", zIndex: 2 }}
        >
          Panel 2
        </section>

        {/* Panel 3 */}
        <section
          ref={(el) => (panelsRef.current[2] = el)}
          className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-500 to-sky-700 text-white text-6xl font-extrabold"
          style={{ position: "relative", zIndex: 3 }}
        >
          Panel 3
        </section>
      </section>

    </main>
  );
}

