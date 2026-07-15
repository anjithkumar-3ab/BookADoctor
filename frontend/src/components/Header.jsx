import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
    return (
        <div className='flex flex-col md:flex-row flex-wrap bg-gradient-to-r from-primary to-primary-dark rounded-2xl px-6 md:px-12 lg:px-20 py-10 md:py-16 gap-8'>

            {/* --------- Header Left --------- */}
            <div className='md:w-1/2 flex flex-col items-start justify-center gap-6 m-auto'>
                <div className='space-y-3'>
                    <p className='text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight tracking-tight'>
                        Book Your <br className='hidden sm:block' /> Perfect Appointment
                    </p>
                    <p className='text-primary-light text-base md:text-lg font-medium'>
                        Connect with trusted healthcare professionals
                    </p>
                </div>
                <div className='flex items-center gap-4 text-white text-sm font-medium'>
                    <img className='w-28 md:w-32' src={assets.group_profiles} alt="" />
                    <p className='text-primary-light'>Browse through our extensive list of verified doctors and book appointments with ease.</p>
                </div>
                <a href='#speciality' className='flex items-center gap-2 bg-white text-primary px-8 py-3.5 rounded-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 mt-2'>
                    Book Now <img className='w-4 h-4' src={assets.arrow_icon} alt="" />
                </a>
            </div>

            {/* --------- Header Right --------- */}
            <div className='md:w-1/2 flex items-center justify-center'>
                <div className='relative w-full'>
                    <div className='absolute inset-0 bg-white/10 rounded-xl blur-2xl'></div>
                    <img className='w-full h-auto rounded-xl shadow-2xl relative z-10' src={assets.header_img} alt="Doctor" />
                </div>
            </div>
        </div>
    )
}

export default Header