import React from 'react'

const SingleArticlePage = async({params}) => {
    let {id} = await params;

    console.log(id);
  return (
    <div>SingleArticlePage: {id}</div>
  )
}

export default SingleArticlePage