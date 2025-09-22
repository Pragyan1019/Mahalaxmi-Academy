import React from 'react'

const Aboutdivider = () => {
  return (
    <div className=''>
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
  {/* <!-- light transparent waves --> */}
  <path d="M0,0V40c80,30,200,50,340,30s240-90,360-60,220,110,360,70c60-18,100-50,140-80V0Z" 
        opacity="0.25" fill="#255799"></path>

  {/* <!-- middle wave with some “drops” --> */}
  <path d="M0,0V25c60,40,180,60,300,40s220-80,340-60,220,100,360,60c40-12,80-40,120-70v35
           c-10,30-20,60-40,75s-60,10-80-15
           c-10-15-10-35,0-50
           c-15,15-30,35-60,40s-60-10-80-30
           c-20-20-30-40-40-50
           c-10,20-20,50-40,70s-60,30-90,15
            c-20-10-30-30-40-50" 
        opacity="0.5" fill="#255799"></path>

  {/* <!-- darker bottom wave --> */}
  <path d="M0,0V15c80,50,220,75,380,45s240-90,380-70,260,110,440,60V0Z" 
        fill="#255799"></path>
</svg>

        </div>
  )
}

export default Aboutdivider
