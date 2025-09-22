import React from 'react'
const Services = () => {
  return (
    <section id='services'>
      <div className='w-full mt-10 text-center'>
        {/* Services-card-section */}
      <h1 className='font-[font1] text-4xl font-bold'>Our Sercives</h1>
      <div className='flex flex-col gap-10 w-full items-center'>
        <div className='w-[95%] h-[40vh] mt-10 rounded-2xl relative overflow-hidden group'>
<img src="/Images/class1_10.jpg" alt="picture" className='w-full h-full absolute object-cover '/>
<p className='z-10 absolute bottom-0 left-2 text-4xl font-[font1] font-bold'>Class 1 to 10</p>
        </div>
        <div className='w-[95%] h-[40vh]  rounded-2xl relative overflow-hidden group'>
<img src="/Images/class1_10.jpg" alt="picture" className='w-full h-full absolute object-cover '/>
<p className='z-10 absolute bottom-0 left-2 text-4xl font-[font1] font-bold'>BBS</p>
        </div>

      </div>
    </div></section>
  )
}

export default Services
