import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {

  const navigate = useNavigate()

  const [showMenu, setShowMenu] = useState(false)
  const { token, setToken, userData } = useContext(AppContext)

  const logout = () => {
    localStorage.removeItem('token')
    setToken(false)
    navigate('/login')
  }

  return (
    <div className='flex items-center justify-between py-4 mb-6 border-b border-gray-border bg-white sticky top-0 z-50'>
      <img onClick={() => navigate('/')} className='w-44 cursor-pointer hover:opacity-80 transition-opacity' src={assets.logo} alt="BookADoctor" />
      <ul className='md:flex items-center gap-8 font-medium hidden'>
        <NavLink to='/' className='group'>
          <li className='py-1 text-slate-700 hover:text-primary transition-colors'>HOME</li>
          <hr className='border-none outline-none h-1 bg-primary w-0 group-hover:w-full m-auto transition-all duration-300' />
        </NavLink>
        <NavLink to='/doctors' className='group'>
          <li className='py-1 text-slate-700 hover:text-primary transition-colors'>ALL DOCTORS</li>
          <hr className='border-none outline-none h-1 bg-primary w-0 group-hover:w-full m-auto transition-all duration-300' />
        </NavLink>
        <NavLink to='/about' className='group'>
          <li className='py-1 text-slate-700 hover:text-primary transition-colors'>ABOUT</li>
          <hr className='border-none outline-none h-1 bg-primary w-0 group-hover:w-full m-auto transition-all duration-300' />
        </NavLink>
        <NavLink to='/contact' className='group'>
          <li className='py-1 text-slate-700 hover:text-primary transition-colors'>CONTACT</li>
          <hr className='border-none outline-none h-1 bg-primary w-0 group-hover:w-full m-auto transition-all duration-300' />
        </NavLink>
      </ul>

      <div className='flex items-center gap-4'>
        {
          token && userData
            ? <div className='flex items-center gap-3 cursor-pointer group relative'>
              <img className='w-8 h-8 rounded-full border-2 border-primary object-cover' src={userData.image} alt="" />
              <img className='w-3 transition-transform group-hover:rotate-180' src={assets.dropdown_icon} alt="" />
              <div className='absolute top-0 right-0 pt-14 text-sm font-medium text-slate-700 z-20 hidden group-hover:block'>
                <div className='min-w-56 bg-white rounded-lg border border-gray-border shadow-lg flex flex-col gap-2 p-3'>
                  <p onClick={() => navigate('/my-profile')} className='px-4 py-2.5 hover:bg-primary-light hover:text-primary cursor-pointer rounded-md transition-all duration-200'>My Profile</p>
                  <p onClick={() => navigate('/my-appointments')} className='px-4 py-2.5 hover:bg-primary-light hover:text-primary cursor-pointer rounded-md transition-all duration-200'>My Appointments</p>
                  <hr className='border-gray-border my-1' />
                  <p onClick={logout} className='px-4 py-2.5 hover:bg-red-50 hover:text-red-600 cursor-pointer rounded-md transition-all duration-200 text-red-600'>Logout</p>
                </div>
              </div>
            </div>
            : <button onClick={() => navigate('/login')} className='btn-primary hidden md:block'>Create Account</button>
        }
        <img onClick={() => setShowMenu(true)} className='w-6 md:hidden cursor-pointer hover:opacity-70' src={assets.menu_icon} alt="" />

        {/* ---- Mobile Menu ---- */}
        <div className={`md:hidden ${showMenu ? 'fixed w-full' : 'h-0 w-0'} right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all duration-300`}>
          <div className='flex items-center justify-between px-5 py-4 border-b border-gray-border'>
            <img src={assets.logo} className='w-36' alt="" />
            <img onClick={() => setShowMenu(false)} src={assets.cross_icon} className='w-6 cursor-pointer hover:opacity-70' alt="" />
          </div>
          <ul className='flex flex-col items-start gap-1 mt-4 px-3 text-base font-medium'>
            <NavLink onClick={() => setShowMenu(false)} to='/'><p className='px-4 py-3 rounded-lg hover:bg-primary-light hover:text-primary w-full transition-all duration-200'>HOME</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/doctors'><p className='px-4 py-3 rounded-lg hover:bg-primary-light hover:text-primary w-full transition-all duration-200'>ALL DOCTORS</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/about'><p className='px-4 py-3 rounded-lg hover:bg-primary-light hover:text-primary w-full transition-all duration-200'>ABOUT</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/contact'><p className='px-4 py-3 rounded-lg hover:bg-primary-light hover:text-primary w-full transition-all duration-200'>CONTACT</p></NavLink>
            {!token && <button onClick={() => { setShowMenu(false); navigate('/login'); }} className='btn-primary w-full mt-4'>Create Account</button>}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Navbar