import HighlightText from "./HighlightText";
import knowYourProgress from "../../../assets/Images/Know_your_progress.png"
import compareWithOther from  "../../../assets/Images/Compare_with_others.png"
import planYourLesson from "../../../assets/Images/Plan_your_lessons.png"
import CTAButton from "./CTAButton";

function LearningSwiss() {
	return (
		<div className="mt-[130px]">
			<div className='flex flex-col gap-5 justify-center items-center '>

				<div className="text-4xl font-semibold text-center">
				Your swiss knife for <HighlightText text={"learning any language"}/>
				</div>
				<div className="text-lg text-center text-richblack-600 mx-auto w-[80%] font-medium">
					Using spin making learning multiple languages easy. with 20+ languages realistic voice-over, progress tracking, custom schedule and more.</div>
			</div>
			<div className="flex flex-row items-center justify-center">
    <img src={knowYourProgress} alt="Know Your Progress" className="object-contain -mr-32" />
    <img src={compareWithOther} alt="Compare With Other" className="object-contain" />
    <img src={planYourLesson} alt="Plan Your Lesson" className="object-contain -ml-36" />
			</div>
			<div className=" w-fit mx-auto">
			<CTAButton active={true} linkTo={"/singup"}>
				Learn More
			</CTAButton>
			</div>
		</div>
	)
}

export default LearningSwiss