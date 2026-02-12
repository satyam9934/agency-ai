import React from 'react'

export const Title = ({title, desc}) => {
  return (
    <div className='text-center' >
        <h2 className='text-3xl  sm:text-5xl font font-medium mb-4' >{title}</h2>
        <p className='max-w-lg text-center text-gray-500 dark:text-white/75 mb-6' >{desc}</p>
    </div>
  )
}
