import React from 'react'
import * as vscIcon from "react-icons/vsc"
import { useDispatch } from 'react-redux'
import { matchPath, matchRoutes, NavLink, useLocation } from 'react-router-dom'

export default function SideBarLink({link}) {
	const Icon=vscIcon[link.icon]
	const location=useLocation()
	const dispatch=useDispatch()

	const matchRoute=(route)=>{
    return matchPath({path:route},location.pathname)
	}

	return (
		<NavLink
		to={link.path}
		className={`relative px-8 py-2  text-sm font-medium  ${matchRoute(link.path) ? "bg-yellow-700" : "bg-opacity-0"}`}>
  
	<span className={`absolute left-0 top-0 h-full w-[0.2rem] bg-yellow-400 ${matchRoute(link.path) ? "opacity-100" : "opacity-0"}`}></span>
	<div className='flex flex-row gap-x-3 m-1 items-center'>
		<Icon className="text-2xl"/>
		<span className='text-lg'>{link.name}</span>
	</div>

		</NavLink>
	)
}
