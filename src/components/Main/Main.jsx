import React from 'react'
import avatarImg from '../../assets/avtar1.png'
import Navbar from '../Hero/Navbar'
  




const Main = () => {
  return (
    <div className='bg-zinc-400 w-full'>
        
        <Navbar />
        
        <div className='relative mt-[13vh]'>
            <div className='relative'>
                <div className="absolute transform translate-x-[32vw] -translate-y-[4vw]">
                    <div className="h-[37.5vw] w-[36vw] rounded-full border flex items-center justify-center">
                        <div className="absolute h-[34vw] w-[34vw] bg-red-600 rounded-full z-0"></div>
                    </div>
                </div>
            </div>
            <div className="developer text-[28.7vw] font-bold flex items-center justify-center ml-2 mr-2 z-10 relative font-bebas">DEVELOPER</div>
            <div className="absolute flex items-center justify-center inset-0 pointer-events-none">
                <img
                    src={avatarImg}
                    alt="Avatar 1"
                    className="h-[43vw] block z-20"
                    style={{ transform: 'translateY(3vw)' }}
                />
                
            </div>
            
        </div>

    </div>
  )
}

export default Main