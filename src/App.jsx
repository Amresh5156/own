import React from 'react'
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Main       from './components/Main/Main'
import About      from './components/Main/About'
import Headlines  from './components/Main/Headlines'
import CurvedLoop from './components/Reactbits/CurvedLoop'
import LogoLoop   from './components/Reactbits/LogoLoop'
import Project    from './components/Main/Project'
// import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si'
import {
  DiGit,
  DiDatabase,
  DiSass,
  DiReact,
  DiGithubBadge,
  DiJava,
  DiNodejs
} from "react-icons/di";


const techLogos = [
  { node: <DiGit />,         title: "git" },
  { node: <DiSass />,        title: "SASS",      href: "https://tailwindcss.com" },
  { node: <DiGithubBadge />, title: "FireBase",  href: "https://www.typescriptlang.org" },
  { node: <DiReact />,       title: "SASS",      href: "https://tailwindcss.com" },
  { node: <DiNodejs />,      title: "SASS",      href: "https://tailwindcss.com" },
  { node: <DiDatabase />,    title: "Database",  href: "https://nextjs.org" },
  { node: <DiJava />,        title: "SASS",      href: "https://tailwindcss.com" },
];

const App = () => {

  gsap.registerPlugin(useGSAP);

  useGSAP(() => {
    gsap.from("#project", {
      y: 100,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
          trigger: "#project-page", 
          scroller: "body",
          start: "top 70%",
          end: "top 50%",
          scrub: 2,
        }
      // scrollTrigger:"#project-page",
      // stagger:true,
      // bottom:0,
      // top:50,
      // duration:3
    });
  }, []);


  return (
    <div className="overflow-hidden h-full bg-black">

      {/* Main Sections */}
      <div className="flex flex-col items-center w-full">
        <Main />
        <Headlines />
        <About />
      </div>

      {/* <div className="flex justify-center w-full ">
        <CurvedLoop
          marqueeText="Smooth Curved Animation"
          className={'bg-black'}
          speed={1}
          curveAmount={300}
          interactive={false}
        />
      </div> */}

      

      {/* FEATURED PROJECTS Section */}
      <section id='project-page' className="bg-black w-full flex flex-col items-center mt-19">
        <div className="mx-auto max-w-[94vw]  w-full">
          <h2 id='project' className="text-center text-[140px] -mb-6 font-bold">
              <h1
                className="text-transparent bg-clip-text font-font2 w-full bg-linear-to-bl from-violet-500 to-fuchsia-500"
                // style={{
                //   backgroundImage: "linear-gradient(180deg, #B7B7BF 0%, rgba(225,225,225,0) 80%)"
                // }}
              >
                feature projects
              </h1>
          </h2>
          <Project/>
          {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
            <Project
              heading="Animated Website"
              description="A fully responsive React based website. gsap, motion libraries are used for animations"
              link="https://example.com"
            />
            <Project
              heading="E-Commerce website"
              description="A fully responsive React based website, whats order E-Commerce website. This client is from Nepal and this i will charge 3500 INR only"
              link="https://example.com"
            />
            <Project
              heading="Portfolio Website"
              description="Personal portfolio with smooth animations and responsive design for a vfx artist."
              link="https://example.com"
            />
          </div> */}
        </div>
      </section>

{/* slider */}
      {/* <div style={{ height: '200px', position: 'relative', overflow: 'hidden' }}>
        <LogoLoop
          logos={techLogos}
          className="text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
          speed={80}
          direction="left"
          logoHeight={68}
          gap={45}
          pauseOnHover={false}
          scaleOnHover={true}
          fadeOut={true}
          fadeOutColor="#000"
          ariaLabel="Technology partners"
        />
      </div> */}



    </div>
  )
}

export default App