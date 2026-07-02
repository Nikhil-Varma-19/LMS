import React, { useState } from 'react'
import {sidebarLinks} from "../../../data/dashboard-links"
import { logout } from '../../../servers/operations/authAPI'
import { useDispatch, useSelector } from 'react-redux'
import SideBarLink from '../../common/DAshBpard/SideBarLink'
import { useNavigate } from 'react-router-dom'
import { BiLogOut } from "react-icons/bi";
import ComfirmModal from '../../common/ComfirmModal'

export default function SideBar() {
	const {loading : authLoading}=useSelector(state => state.auth)
	const {loading : profileLoading,user}=useSelector(state => state.profile)
	const dispatch=useDispatch()
	const navigate=useNavigate()
	const [confirmModal,setConfirmModal]=useState(null)

	if(authLoading || profileLoading){
		return ( <Spinner/>)
	}
	// h-[calc(100vh-3.5rem)]
	return (
		<div>
			<div className='flex min-w-[210px] flex-col border-r-[1px]  border-r-richblack-700  py-10 bg-richblack-800  text-white h-full '>
						<div className='flex flex-col'>
							{
								sidebarLinks.map((link,index)=>{
									if(link.type && user.accountType !== link.type) return null
									return (<SideBarLink key={index} link={link}/>)
								})
							}
						</div>
						<div className='mx-auto mt-6 mb-6 h-[1px] w-10/12 bg-richblack-600'></div>
						<div className='flex flex-col justify-center'>
								<SideBarLink  link={{name:"Setting",path:"dashboard/settings",icon:"VscSettingsGear"}}/>
								<button
								onClick={ ()=> setConfirmModal({
									text1:"Are you Sure?",
									text2:"You will be logout out from your Account",
									"btn1Text":"Logout",
									"btn2Text":"Cancel",
									btn1Handler:() => dispatch(logout(navigate)),
									btn2Handler:()=> setConfirmModal(null),
								})}
								className='m-4 '
								>
									<div className='flex flex-row gap-x-3 m-1 items-center ml-4'>
									<BiLogOut className='text-2xl'/>
									<span className='text-lg'>Logout</span>
									</div>
								</button>
						</div>
			</div>
			{confirmModal && <ComfirmModal modalData={confirmModal}/>}
		</div>
	)
}
