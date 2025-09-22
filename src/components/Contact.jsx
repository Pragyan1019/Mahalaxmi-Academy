import React from 'react'

const Contact = () => {
  return (<>
  <section id='contact'>
    <div className='w-full h-[40vh] bg-gradient-to-b from-[#00275a] to-[#585bc2d7]'>
        
        <h1 className='text-4xl text-white font-[font1] font-bold text-center py-2'>Contact</h1>
 
      <div className="mahalaxmi-number flex flex-col items-center  gap-1 pt-8 text-white ">
        <div className='flex w-full'>
                   <div className='w-[30%]'>
<div className='w-full flex flex-col justify-center items-center gap-3 text-white'>
    <a href="https://www.facebook.com/profile.php?id=100066951042781">
<div className=' flex justify-center items-center gap-2'>
    <p> <img src="/Images/facebook.png" alt="logo" className='w-4' /></p>
   <p className='text-lg font-bold underline cursor-pointer font-[font3]'> Facebook</p>
    </div></a>
    <a href="https://mail.google.com/">
<div className=' flex justify-center items-center gap-2'>
    <p> <img src="/Images/gmail.png" alt="logo" className='w-4' /></p>
   <p className='text-lg font-bold underline cursor-pointer font-[font3]'>Gmail</p>
    </div></a>
</div>
</div>
        <div className='w-[70%] text-center'>
<p className='text-xl font-semibold font-[font1]'>MAHALAXMI ACADEMY <br /></p>
<span className='text-xl font-[font1]'>Lubhoo,Lalitpur,Nepal <br /></span>
<span className='text-xl font-light font-[font1]'>01-5580096</span>
</div></div>
<div className=' flex items-center justify-center w-[90%] mt-3 pt-3 text-center'>
  <span>&copy; Copyright 2025. All Rights Reserved. Developed by 
  <span className=" font-[font3] text-lg font-semibold"> Pragyan Ghimire</span>.</span>
</div>
<a href="https://www.linkedin.com/in/pragyan-ghimire-508717363/">
<span className='flex font-[font1] font-bold gap-1 underline'>
    <img src="/Images/linkedin.png" alt="logo" className='w-5 font-[font3]'/><p>LinkedIn</p></span></a>
</div>
    </div>
    </section>
    </>
  )
}

export default Contact
