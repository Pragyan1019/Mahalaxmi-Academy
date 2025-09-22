import React, { useContext, useRef } from 'react'
import HalfscreenNavbar from './halfscreenNavbar'
import { navContext } from '../context/NavContext'

const Navbar = () => {
  const [navOpen,setnavOpen] = useContext(navContext)
  return (<>
    //bg-[linear-gradient(270deg,#cad2e0,#1b3d6d_50%,#00b2cd)]
    <div className='h-[105px] bg-[linear-gradient(270deg,#e6edf5,#1b3d6d_50%,#00a8d6)] z-20  fixed top-0  left-0 w-full'>
    <div className='w-full  text-white  h-[97px] bg-gradient-to-r from-[#255799] to-[#1b3d6d] '>
        <div className='w-full h-full flex justify-between  items-center'>
            <div className='relative left-3 flex flex-col'>
            <h1 className='uppercase font-[font1]  text-4xl font-bold'>Mahalaxmi</h1>
            <h2 className='uppercase absolute -bottom-4 text-xl font-bold'>Academy</h2>
            </div>
            <div  className='relative right-3 w-12 '>
            { !navOpen && 
             <div onClick={()=>{
              setnavOpen(true)
            }} className='w-full h-full'>
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 22" fill="currentColor"><path d="M3 4H21V6H3V4ZM9 11H21V13H9V11ZM3 18H21V20H3V18Z"></path></svg></div>}  
            { navOpen && 
             <div onClick={()=>{
              setnavOpen(false)
            }} className='w-full h-full'>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd"></path></svg>
               </div>}  
           
            </div>
        </div>
    </div>
     <HalfscreenNavbar/> 
    </div>
    </>
  )
}

export default Navbar
