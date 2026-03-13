import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../img/logo.webp'
function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinkClass = ({ isActive }) =>
    `block py-2 duration-200 ${isActive ? "text-orange-700 font-semibold" : "text-gray-700"} hover:text-orange-700`

  return (
    <header className='sticky top-0 z-50 shadow'>
      <nav className='bg-white border-gray-200 px-4 lg:px-6 py-2.5'>
        <div className='flex items-center justify-between w-full h-16 max-w-screen-xl mx-auto'>

      
          <Link to="/" className="flex items-center">
           <img
                      src={logo}
                      className="h-[80px] mr-3"
                      alt="Logo"
                    />
          </Link>

    
          <button
            className='text-2xl text-gray-700 lg:hidden focus:outline-none'
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

      
          <div className={`${menuOpen ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row absolute lg:static top-16 left-0 w-full lg:w-auto bg-white lg:bg-transparent shadow lg:shadow-none z-40 lg:order-1 px-4 lg:px-0 pb-4 lg:pb-0`}>
            <ul className='flex flex-col gap-2 font-medium list-none lg:flex-row lg:gap-6'>

              <li>
                <NavLink to="/" end className={navLinkClass}>
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="/about" className={navLinkClass}>
                  About
                </NavLink>
              </li>

           
              <li className="relative group">
                <button className='block py-2 text-gray-700 duration-200 hover:text-orange-700'>
                  Contact ▾
                </button>
                <ul className="absolute left-0 z-50 hidden w-40 bg-white rounded shadow-lg group-hover:block top-full">
                  <li>
                    <a href="https://pk.linkedin.com/in/kashaf-irtiza-155018235" target="_blank" rel="noopener noreferrer"
                      className="block px-4 py-2 text-gray-700 hover:text-orange-700 hover:bg-gray-50">
                       LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href="https://github.com/danish-irtiza" target="_blank" rel="noopener noreferrer"
                      className="block px-4 py-2 text-gray-700 hover:text-orange-700 hover:bg-gray-50">
                       GitHub
                    </a>
                  </li>
                  <li>
                    <a href="mailto:dirtiza788@gmail.com"
                      className="block px-4 py-2 text-gray-700 hover:text-orange-700 hover:bg-gray-50">
                     Email
                    </a>
                  </li>
                </ul>
              </li>

              <li>
                <NavLink to="/github-info" className={navLinkClass}>
                  GitHub Info
                </NavLink>
              </li>

              <li>
                <NavLink to="/product" className={navLinkClass}>
                  Product
                </NavLink>
              </li>

            </ul>
          </div>

        
          <div className='items-center hidden gap-2 lg:flex lg:order-2'>
            <Link to="/login"
              className='px-4 py-2 text-sm font-medium text-gray-800 border border-gray-300 rounded-lg bg-gray-50 focus:ring-4 focus:ring-gray-400 focus:outline-none hover:bg-gray-100'>
              Log in
            </Link>
            <Link to="/signup"
              className='px-4 py-2 text-sm font-medium text-white bg-orange-700 rounded-lg focus:ring-4 focus:ring-orange-400 focus:outline-none hover:bg-orange-800'>
              Get Started
            </Link>
          </div>

        </div>
      </nav>
    </header>
  )
}

export default Header