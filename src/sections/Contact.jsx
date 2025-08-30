import React, { useEffect } from 'react'
import { useDarkMode } from '../components/darkmodecontext'
import AOS from 'aos'
import 'aos/dist/aos.css'

const contact = () => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-sine',
      delay: 100,
    })
  }, [])
  const { darkMode, toggleDarkMode } = useDarkMode();
  return (
    <div className={`${darkMode ? 'dark bg-black' : 'light bg-transparent'} pb-20`}>
      <section id='contact' className={`${darkMode ? 'dark bg-gray-800' : 'light bg-red-100'} lg:w-[95%]w-full h-fit m-auto rounded-xl grid lg:grid-cols-2 grid-cols-1 justify-center items-center lg:px-36 px-6 py-20 gap-10`}>
        <div data-aos="zoom-in" className='bg-white dark:bg-black p-10 flex flex-col justify-center items-start gap-4 rounded-xl'>
          <h1 className='text-2xl text-black font-semibold dark:text-white'>Send Us a Message Today</h1>
          <input type="text" placeholder='Enter Your Full Name' className='w-full px-6 py-3 border-2 border-gray-200 rounded-xl ' />
          <input type="email" placeholder='Enter Your Valid Email Id' className='w-full px-6 py-3 border-2 border-gray-200 rounded-xl ' />
          <input type="Number" placeholder='Enter Your Valid Mobile Number' className='w-full px-6 py-3 border-2 border-gray-200 rounded-xl ' />
          <textarea name="" id="" cols="30" rows="5" placeholder='Enter Your Message Here....' className='w-full px-6 py-3 border-2 border-gray-200 rounded-xl '></textarea>
          <button className='bg-red-600 w-full text-md px-8 py-3 text-white font-semibold rounded-xl hover:bg-black dark:bg-red-700 cursor-pointer'>Send Email</button>
        </div>
        <div className='flex flex-col justify-center items-start gap-8 lg:p-20 p-6'>
          <h1 data-aos="zoom-in" data-aos-delay="200" className='text-red-500 dark:text-white'>Reach Us</h1>
          <h1 data-aos="zoom-in" data-aos-delay="400" className='text-black text-[40px] font-semibold leading-10 dark:text-white'>Get in touch with us today and our team will assist you</h1>
          <p data-aos="zoom-in" data-aos-delay="600" className='text-xl text-gray-600 text-justify dark:text-white'>Our experts and developers would love to contribute their expertise and insights and help you today. Contact us to help you plan your next transaction, either buying or selling a home.</p>
          <button className='bg-red-600 text-md px-8 py-3 text-white font-semibold rounded-xl hover:bg-black dark:hover:bg-red-700 cursor-pointer '>Send Email</button>
        </div>

      </section>
    </div>
  )
}

export default contact
