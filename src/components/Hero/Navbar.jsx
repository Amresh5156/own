import React from 'react'

const Navbar = () => {
  return (
    <nav className="flex items-center justify-center gap-8 py-6 bg-transparent ">
      <h4 className="text-black text-lg px-4 py-2 cursor-pointer">Home</h4>
      <h4 className="text-black text-lg px-4 py-2 cursor-pointer">About</h4>
      <h4 className="text-black text-lg px-4 py-2 cursor-pointer">Projects</h4>
      <h4 className="text-black text-lg px-4 py-2 cursor-pointer">Contact</h4>
    </nav>
  )
}

export default Navbar

//profile icon and name with designation
{/* <div class="group flex items-center">
  <img class="h-12 w-12 shrink-0 rounded-full" src="..." alt="" />
  <div class="ltr:ml-3 rtl:mr-3">
    <p class="text-gray-700 group-hover:text-gray-900 ...">...</p>
    <p class="text-gray-500 group-hover:text-gray-700 ...">...</p>
  </div>
</div> */}