import React from 'react'
import { Link } from 'react-router-dom'

export default function CTAButton({children,active,linkTo}) {
	return (
		<Link to={linkTo}>
			<div className={`text-center text-[13px] font-bold rounded-md px-7 py-4 hover:scale-95 transition-all duration-200 ${active ? "bg-yellow-50 text-black" : "bg-richblack-800 text-white"}`}>
				{children}
			</div>
		</Link>

	)
} 
