import React from "react";
import {useGSAP} from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger';
const Secondsection = () => {
  gsap.registerPlugin(ScrollTrigger);

useGSAP(function(){

gsap.from('.why-choose-title',{
  y:100,
  opacity:0,
  duration:2,
  scrollTrigger:{
  trigger:'.why-choose-title',
  start:'top 70%', 
  end:'bottom 50%',
   
  }
})
gsap.from('.why-choose-text',{
  y:20,
  opacity:0,
  duration:0.5,
  stagger: 0.3,
  scrollTrigger:{
  trigger:'.why-choose-text',
  start:'top 70%', 
  end:'top 30%',
  scrub:1,
  }
})
})


  return (
    <>
      <div className="z-50 text-3xl w-full h-[80vh]  bg-[#255799] text-white">
        <div className="text-center text-4xl font-[font1] font-bold pt-5 why-choose-title">
          <h1>Why Choose Mahalaxmi Academy ?</h1>
        </div>
        <div className="why-choose-text">
        <div className="flex flex-col gap-4 px-4 mt-10">
          <img src="/public/Images/security.png" alt="" className="w-10 mx-auto  " />
          <h1 className="font-[font1] text-center font-extrabold uppercase text-xl">Strong Foundation</h1>
          <p className="text-center font-[font3]  font-light text-lg leading-relaxed">M.A. is the strong academic foundation for future success</p>
        </div>
        <div className="flex flex-col gap-4 px-4 mt-10">
          <img src="/public/Images/leaf.png" alt="" className="w-10 mx-auto  " />
          <h1 className="font-[font1] text-center font-extrabold text-xl">NATURALLY HEALTHY ENVIRONMENT</h1>
          <p className="text-center font-[font3]  font-light text-lg leading-relaxed">M.A. nurtures a naturally healthy environment for growth.</p>
        </div>
        <div className="flex flex-col gap-4 px-4 mt-10">
          <img src="/public/Images/security.png" alt="" className="w-10 mx-auto  " />
          <h1 className="font-[font1] text-center font-extrabold uppercase text-xl">Strong Foundation</h1>
          <p className="text-center font-[font3]  font-light text-lg leading-relaxed">M.A. is the strong academic foundation for future success</p>
        </div>
        </div>
      </div>
    </>
  );
};

export default Secondsection;
