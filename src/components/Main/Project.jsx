import React from 'react'

const Project = (props) => {
  return (
    <div className="project1 group bg-black h-screen rounded-4xl relative w-full mb-18 border-solid-white">
      <div className="project2 hidden group bg-white h-screen rounded-4xl relative w-full mb-18 border-solid-white"></div>
      <div className="project3 hidden group bg-white h-screen rounded-4xl relative w-full mb-18 border-solid-white"></div>
      
        {/* <div className="p-6 h-[45vh] flex flex-col items-center justify-center text-center">
          <h3 className="text-xl text-white font-semibold mb-2">{props.heading}</h3>
          <p className="text-zinc-400 text-sm mb-5">{props.description}</p>
          <a
            href="https://anshu-portfolio-psi.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600/90 hover:bg-red-700 transition text-sm shadow-md"
          >
            Visit
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 512 512"
              height="14"
              width="14"
              xmlns="http://www.w3.org/2000/svg"
            >
            </svg>
          </a>
        </div> */}
    </div>
  )
}

export default Project