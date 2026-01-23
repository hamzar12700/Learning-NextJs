import React from 'react'

const ApiCards = ({promise}) => {
    console.log(promise);
  return (
    <div>{
        [].map((res)=>{
            return <div>
                {res.id}
            </div>
        })}</div>
  )
}

export default ApiCards