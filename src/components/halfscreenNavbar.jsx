import React, { useContext, useRef,useEffect } from 'react'
import { useGSAP } from '@gsap/react' 
import gsap from 'gsap'
import { navContext } from '../context/NavContext'

const HalfscreenNavbar = () => {
   const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
    const [navOpen,setnavOpen] = useContext(navContext)
    const navref = useRef(null)
 useEffect(() => {
        if (navref.current) {
            gsap.set('.nav', { scaleY: 0, transformOrigin: "top" })
            gsap.set('.links', { opacity: 0, rotateX: 90 })
        }
    }, [])

   function animationopen(){
  const tl = gsap.timeline()
  tl.fromTo('.nav',
    { scaleY: 0, transformOrigin: "top" },
    { scaleY: 1, duration: 0.3 }
  )
  tl.fromTo('.links',
    { opacity: 0, rotateX: 90 },
    { opacity: 1, rotateX: 0, stagger: { amount: 0.3 } }
  )
}

function animationclose(){
  const tl = gsap.timeline()
  tl.to('.links', {
    opacity: 0,
    rotateX: 90,
    stagger: { amount: -0.1 }
  })
  tl.to('.nav', {
    scaleY: 0,
    transformOrigin: "top",
    duration: 0.3
  })
}
useGSAP(function(){
    if(navOpen){
        animationopen()
    }
    else{
        animationclose()
    }
},[navOpen])
  return (
    <div ref={navref} className='nav absolute origin-top  top-24 left-0 w-full bg-[#025696] z-30 text-white font-[font1] font-semibold text-xl'>
<p onClick={()=> scrollToSection("home")} className='links text-center border-t-1 py-1 uppercase'>
    Home 
</p>
<p onClick={()=> scrollToSection("about")} className='links text-center border-t-1 py-1 uppercase'>
    About us
</p>
<p onClick={()=> scrollToSection("services")} className='links text-center border-t-1 py-1 uppercase'>
Facilities 
</p>
<p onClick={()=> scrollToSection("contact")} className='links text-center border-t-1 py-1 uppercase'>
Contact</p>
    </div>
  )
}

export default HalfscreenNavbar
