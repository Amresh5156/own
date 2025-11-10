import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ScrollPanels = () => {
  const panelsRef = useRef([]);

  useEffect(() => {
    const panels = panelsRef.current;

    // Only animate the first panel → second panel transition
    const panel = panels[0];
    const nextPanel = panels[1];

    gsap.timeline({
      scrollTrigger: {
        trigger: panel,
        start: "top top",
        scrub: true,
        pin: true,
        end: "+=100%", // keep pinned for 1 viewport height
      },
    })
      // Panel 1 rotates and fades out
      .to(panel, {
        opacity: 0,
        rotate: 10,
        scale: 0.5,
        duration: 0.6,
        ease: "power2.out",
      })
      // Panel 2 slides up at the same time
      .fromTo(
        nextPanel,
        { y: "100%", opacity: 1, rotate: 0 },
        { y: "0%", opacity: 1, rotate: 0, duration: 1, ease: "power2.out" },
        "<"
      );

    // Cleanup GSAP triggers
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section className="relative h-[200vh] overflow-hidden">
      {["Panel 1", "Panel 2"].map((text, i) => (
        <div
          key={i}
          ref={(el) => (panelsRef.current[i] = el)}
          className={`
            absolute top-0 left-0 w-full h-screen flex items-center justify-center
            text-white text-5xl font-bold
            panel${i + 1}
          `}
        >
          {text}
        </div>
      ))}
    </section>
  );
};

export default ScrollPanels;
