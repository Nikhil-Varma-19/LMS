import { BsPeopleFill } from "react-icons/bs";
import { MdPlayLesson } from "react-icons/md";

export default function CourseCard({course,currentCard,setCurrentCard}) {
	return (
		<div className={`${currentCard == course.heading ? "bg-white shadow-[12px_12px_0_0] shadow-yellow-50" : "bg-richblack-800"}`}
		onClick={()=>setCurrentCard(course.heading)}
		>
			<div className=' w-[340px] h-[280px] flex flex-col justify-evenly gap-10 text-richblack-300 cursor-pointer'>
			<div className='flex flex-col gap-2  p-5'>
			<h3 className={`text-xl font-semibold ${currentCard == course.heading  ? "text-richblack-700" : "text-white"}`}>{course.heading}</h3>
			<p className="text-base text-richblack-300">{course.description}</p>
		</div>
		<div className={`flex flex-row justify-around gap-10 border-dashed border-t-2 p-4 ${currentCard == course.heading ? "text-blue-100 border-richblack-400" : ""}`}>
		 <div className='flex flex-row gap-2 items-center'>
		 <BsPeopleFill />
		 <p>{course.level}</p>
		 </div>
		 <div className="flex flex-row gap-2 items-center">
		 <MdPlayLesson />
		 <p>{course.lessionNumber} Lession</p> 
		 </div>
		</div>
			</div>
		</div>
	)
}

