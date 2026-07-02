import React from 'react'
import { useSelector } from 'react-redux'
import Spinner from '../components/common/Spinner/Spinner'
import SideBar from '../components/core/DashBoard/SideBar'
import { Outlet } from 'react-router-dom'

export default function DashBoard() {

	const {loading : authLoading}=useSelector(state => state.auth)
	const {loading : profileLoading}=useSelector(state => state.profile)

	if(authLoading || profileLoading){
		return ( <Spinner/>)
	}
// min-h-[calc(100vh-3.5rem)]
	return (
		<div className='relative flex h-[calc(100vh-5rem)] overflow-hidden'>
			<SideBar/>
			<div className=' flex-1 overflow-auto '>
				<div className='mx-auto w-11/12 max-w-[1000px] py-10 '>
					<Outlet/>
				</div>
			</div>
		</div>
	)
}
