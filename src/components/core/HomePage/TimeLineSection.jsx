import React from 'react'
import Logo1 from "../../../assets/TimeLineLogo/Logo1.svg"
import Logo2 from "../../../assets/TimeLineLogo/Logo2.svg"
import Logo3 from "../../../assets/TimeLineLogo/Logo3.svg"
import Logo4 from "../../../assets/TimeLineLogo/Logo4.svg"
import timeLineImg from "../../../assets/Images/TimelineImage.png"

const timeLine=[
	{
		logo:Logo1,
		title:"Leadership",
		"description":"Fully commited to the success company"
	},
	{
		logo:Logo2,
		title:"Responsibility",
		"description":"Students will always be our top priority"
	},
	{
		logo:Logo3,
		title:"Flexibility",
		"description":"The ability to switch is an important skills"
	},
	{
		logo:Logo4,
		title:"Solve the problem",
		"description":"Code your way to a solution"
	},
]

export default function TimeLineSection() {

	return (
		<div className='mt-10'>
			<div className='flex flex-row gap-10 items-center justify-between'>
         
				 <div className='flex flex-col w-[50%] gap-12 mr-9'>
					{
						timeLine.map((e,i)=>(
							<div className='flex flex-row gap-x-7' key={i}>
								<div className='w-[50px] h-[50px]  bg-white flex items-center rounded-full justify-center  shadow-white'>
                    <img src={e.logo} alt=""  />
								</div>
								<div className='flex flex-col '>
									<p className='text-lg  font-semibold'>{e.title}</p>
									<p className='font-thin font-inter'>{e.description}</p>
								</div>
							</div>
						))
					}
				 </div>
				 <div className='relative shadow-[10px_-5px_50px_-5px] shadow-blue-200 rounded w-[85%] '>
					<img src={timeLineImg} alt="" className='shadow-white rounded object-cover h-fit' />

					<div className='absolute bg-caribbeangreen-700 flex flex-row items-center px-10 py-5 text-white uppercase gap-x-10 justify-evenly left-[50%] translate-x-[-50%] bottom-[-14%] h-[25%] '>
						<div className='flex flex-row items-center justify-between  gap-6 px-7'>
							<p className='text-3xl font-bold'>10</p>
							<p>Years <br/>experiences</p>
						</div>	
						<div className='w-[1px] h-12 border border-caribbeangreen-300'></div>
						<div className='flex flex-row items-center justify-between gap-6 px-7 '>
							<p className='text-3xl font-bold'>250</p>
							<p>types of <br/>courses</p>
						</div>
					</div>
				 </div>
			</div>
		</div>
	)
}
