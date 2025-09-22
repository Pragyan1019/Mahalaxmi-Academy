import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Divider from './divider'

const Herosection = () => {
  useGSAP(function(){
    const tl=gsap.timeline()
tl.from('.title',{
  y:100,
  opacity:0,
  duration:1,
  stagger:{
    amount:0.2
}})
tl.from('.button',{
  opacity:0,
  duration:1,
})
  })
  return (
    <section id='home'>
    <div className='w-full h-[63vh] bg-blue-500 mt-8 relative'>
        <img className='w-full h-full cover absolute inset-0' src="https://cdn.pixabay.com/photo/2024/07/31/12/20/books-8934573_1280.jpg" alt="picture" />
        <div className='absolute inset-0 bg-black/20'></div>
        <div className='absolute bottom-[10vh] z-10 left-0 text-6xl font-bold font-[font3] text-white pl-2'>
            <h1 className='flex flex-col title'>
                <p>A<span className='text-[#255799]'> Community</span></p>
                <p> of Lifelong Learners</p>
                </h1>
                <div className='text-xl mt-[5vh] w-fit bg-white rounded-2xl button'>
                    <h1 className='text-[#120048] px-4 py-2 '>Join our Community</h1>
                </div>
        </div>
        <div className='absolute bottom-0 w-full'>
        <Divider/>
        </div>
    </div></section>
  )
}

export default Herosection
