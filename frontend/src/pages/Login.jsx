import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const [state, setState] = useState('Sign Up')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()
  const { backendUrl, token, setToken } = useContext(AppContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (state === 'Sign Up') {

      const { data } = await axios.post(backendUrl + '/api/user/register', { name, email, password })

      if (data.success) {
        localStorage.setItem('token', data.token)
        setToken(data.token)
      } else {
        toast.error(data.message)
      }

    } else {

      const { data } = await axios.post(backendUrl + '/api/user/login', { email, password })

      if (data.success) {
        localStorage.setItem('token', data.token)
        setToken(data.token)
      } else {
        toast.error(data.message)
      }

    }

  }

  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [token])

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center justify-center py-10 px-4'>
      <div className='card max-w-md w-full space-y-6'>
        <div className='space-y-2'>
          <h1 className='text-3xl font-bold text-slate-900'>{state === 'Sign Up' ? 'Create Account' : 'Welcome Back'}</h1>
          <p className='text-slate-600 text-sm'>{state === 'Sign Up' ? 'Sign up to book your appointments' : 'Log in to access your appointments'}</p>
        </div>

        <div className='space-y-4'>
          {state === 'Sign Up' && (
            <div>
              <label className='block text-sm font-semibold text-slate-700 mb-2'>Full Name</label>
              <input 
                onChange={(e) => setName(e.target.value)} 
                value={name} 
                type="text" 
                placeholder='John Doe'
                required 
              />
            </div>
          )}

          <div>
            <label className='block text-sm font-semibold text-slate-700 mb-2'>Email</label>
            <input 
              onChange={(e) => setEmail(e.target.value)} 
              value={email} 
              type="email" 
              placeholder='you@example.com'
              required 
            />
          </div>

          <div>
            <label className='block text-sm font-semibold text-slate-700 mb-2'>Password</label>
            <input 
              onChange={(e) => setPassword(e.target.value)} 
              value={password} 
              type="password" 
              placeholder='••••••••'
              required 
            />
          </div>
        </div>

        <button type='submit' className='btn-primary w-full'>
          {state === 'Sign Up' ? 'Create Account' : 'Log In'}
        </button>

        <div className='relative'>
          <div className='absolute inset-0 flex items-center'>
            <div className='w-full border-t border-gray-border'></div>
          </div>
          <div className='relative flex justify-center text-sm'>
            <span className='px-2 bg-white text-slate-600'>or</span>
          </div>
        </div>

        <div className='text-center space-y-2'>
          {state === 'Sign Up'
            ? (
              <>
                <p className='text-slate-600 text-sm'>Already have an account?</p>
                <button 
                  type='button'
                  onClick={() => setState('Login')} 
                  className='btn-outline w-full'
                >
                  Log In
                </button>
              </>
            )
            : (
              <>
                <p className='text-slate-600 text-sm'>Don't have an account?</p>
                <button 
                  type='button'
                  onClick={() => setState('Sign Up')} 
                  className='btn-outline w-full'
                >
                  Create Account
                </button>
              </>
            )
          }
        </div>
      </div>
    </form>
  )
}

export default Login