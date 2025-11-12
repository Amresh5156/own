import React from 'react'
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const Project = (props) => {

  gsap.registerPlugin(useGSAP);

  useGSAP(() => {
    
        gsap.to(".project1", {
          y:320,
          rotate:10,
          scale: 0.6,
          duration: 1,
          opacity:0,
          scrollTrigger: {
            trigger: ".project1",
            start: "top 2%",
            markers: true,
            scrub: 1,
            end: "+=430",
            ease: "power2.out",
          }
        })
    
        gsap.to(".project2", {
          y: 820,
          rotate:10,
          scale: 0.6,
          duration: 0.4,
          opacity:0,
          scrollTrigger: {
            trigger: ".project2",
            start: "top 7%",
            markers: true,
            scrub: 1,
            end: "+=140%",
            ease: "power2.out",
          }
        })
      }, []);

  return (
   <div className='relative'>
    <div className="project1  bg-red-400 h-screen -mt-8 rounded-4xl relative w-full  border-solid-white z-5"></div>
    <div className="project2  bg-blue-800 h-screen -mt-8 rounded-4xl relative w-full  border-solid-white z-10"></div>
    <div className="project3 bg-green-400 h-screen rounded-4xl relative w-full border-solid-white mb-18 z-15"></div>
   </div>
  )
}

// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const Project = () => {
//   const panelsRef = useRef([]);

//   useEffect(() => {
//     const panels = panelsRef.current;

//     // Only animate the first panel → second panel transition
//     const panel = panels[0];
//     const nextPanel = panels[1];

//     gsap.timeline({
//       scrollTrigger: {
//         trigger: panel,
//         start: "top top",
//         scrub: true,
//         pin: true,
//         end: "200%", // keep pinned for 1 viewport height
//       },
//     })
//       // Panel 1 rotates and fades out
//       .to(panel, {
//         opacity: 0,
//         rotate: 10,
//         scale: 0.7 ,
//         duration: 0.3,
//         ease: "power2.out",
//       })

//       // Panel 2 slides up at the same time
//       .fromTo(
//         nextPanel,
//         { y: "100%",
//           scrollTrigger: {
//             start: "top top",
//             scrub: true,
//             pin: true,
//             markers: true,
//             end: "100%",
//           }, },
//         { y: "0%",
//             opacity: 0,
//             rotate: 10,
//             scale: 0.7 ,
//             duration: 0.3,
//             ease: "power2.out", },
//         )
        

//     // Cleanup GSAP triggers
//     return () => ScrollTrigger.getAll().forEach((t) => t.kill());
//   }, []);

//   return (
//     <section className="relative h-[200vh] overflow-hidden">
//       {["Panel 1", "Panel 2"].map((text, i) => (
//         <div
//           key={i}
//           ref={(el) => (panelsRef.current[i] = el)}
//           className={`
//             absolute top-0 left-0 w-full h-screen flex rounded-4xl items-center justify-center
//             text-white text-5xl font-bold
//             z-${i+1}
            
//             panel${i + 1}
//           `}
//         >
//           {text}
//         </div>
//       ))}
      
//     </section>
//   );
// };



export default Project