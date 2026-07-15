import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className='bg-gradient-to-b from-white to-gray-light mt-20'>
      <div className='max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-16'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mb-12'>

          {/* Company Info */}
          <div>
            <img className='mb-6 w-40 hover:opacity-80 transition-opacity' src={assets.logo} alt="BookADoctor" />
            <p className='text-slate-600 leading-7 text-sm'>We connect patients with trusted healthcare professionals, making it easy to book appointments and receive quality care when you need it.</p>
            <div className='flex gap-4 mt-6'>
              <a href='#' className='text-primary hover:text-primary-dark transition-colors'>
                <i className='text-xl'>f</i>
              </a>
              <a href='#' className='text-primary hover:text-primary-dark transition-colors'>
                <i className='text-xl'>tw</i>
              </a>
              <a href='#' className='text-primary hover:text-primary-dark transition-colors'>
                <i className='text-xl'>in</i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className='text-lg font-semibold text-slate-900 mb-5'>Quick Links</h3>
            <ul className='space-y-3'>
              <li><a href='/' className='text-slate-600 hover:text-primary transition-colors font-medium'>Home</a></li>
              <li><a href='/about' className='text-slate-600 hover:text-primary transition-colors font-medium'>About Us</a></li>
              <li><a href='#' className='text-slate-600 hover:text-primary transition-colors font-medium'>Our Services</a></li>
              <li><a href='/contact' className='text-slate-600 hover:text-primary transition-colors font-medium'>Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className='text-lg font-semibold text-slate-900 mb-5'>Get In Touch</h3>
            <div className='space-y-3'>
              <div className='flex items-start gap-3'>
                <span className='text-primary mt-1'>📞</span>
                <div>
                  <p className='text-slate-600 text-sm font-medium'>+1-212-456-7890</p>
                </div>
              </div>
              <div className='flex items-start gap-3'>
                <span className='text-primary mt-1'>✉️</span>
                <div>
                  <p className='text-slate-600 text-sm font-medium'>contact@bookadoctor.com</p>
                </div>
              </div>
              <div className='flex items-start gap-3'>
                <span className='text-primary mt-1'>📍</span>
                <div>
                  <p className='text-slate-600 text-sm font-medium'>123 Medical Center, Healthcare City</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className='border-t border-gray-border'></div>

        {/* Footer Bottom */}
        <div className='py-6 text-center'>
          <p className='text-slate-600 text-sm font-medium'>© 2024 BookADoctor.com - All Rights Reserved. <span className='text-primary'>•</span> <a href='#' className='text-primary hover:text-primary-dark'>Privacy Policy</a></p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
