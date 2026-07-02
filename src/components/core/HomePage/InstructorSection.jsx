import React from "react";
import InstructorImg from "../../../assets/Images/Instructor.png";
import HighlightText from "./HighlightText";
import CTAButton from "./CTAButton";
import { FaArrowRight } from "react-icons/fa";

export default function InstructorSection() {
  return (
    <div className="mt-16">
      <div className="flex flex-row items-center gap-20">
        <div className="w-[45%]">
          <img src={InstructorImg} alt="Instructor Image" className="object-contain " />
        </div>
        <div className="w-[40%] flex flex-col gap-10">
          <div className="text-5xl font-inter	font-medium">
            <p>Become an</p>
            <HighlightText text={"instructor"} />
          </div>
          <div className=" text-richblack-400 text-[18px]">
            <p>
              Instructors from around the world teach millions of students on
              StudyNotion. We provide the tools and skills to teach what you
              love.
            </p>
          </div>
          <div className="w-fit">
            <CTAButton active={true} linkTo={"/signup"}>
              <div className="flex flex-row gap-5 items-center px-2 font-inter font-semibold text-base">
                <p>Start Taeching Today</p>
								<FaArrowRight/>
              </div>
            </CTAButton>
          </div>
        </div>
      </div>
    </div>
  );
}
