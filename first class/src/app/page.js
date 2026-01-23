import Link from 'next/link'
import React from 'react'

const Home = () => {
  return (
    <div  className='flex gap-3'>
      <Link href='/' className='bg-red-500'> Home</Link>
      <Link href='/about'>About</Link>
      <Link href='/contact'>Contact</Link>
    </div>
  )
}

export default Home