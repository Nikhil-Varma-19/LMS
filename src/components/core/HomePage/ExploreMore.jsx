import {useState} from 'react'
import {HomePageExplore} from "../../../data/homepage-explore"
import HighlightText from './HighlightText'
import CourseCard from './CourseCard'




const tabNames=["Free","New to Coding","Most Popular","Skills Paths","Career Paths"]

export default function ExploreMore() {

	const [tabName, setTabName] = useState(tabNames[0])
	const [currentCoures,setCurrentCoures]=useState(HomePageExplore[0].courses)
	const [currentCard,setCurrentCard]=useState(HomePageExplore[0].courses[0].heading)

	const setCard=(value)=>{
		setTabName(value)
		let result
		HomePageExplore.forEach(ele => {
			if(ele.tag == value) {result=ele}
		} )
		setCurrentCoures(result.courses)
		setCurrentCard(result.courses[0].heading)
	}



	return (
		<div className='flex flex-col items-center'>
			<div className='text-4xl font-semibold  text-center '>
			Unlock the 
			<HighlightText text={"Power of Code"}/>
			</div>
			<p className='text-center text-lg text-richblack-300 font-semibold mt-2'>Learn to Build Anything You Can Imagine</p>
			<div className='flex flex-row gap-5 bg-richblack-800 rounded-full px-2 py-1 mt-5  '>
				{
					tabNames.map((element,i)=>(
						<div
						key={i}
						 className={` items-center cursor-pointer hover:text-white hover:rounded-full px-8 py-2 hover:bg-richblack-900 text-[16px] ${tabName == element ? "text-white rounded-full px-8 py-2 bg-richblack-900" : "text-richblack-500"} transition-all duration-200`}
						onClick={()=> setCard(element)
						}
						>
							{element}
						</div>
					))
				}
			</div>

			<div className='	hidden lg:block lg:h-[200px]'></div>
			<div className=' lg:absolute  justify-center gap-10 lg:gap-0 flex lg:justify-between flex-wrap w-full lg:bottom-[0] lg:left-[50%] lg:translate-x-[-50%] lg:translate-y-[50%]  lg:mb-0 mb-7 lg:px-0 px-3'>
				{
					currentCoures.map((e,i)=>{
						return(
							<CourseCard course={e} key={i} currentCard={currentCard} setCurrentCard={setCurrentCard}/>
						)
					})
				}
			</div>
		</div>
	)
}
