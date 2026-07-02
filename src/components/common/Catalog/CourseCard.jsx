import React,{useState,useEffect} from 'react'
import { Link } from 'react-router-dom'
import RatingStar from "../RatingStar/RatingStar"
import GetAvgRating from '../../../utilis/avgRating'

export default function CourseCard({course,height}) {
	const[avgRating,setAvgRating]=useState(0)
	useEffect(() => {
		const res=GetAvgRating(course.ratingAndReviews)
		if(res) setAvgRating(res)
	}, [course])
	

	return (
		<div className='text-yellow-5'>
			<Link to={`/course/${course._id}`}>
			<div className='flex flex-col gap-2'>
				<img src={course?.thumbnail ?? ""} alt="course_image" className={`${height} w-3/4 object-cover rounded-xl`} />
				<div>
					<p>Name : {course?.courseName}</p>
					<p>Instructor : {course?.instructor?.firstName} {course?.instructor?.lastName}</p>
					<div className='flex gap-x-3'>
						<span>{avgRating || 0}</span>
						<RatingStar Review_Count={avgRating}/>
						<span>{course?.ratingAndReviews?.length} Rating</span>
					</div>
					<p>Price : {course?.price}</p>
				</div>
			</div>
			</Link>
		</div>
	)
}
