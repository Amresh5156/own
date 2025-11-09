import React from 'react'
import avatarImg from '../../assets/avtar1.png'

const Avtar = () => {
  return (
    <div className="h-[150px] w-auto flex items-center justify-center">
        <div className="w-[240px] mt-5 flex flex-col items-center justify-center">
          <img src={avatarImg} alt="Amresh Avatar" className="w-32 h-32 rounded-full object-cover object-center block" />
          <h4 className="text-center mt-2 font-semibold text-lg ">Amresh</h4>
        </div>
    </div>
  )
}

export default Avtar