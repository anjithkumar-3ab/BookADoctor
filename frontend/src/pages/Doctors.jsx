import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'

const Doctors = () => {

  const { speciality } = useParams()

  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext)

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter(doc => doc.speciality === speciality))
    } else {
      setFilterDoc(doctors)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-2xl md:text-3xl font-bold text-slate-900 mb-2'>All Doctors</h1>
        <p className='text-slate-600'>Browse through our network of specialists and find the perfect doctor for your needs.</p>
      </div>
      <div className='flex flex-col sm:flex-row items-start gap-5'>
        <button onClick={() => setShowFilter(!showFilter)} className={`py-2.5 px-4 border rounded-lg text-sm font-medium transition-all sm:hidden ${showFilter ? 'bg-primary text-white border-primary' : 'border-gray-border'}`}>
          {showFilter ? 'Hide' : 'Show'} Filters
        </button>
        <div className={`flex-col gap-3 text-sm ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          {['General physician', 'Gynecologist', 'Dermatologist', 'Pediatricians', 'Neurologist', 'Gastroenterologist'].map((spec) => (
            <p 
              key={spec}
              onClick={() => speciality === spec ? navigate('/doctors') : navigate(`/doctors/${spec}`)} 
              className={`w-[94vw] sm:w-auto px-4 py-2.5 border rounded-lg transition-all cursor-pointer font-medium ${
                speciality === spec 
                  ? 'bg-primary-light text-primary border-primary' 
                  : 'border-gray-border text-slate-700 hover:border-primary hover:bg-primary-light/30'
              }`}
            >
              {spec}
            </p>
          ))}
        </div>
        <div className='w-full grid grid-cols-auto gap-5'>
          {filterDoc.map((item, index) => (
            <div 
              onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }} 
              className='card hover:shadow-lg cursor-pointer overflow-hidden group' 
              key={index}
            >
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Doctors