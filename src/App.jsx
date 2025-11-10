import React from 'react'
// import { gsap } from "gsap";
// import { useGSAP } from "@gsap/react";
import Main       from './components/Main/Main'
import About      from './components/Main/About'
import Headlines  from './components/Main/Headlines'
import CurvedLoop from './components/Reactbits/CurvedLoop'
import LogoLoop   from './components/Reactbits/LogoLoop'
import ScrollStack, { ScrollStackItem } from './components/Reactbits/ScrollStack'
import ScrollPanels from "./components/Main/ScrollPanels";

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
  return (

    // useGSAP(() => {
    //   gsap.to(".Panel 2")
    // }

    <div className="overflow-hidden h-full bg-black">

      {/* Main Sections */}
      <div className="flex flex-col items-center w-full">
        <Main />
        <Headlines />
        <About />
      </div>
      

      {/* FEATURED PROJECTS Section */}
      <section id='project-page' className="bg-white w-full flex flex-col rounded-4xl items-center mt-19">
        <div className="mx-auto max-w-[94vw] mt-10 w-full bg-['#878383'] text-black ">
          <h2 id='project' className="text-center text-[160px] -mb-12">
              <h1 className="text-transparent bg-clip-text font-font2 w-full bg-gradient-to-b from-[#070707] to-[#d7d7de]/70"> Feature <span className='gradient-to-b from-[#f5f5f5] to-[#e1e1e1]/0'>Projects</span> </h1>
          </h2>
          <Project/>
          
          <div className="project2 sticky bg-blue-400 h-screen -mt-127 rounded-4xl relative w-full  border-solid-white mb-10 "></div>
        </div>
      </section>


        <div className="flex justify-center w-full ">
          <CurvedLoop
            marqueeText="Smooth Curved Animation"
            className={'bg-black'}
            speed={1}
            curveAmount={300}
            interactive={false}
          />
        </div>




    </div>
  )
}

// drop-shadow-[0_2px_8px_#878383]

export default App