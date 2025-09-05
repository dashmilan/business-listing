import Image from 'next/image'
import React from 'react'

function Header() {
  const navItemClasses = 'text-[18px] text-[#b2c5c3] hover:text-[#568499] hover:text-[19px] cursor-pointer transition-all duration-200 ease-in-out';
  return (
    <div style={{background:"#efefed"}} className='flex justify-between p-5 shadow-sm'>
      <div className='flex gpa-3 items-center '>
        <Image src='/logo.webp' alt='logo'
        width={50} height={50}
        />
        <h2 className='text-[16px] font-semibold text-red-700 tracking-widest'>DISCOVER</h2>
      </div>
      <ul className='flex gap-8 items-center'>
        <li className={navItemClasses}>Home</li>
        <li className={navItemClasses}>About Us</li>
        <li className={navItemClasses}>Contact Us</li>  
      </ul>
    </div>
  )
}

export default Header