import React from "react";
import CTAButton from "./CTAButton";
import { TypeAnimation } from "react-type-animation";
import { FaArrowRight } from "react-icons/fa";

export default function CodeBlock({
  position,
  heading,
  subheading,
  ctabth1,
  ctabth2,
  codeblock,
  backgroundGradient,
  codeColor,
}) {
  return (
    <div className={`flex ${position} my-20 justify-between gap-10`}>
      <div className="flex flex-col gap-8 w-[50%]">
        {heading}
        <div className="text-richblack-300 font-bold">{subheading}</div>
        <div className="flex gap-40 mt-7">
        <CTAButton active={ctabth1.active} linkTo={ctabth1.linkTo}>
          <div className="flex gap-2 items-center">
            {ctabth1.text}
            <FaArrowRight />
          </div>
        </CTAButton>
        <CTAButton active={ctabth2.active} linkTo={ctabth2.linkTo}>
          {ctabth2.text}
        </CTAButton>
      </div>
      </div>

      <div className="h-fit code-border flex flex-row py-3 text-[10px] sm:text-sm leading-[18px] sm:leading-6 relative w-[100%] lg:w-[470px] border-2 border-richblack-500">
      {backgroundGradient}
        <div className="text-center flex flex-col w-[10%] select-none font-inter font-bold text-richblack-400">
          <p>1</p>
          <p>2</p>
          <p>3</p>
          <p>4</p>
          <p>5</p>
          <p>6</p>
          <p>7</p>
          <p>8</p>
          <p>9</p>
          <p>10</p>
          <p>11</p>
        </div>
        <div className={`flex flex-col w-[90%] gap-2 font-bold font-mono pr-2 ${codeColor} `}>
        <TypeAnimation
            sequence={[codeblock, 1000, ""]}
            cursor={true}
            repeat={Infinity}
            style={{
              whiteSpace: "pre-line",
              display: "block",
            }}
            omitDeletionAnimation={true}
          />
        </div>
      </div>
      
    </div>
  );
}
