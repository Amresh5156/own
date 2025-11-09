import React from 'react'
import ScrollReveal from '../Reactbits/ScrollReveal'
import ScrollFloat from '../Reactbits/ScrollFloat'
import AboutImg from '../../assets/IMG_1935.jpg'
import { IoMdSend } from "react-icons/io";

const About = () => {
  return (
    <div className="relative flex items-center">
      <div className="bg-black text-white md:w-[50vw] lg:w-[47vw] -ml-[11vw] p-[8vw] flex flex-col justify-center">
        <ScrollFloat
          animationDuration={1}
          ease='back.inOut(2)'
          scrollStart='center bottom+=50%'
          scrollEnd='bottom bottom-=40%'
          stagger={0.03}
          textClassName='font-semibold mb-4'
        >
          Hi there
        </ScrollFloat>

        <ScrollReveal
          baseOpacity={0}
          enableBlur={true}
          baseRotation={5}
          blurStrength={10}
          textClassName='text-2xl text-zinc-300 md:text-2xl lg:text-2xl font-normal tracking-wide text-left leading-8.4 mb-9'
        >
          I,m Amresh, Full Stack Developer specializing in building responsive, high-performance web applications with the MERN stack. I create seamless frontend experiences, robust backend systems, and intuitive UI/UX designs. Passionate about transforming ideas into user-focused solutions, integrating APIs, and solving real-world problems through clean, efficient code.
        </ScrollReveal>

        <ScrollReveal
          baseOpacity={0}
          enableBlur={true}
          baseRotation={5}
          blurStrength={10}
          textClassName='text-2xl text-zinc-300 md:text-2xl lg:text-2xl font-normal tracking-wide text-left leading-8'
        >
          In my spare time I like to practice Brazilian Jiu Jitsu, play video games, and make mods. I’m always down for hearing about new projects, so feel free to drop me a line.
        </ScrollReveal>

        <div className="flex items-center gap-2 text-2xl mt-9">
          <IoMdSend />
          <h4>Send me a message</h4>
        </div>
      </div>
      <div className="mt-[32%] mb-10">
        <img
          src={AboutImg}
          alt="Amresh"
          className="w-full max-w-[33vw] shadow-lg object-cover mx-auto"
        />
        <h1 className='relative text-red-600 font-extrabold text-8xl z-40 -top-140 left-66 -rotate-90 '>プロフィール</h1>

      </div>
    </div>
  )
}

export default About
