import { useState } from 'react'
import Header from '../components/Header'

function Home() {
  return (
    <>
      <div>
        <Header />
        <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-800 text-center my-8 text-wrap'>Welcome to R1 RCM Claims Tool</h1>
      </div>
    </>
  )
}

export default Home
