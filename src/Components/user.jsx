import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const  {id} = useParams()
  return (

    <div>
        <h1 className='p-2 text-3xl text-center bg-gray-400'>User: {id}</h1>
    </div>
  )
}

export default User