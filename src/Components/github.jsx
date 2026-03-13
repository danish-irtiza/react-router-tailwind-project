import { useState, useEffect } from 'react'
import { useLoaderData } from 'react-router-dom'
function Github() {
  const [data, setData] = useState({})
const loadData = useLoaderData();
  useEffect(() => {
setData(loadData)
  }, [loadData])

  return (
    <div className='flex flex-col items-center gap-4 p-10'>
      <img 
        className='object-cover w-32 h-32 border-4 border-orange-700 rounded-full' 
        src={data.avatar_url} 
        alt="Github user" 
      />
      <h1 className='text-2xl font-bold text-gray-900'>{data.name}</h1>
      <p className='text-gray-500'>{data.bio}</p>
      <div className='flex gap-8 mt-4'>
        <div className='text-center'>
          <p className='text-2xl font-bold text-orange-700'>{data.followers}</p>
          <p className='text-sm text-gray-500'>Followers</p>
        </div>
        <div className='text-center'>
          <p className='text-2xl font-bold text-orange-700'>{data.following}</p>
          <p className='text-sm text-gray-500'>Following</p>
        </div>
        <div className='text-center'>
          <p className='text-2xl font-bold text-orange-700'>{data.public_repos}</p>
          <p className='text-sm text-gray-500'>Repos</p>
        </div>
      </div>
    </div>
  )
}

export default Github