import React, { act } from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import HighlightText from "../components/core/HomePage/HighlightText";
import CTAButton from "../components/core/HomePage/CTAButton";
import Banner from "../assets/Images/banner.mp4";
import CodeBlock from "../components/core/HomePage/CodeBlock";
import TimeLineSection from "../components/core/HomePage/TimeLineSection";
import LearningSwiss from "../components/core/HomePage/LearningSwiss";
import InstructorSection from "../components/core/HomePage/InstructorSection";
import Footer from "../components/common/Footer/Footer";
import ExploreMore from "../components/core/HomePage/EXploreMore";

export default function () {
  return (
    <div>
      {/* Seaction 1 */}

      <div className="relative flex flex-col mx-auto w-11/12 text-white items-center justify-between max-w-maxContent ">
        <Link to="/signup">
          <div className=" group mx-auto rounded-full font-bold text-richblack-200 bg-richblack-800 w-fit transition-all duration-200 hover:scale-95">
            <div className="flex flex-row mt-16 p-1 items-center gap-3 rounded-full px-10 py-[5px] group-hover:bg-richblack-900">
              <p>Become an Instructor</p>
              <FaArrowRight />
            </div>
          </div>
        </Link>

        <div className="text-center text-4xl font-semibold mt-7">
          Empower your Future with
          <HighlightText text={"Coding Skills"} />
        </div>
        <div className="mt-4 w-[90%] text-richblack-400 text-lg text-center font-bold">
          With our online coding courses, you can learn at your own pace, from
          anywhere in the world, and get access to a wealth of resources,
          including hands-on projects, quizzes, and personalized feedback from
          instructors.
        </div>

        <div className="flex flex-row gap-16 mt-8">
          <CTAButton active={true} linkTo={"/signup"}>
            Learn more
          </CTAButton>
          <CTAButton active={false} linkTo={"/login"}>
            Book a Demo
          </CTAButton>
        </div>

        <div className="shadow-[10px_-5px_50px_-5px] shadow-blue-200 mx-3 my-12 rounded">
          <video
            src={Banner}
            muted
            loop
            autoPlay
            width={1000}
            className="rounded"
          />
        </div>

        {/* Code Section 1 */}

        <div className="w-11/12">
          <CodeBlock
            position={"lg:flex-row"}
            heading={
              <div className="text-4xl font-semibold">
                Unlock Your
                <HighlightText text={"coding potential"} />
                with our online courses.
              </div>
            }
            subheading={
              "Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."
            }
            ctabth1={{
              text: "Try it YourSelf",
              active: true,
              linkTo: "signup",
            }}
            ctabth2={{
              text: "Learn more",
              active: false,
              linkTo: "login",
            }}
            codeblock={`<!DOCTYPE html>\n <html lang="en">\n<head>\n<title>This is myPage</title>\n</head>\n<body>\n<h1><a href="/">Header</a></h1>\n<nav> <a href="/one">One</a> <a href="/two">Two</a> <a href="/three">Three</a>\n</nav>\n</body>`}
            codeColor={"text-yellow-100"}
            backgroundGradient={
              <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 h-64 w-full absolute"></div>
            }
          />
        </div>

        {/* Code Section 2 */}

        <div className="w-11/12 ">
          <CodeBlock
            position={"lg:flex-row-reverse"}
            heading={
              <div className="text-4xl font-semibold">
                Start
                <HighlightText text={"coding in"} />
                <br />
                <HighlightText text={"seconds"} />
              </div>
            }
            subheading={
              "Go ahead, give it a try. Our hands-on learning environment means you'll be writing real code from your very first lesson."
            }
            ctabth1={{
              text: "Continues Lesson",
              active: true,
              linkTo: "signup",
            }}
            ctabth2={{
              text: "Learn more",
              active: false,
              linkTo: "login",
            }}
            codeblock={`<!DOCTYPE html>\n <html lang="en">\n<head>\n<title>This is myPage</title>\n</head>\n<body>\n<h1><a href="/">Header</a></h1>\n<nav> <a href="/one">One</a> <a href="/two">Two</a> <a href="/three">Three</a>\n</nav>\n</body>`}
            codeColor={"text-yellow-100"}
            backgroundGradient={
              <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 h-64 w-full absolute"></div>
            }
          />
        </div>

        <ExploreMore/>
      </div>

      {/* Seaction 2 */}

      <div className="text-richblack-700 bg-pure-greys-5">
        <div className="homePage_bg h-[310px]">
          <div className="mx-auto w-11/12 max-w-maxContent flex flex-col items-center justify-center gap-5">
            <div className="h-[200px]"></div>
            <div className="flex flex-row gap-7 text-white">
              <CTAButton active={true} linkTo={"/signup"}>
                <div className="flex flex-row gap-5 items-center">
                  Explore Full Catalog
                  <FaArrowRight />
                </div>
              </CTAButton>
              <CTAButton active={false} linkTo={"/login"}>
                Learn more
              </CTAButton>
            </div>
          </div>
        </div>

        <div className="w-11/12 flex flex-col max-w-maxContent items-center justify-center gap-7 mx-auto">
          <div className="flex flex-row justify-between mt-[90px]">
            <div className="w-[50%] text-4xl">
              <p className="font-inter font-semibold">
                Get the skills you need for a
              </p>
              <HighlightText text={"job that is in demand."} />
            </div>
            <div className=" flex flex-col gap-10 w-[40%] items-start">
              <div>
                <p className="text-base">
                  The modern StudyNotion is the dictates its own terms.{" "}
                </p>
                <p className="text-base">
                  Today, to be a competitive specialist requires more than
                  professional skills..{" "}
                </p>
              </div>
              <CTAButton active={true} linkTo={"/signup"}>
                Learn More
              </CTAButton>
            </div>
          </div>
          <TimeLineSection />
          <LearningSwiss />
          <div></div>
        </div>
      </div>
      {/* Seaction 3 */}
      <div className=" w-11/12 flex flex-col mx-auto max-w-maxContent items-center justify-between bg-richblack-900  text-white">
        <InstructorSection />

        <h2>Reviews from other learners</h2>
      </div>
      {/* Footer */}

      <Footer />
    </div>
  );
}
