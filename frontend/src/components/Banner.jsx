import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Banner = () => {

    const navigate = useNavigate()

    return (
        <div className='flex bg-gradient-to-r from-primary via-primary to-primary-dark rounded-2xl px-6 sm:px-10 md:px-14 lg:px-12 my-20 overflow-hidden shadow-lg'>

            {/* ------- Left Side ------- */}
            <div className='flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5 z-10'>
                <div className='space-y-6'>
                    <div className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight'>
                        <p>Ready to Take</p>
                        <p>Care of Your Health?</p>
                    </div>
                    <p className='text-primary-light text-base md:text-lg font-medium max-w-md'>
                        Connect with 100+ verified healthcare professionals and book your appointment today.
                    </p>
                </div>
                <button onClick={() => { navigate('/login'); scrollTo(0, 0) }} className='bg-white text-primary font-semibold px-8 py-3.5 rounded-lg mt-8 hover:shadow-lg hover:scale-105 transition-all duration-300'>
                    Create Account
                </button>
            </div>

            {/* ------- Right Side ------- */}
            <div className='hidden md:flex items-center justify-end md:w-1/2 lg:w-[400px] relative'>
                <div className='absolute inset-0 bg-white/5 blur-3xl rounded-full'></div>
                <img className='w-full h-auto relative z-10 object-contain' src={assets.appointment_img} alt="Appointment" />
            </div>
        </div>
    )
}

export default Banner