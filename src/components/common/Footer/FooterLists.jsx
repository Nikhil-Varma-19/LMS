import React from 'react'
import { Link } from 'react-router-dom'

export default function FooterLists({lists,name,links}) {
	return (
		<div className='flex flex-col gap-3'>
    <h2 className='text-white text-[19px] font-medium leading-tight opacity-80'>{name}</h2>
		<ul className='space-y-2'>
        {lists.map((item, index) => (
          <li key={index} className='text-richblack-500 cursor-pointer hover:text-richblack-50 transition-all duration-200'><Link to={links[index]}>{item}</Link></li>
        ))}
      </ul>
		</div>
	)
}
