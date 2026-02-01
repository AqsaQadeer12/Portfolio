import React from 'react'
import { Link } from "react-router-dom"

function Navbar() {
  return (
    <header className="w-full h-19 sticky top-0 z-50 bg-gray-500 text-gray-100">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">


        <a className="flex title-font font-medium items-center text-blue-900 md:mb-0">
          <div className='flex items-center'>
            <img src="logo-2.png" alt="Logo" className="h-12 w-12 object-contain" />
          </div>
          <span className="ml-3 text-xl font-[700]">PortFolio</span>
        </a>


        <nav className="md:mr-auto md:ml-4 md:py-1 md:pl-4 md:border-l text-2xl md:border-gray-400 flex flex-wrap items-center text-base justify-center">
          <Link to='/' className="mr-5 font-[700] hover:text-blue-900 cursor-pointer">HOME</Link>
          <Link to='/Qualification' className="mr-5 font-[700] hover:text-blue-900 cursor-pointer">EDUCATION</Link>
          <Link to='/Experience' className="mr-5 font-[700] hover:text-blue-900 cursor-pointer">EXPERIENCE</Link>
          <Link to='/Contact' className="mr-5 font-[700] hover:text-blue-900 cursor-pointer">CONTACT</Link>
        </nav>


        <a
          href="/AQSA QADEER.pdf" open
          className="inline-flex items-center bg-blue-900 border-0 py-1 px-3 focus:outline-none hover:bg-blue-500 cursor-pointer rounded text-base mt-4 md:mt-0"
        > Download CV</a>
      </div>
    </header>
  )
}

export default Navbar
