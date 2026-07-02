import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { getFullDetailsOfCourse } from '../../../servers/operations/courseDetailsAPI'
import { setCourse, setEditCourse } from '../../../slices/courseSlice'
import Spinner from '../../common/Spinner/Spinner'
import RenderStep from '../AddCourse/RenderStep'

export default function EditCourse() {

	const dipatch=useDispatch()
	const {courseId}=useParams()
	const [loading,setLoading]=useState(false)
	const {token }=useSelector(state => state.auth)
	const {course}=useSelector(state => state.course)

	useEffect(() => {
  const fetchCourseDetail=async () => {
		setLoading(true)
		const result=await getFullDetailsOfCourse(courseId,token)
		if(result?.courseDetails){
      dipatch(setEditCourse(true))
			dipatch(setCourse(result?.courseDetails))
		}
		setLoading(false)
	}
   fetchCourseDetail()
	}, [])
	

	return (
		<div>
		  {loading ? (<Spinner/>) : course ? (
				<RenderStep/>
			) : (
				<div>
					<h1>No Course Found</h1>
				</div>
			) }
		</div>
	)
}
