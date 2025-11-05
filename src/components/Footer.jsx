import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            <div className=''> 
                {/* --- Left Section --- */}
                <img className='mb-5 w-40' src={assets.logo} alt="logo" />
                <p className='w-full md:w-2/3 text-gray-600 leading-6'>Trusted by millions for their healthcare needs. For any queries and further help support feel free to contact us. At prescripto we care about your health and your valuable feedback.</p>
            </div>

            <div>
                {/* --- Center Section --- */}
                <p className='text-xl font-medium mb-5'>
                    Company
                </p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li><a href="/">Home</a></li>
                    <li><a href="/about">About Us</a></li>
                    <li><a href="/contact">Contact Us</a></li>
                    <li><a href="/privacy">Privacy Policy</a></li>
                </ul>
            </div>

            <div>
                {/* --- Right Section --- */}
                <p className='text-xl font-medium mb-5'>
                    Get in Touch
                </p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>+91 1234567890</li>
                    <li>support@prescripto.com</li>
                </ul>
            </div>
            {/* --- Copyright Section --- */}
            
        </div>
            <div className='py-5 text-sm text-center'>
                <p>© 2023 Prescripto. All rights reserved.</p>
            </div>
    </div>

  )
}

export default Footer