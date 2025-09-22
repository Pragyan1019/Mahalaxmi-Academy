import React from 'react'
import Aboutdivider from './about_sec_divider'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Services from './Services'
const About = () => {
  gsap.registerPlugin(ScrollTrigger);
  useGSAP(function(){
    gsap.to('.card', {
  x: "-190%",
  scrollTrigger: {
    trigger: ".card",
    start: "top 25%",
    scrub: true,
    pin:true,
    pinSpacing:true
  }
})
  })
  return (
    <div className='bg-[#00275a] w-full  text-white overflow-x-hidden  '>
        <Aboutdivider/>
        <section id='about'>
        <div className='py-8'>
      <h1 className='font-[font1] text-4xl text-center text-white  font-bold mt-10'>MA in a Glimpse</h1>
      {/* vertically-scrolling-cards */}
      <div className='mt-20 flex justify-around gap-10 px-8 -translate-x-[0%] transform card '>
        <div className='w-[100vw]'>
        <div className="cards w-[85vw] h-[24rem] bg-[#255799] rounded-2xl relative overflow-hidden">
<img src="/Images/teachers.jpg" alt="pictures of teachers" className='absolute w-full h-full object-cover ' />
<div className='absolute w-full h-full z-10 bg-black/50'></div>
<div className='uppercase z-20 font-[font1] text-4xl text-white absolute bottom-3 left-3'>Teachers</div>
        </div>
        </div>
        <div className='w-[100vw]'>
        <div className="cards w-[85vw] h-[24rem] bg-[#255799] rounded-2xl relative overflow-hidden">
<img src="/Images/student.jpg" alt="pictures of teachers" className='absolute w-full h-full object-cover ' />
<div className='absolute w-full h-full z-10 bg-black/20'></div>
<div className='uppercase z-20 font-[font1] text-3xl text-white absolute bottom-3 left-3'>Established:2060</div>
        </div>
        </div>
        <div className='w-[100vw]'>
        <div className="cards w-[85vw] h-[24rem] bg-[#255799] rounded-2xl relative overflow-hidden">
<img src="/Images/principal.jpg" alt="pictures of teachers" className='absolute w-full h-full object-cover ' />
<div className='absolute w-full h-full z-10 bg-black/20'></div>
<div className='uppercase z-20 font-[font1] text-3xl text-white absolute bottom-3 left-3'>Principal</div>
        </div>
        </div>
        
      </div>
      {/* Services-card-section */}
      <Services/>
      </div></section>
    </div>
  )
}

export default About
