import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
const TopDoctors = () => {

    const navigate = useNavigate()

    const { doctors } = useContext(AppContext)

    return (
        <div className='flex flex-col items-center gap-6 my-16'>
            <div className='text-center space-y-3 max-w-2xl'>
                <h1 className='text-3xl md:text-4xl font-bold text-slate-900'>Top Rated Doctors</h1>
                <p className='text-slate-600 leading-6'>Book appointments with our most highly-rated healthcare professionals who are dedicated to your wellness.</p>
            </div>
            <div className='w-full grid grid-cols-auto gap-6 pt-8 px-3 sm:px-0'>
                {doctors.slice(0, 10).map((item, index) => (
                    <div onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }} className='card hover:shadow-xl cursor-pointer overflow-hidden group' key={index}>
                        <div className='relative overflow-hidden bg-primary-light h-52 mb-4 rounded-lg'>
                            <img className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300' src={item.image} alt={item.name} />
                            <div className={`absolute top-3 right-3 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${item.available ? 'bg-green-100 text-green-700' : "bg-gray-100 text-gray-600"}`}>
                                <p className={`w-2 h-2 rounded-full ${item.available ? 'bg-green-500' : "bg-gray-500"}`}></p>
                                <p>{item.available ? 'Available' : "Not Available"}</p>
                            </div>
                        </div>
                        <div className='space-y-2'>
                            <p className='text-slate-900 text-lg font-semibold group-hover:text-primary transition-colors'>{item.name}</p>
                            <p className='text-primary text-sm font-medium'>{item.speciality}</p>
                            <div className='flex items-center gap-1 pt-1'>
                                <span className='text-yellow-400'>★★★★★</span>
                                <span className='text-slate-500 text-xs'>(125 reviews)</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <button onClick={() => { navigate('/doctors'); scrollTo(0, 0) }} className='btn-outline mt-6'>View All Doctors</button>
        </div>

    )
}

export default TopDoctors