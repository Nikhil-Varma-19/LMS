import React,{useState,useEffect} from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { MdAdd } from "react-icons/md";
import IconBtn from '../../common/IconBtn';
import { fetchInstructorCourses } from '../../../servers/operations/courseDetailsAPI'
import CourseTable from './CourseTable';

export default function MyCourses() {

	const [courses, setCourses] = useState([])
	const  {token}=useSelector(state => state.auth)
	const navigate=useNavigate()

	useEffect(() => {
		const fetchCourses=async () => {
			const result=await fetchInstructorCourses(token)
			if(result ) setCourses(result)
		}
		fetchCourses()
	}, [])
	

	return (
		<div>
    <div className='flex justify-between'>
			<h1 className='text-white text-2xl font-medium'>My Courses</h1>
			<IconBtn
			text="Add Course"
			onClick={()=> navigate("/dashboard/add-course")}>
				<MdAdd />
			</IconBtn>
		</div>
		{courses.length>0 ? <CourseTable courses={courses} setCourses={setCourses}/> : 
		<div className='flex items-center justify-center'>
			<h1 className='text-richblack-5 text-3xl'>No Course Found</h1>
		</div>
		}
		</div>
	)
}
