import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
    return (
        <div id='speciality' className='flex flex-col items-center gap-6 py-16'>
            <div className='text-center space-y-3 max-w-2xl'>
                <h1 className='text-3xl md:text-4xl font-bold text-slate-900'>Find by Speciality</h1>
                <p className='text-slate-600 leading-6'>Explore our network of highly qualified healthcare professionals across various medical specialities to find the perfect match for your needs.</p>
            </div>
            <div className='flex sm:justify-center gap-6 pt-8 w-full overflow-x-auto pb-4 px-4 sm:px-0 scrollbar-hide'>
                {specialityData.map((item, index) => (
                    <Link to={`/doctors/${item.speciality}`} onClick={() => scrollTo(0, 0)} className='flex flex-col items-center text-center cursor-pointer flex-shrink-0 group' key={index}>
                        <div className='bg-primary-light p-5 rounded-xl mb-3 group-hover:bg-primary group-hover:shadow-lg transition-all duration-300 w-24 h-24 flex items-center justify-center'>
                            <img className='w-14 h-14 object-contain group-hover:scale-110 transition-transform duration-300' src={item.image} alt={item.speciality} />
                        </div>
                        <p className='text-sm font-semibold text-slate-700 group-hover:text-primary transition-colors'>{item.speciality}</p>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default SpecialityMenu