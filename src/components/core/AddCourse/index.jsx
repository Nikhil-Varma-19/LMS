import { AiFillThunderbolt } from "react-icons/ai";
import RenderStep from "./RenderStep";

export default function AddCourse() {
  return (
    <div className="flex flex-col md:flex-row justify-between gap-6">
      <div className="flex-1">
        <h1 className="text-white text-2xl mb-6 text-center ">Add Course</h1>
        <RenderStep /> 
      </div>
      <div className="w-full md:w-[270px] text-richblack-25 bg-richblack-800 px-4 md:px-6 py-5 rounded-md h-96">
  <h2 className="text-white text-lg md:text-xl mb-2 flex items-center gap-x-2">
    <AiFillThunderbolt className="text-lg md:text-xl text-yellow-200" />
    Code Upload Tips
  </h2>
  <ul className="text-sm list-disc  space-y-2 list-outside pl-5">
    <li>Set the Course Price option or make it free.</li>
    <li>Standard size for the course thumbnail is 1024x576.</li>
    <li>Video section controls the course overview video.</li>
    <li>Set the Course Price option or make it free.</li>
    <li>Standard size for the course thumbnail is 1024x576.</li>
    <li>Video section controls the course overview video.</li>
  </ul>
</div>

    </div>
  );
}
