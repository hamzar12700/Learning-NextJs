import React, { Suspense } from 'react'
import ApiCards from '../components/ApiCards'

const About =  async() => {
const promise = fetch(`https://fakestoreapi.com/products`).then((res)=> res.json)
  
  return (
    <div>
      <Suspense fallback={<div>Loading.....</div>}>

        <ApiCards promise={promise} />
      </Suspense>
    </div>
  )
}

export default About