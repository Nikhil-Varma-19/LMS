import React,{useState,useEffect} from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import IconBtn from '../../../common/IconBtn'
import { resetCourseState, setStep } from '../../../../slices/courseSlice'
import { COURSE_STATUS } from '../../../../utilis/constants'

export default function PubliceCourse() {

	const dispatch =useDispatch()
	const [loading, setLoading] = useState(false)
	const {token}=useSelector(state => state.auth)
	const {course}=useSelector(state => state.course)
	const {register,getValues,setValue,handleSubmit}=useForm()

	useEffect(() => {
		if(course?.status == COURSE_STATUS.PUBLISHED){
			setValue("public",true)
		}	
	}, [])
	
	const goToCourse=()=>{
		dispatch(resetCourseState())
	}

	const handleCoursePublish=async()=>{
    if((course?.status == COURSE_STATUS.PUBLISHED && getValues("public") == true) || (course?.status == COURSE_STATUS.DRAFT && getValues("public") == false)){
				goToCourse()
				return;
		}
		const formData=new FormData()
		formData.append("courseId",course._id)
		const courseStataus=getValues("public") ? COURSE_STATUS.PUBLISHED : COURSE_STATUS.DRAFT
		formData.append("status",courseStataus)

		setLoading(true)
		const result=await editCourseDetails(formData,token)
		if(result) goToCourse()

			setLoading(false)
	}
 
	const onSubmit=()=>{
      handleCoursePublish()
	}
	const goBack=()=>{
   dispatch(setStep(2))
	}


	return (
		<div className='rounded-md border-[1px] bg-richblack-800 border-richblack-800 text-white mt-2'>
			<div className='m-10   items-center'>
				<p className='text-2xl'>Publish Course</p>
			<form onSubmit={handleSubmit(onSubmit)}>
				<div className='mt-5 items-center'>
					<label htmlFor="public">
					<input type="checkbox" id='public' {...register("public")} className='rounded h-4 w-4' />
					<span className='ml-3 text-xl'>Make this Course as public</span></label>
				</div>
				<div className='flex justify-end gap-x-7'>
					<button
					type='button'
					disabled={loading}
					onClick={goBack}
					>Back</button>
					<IconBtn text="Save Change" disabled={loading} />
				</div>
			</form>
			</div>
		</div>
	)
}
