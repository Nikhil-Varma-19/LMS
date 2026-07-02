import React, { useState } from "react";
import { useForm } from "react-hook-form";
import IconBtn from "../../../common/IconBtn";
import { GrAdd } from "react-icons/gr";
import { RiEdit2Fill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import NestView from "./NestView";
import { setCourse, setEditCourse, setStep } from "../../../../slices/courseSlice";
import toast from "react-hot-toast";
import { updateSection,createSection } from "../../../../servers/operations/courseDetailsAPI";

export default function CourseBuilder() {
  const [sectionID, setSectionID] = useState(null);
	const [loading,setLoading]=useState(false)

  const dispatch = useDispatch();

  const {
    register,
    setValue,
    getValues,
    formState: { errors },
    handleSubmit,
  } = useForm();

  const { course } = useSelector((state) => state.course);
  const { token } = useSelector((state) => state.auth);

  const cancelEdit = () => {
    setSectionID(false);
    setValue("sectionName", "");
  };

  const goBack = () => {
    dispatch(setStep(1));
    dispatch(setEditCourse(true));
  };
  const goNext = () => {
    if (course.courseContent.length == 0) {
      toast.error("Please add at least one section");
      return;
    }
    if (
      course.courseContent.some((section) => section.subSection.length == 0)
    ) {
      toast.error("Please add at least one lecture in each section");
      return;
    }

    dispatch(setStep(3));
  };

  const onSubmit = async(data) => {
    console.log("BJKNDOID==============================")
		setLoading(true)
		let result
		if(sectionID){
			result=await updateSection({
          sectionName:data.sectionName,
					sectionId:sectionID,
					courseId:course._id
			},token)
		}else{
			result=await createSection({
          sectionName:data.sectionName,
					courseId:course._id
			},token)
		}
console.log("result=================",result)
		if(result){
			dispatch(setCourse(result))
			setSectionID(null)
			setValue("sectionName","")
		}
		setLoading(false)
	};

	const handleChangeEditSection=(sectionId,sectionName)=>{
    console.log("handleChangeEditSection",sectionID,sectionName)
		if(sectionID == sectionId){
			cancelEdit()
			return;
		}
		setSectionID(sectionId)
		setValue("sectionName",sectionName)
	}

  return (
    <div className="mt-5">
      <h1 className="text-white text-2xl ">Course Builder</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col justify-center space-y-2">
          <label htmlFor="sectionName" className="text-richblack-25">
            Section Name <sup className="text-[#ec55557d] text-sm">*</sup>
          </label>
          <input
            type="text"
            name="sectionName"
            id="sectionName"
            className="w-full"
            {...register("sectionName", { required: true })}
            placeholder="Enter the Section Name"
          />
          {errors.sectionName && (
            <span className="text-[#e016167d]">Section Name is required**</span>
          )}
        </div>
        <div className="mt-5 flex flex-row gap-x-5">
          <IconBtn
            type="submit"
            customClasses={"text-white"}
            outline={true}
            text={sectionID ? "Edit Section" : "Create Section"}
          >
            {!sectionID ? (
              <GrAdd className="text-yellow-25" />
            ) : (
              <RiEdit2Fill className="text-yellow-25" />
            )}
          </IconBtn>
          {sectionID && (
            <button
              onClick={cancelEdit}
              className="text-richblack-600 hover:underline hover:text-richblack-200 transition-all ease-in duration-150 hover:underline-offset-4"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>
      {course?.courseContent?.length > 0 && <NestView  handleChangeEditSection={handleChangeEditSection}/>}

      <div className="flex flex-row gap-10 float-right">
        <button
          onClick={goBack}
          className="text-richblack-200 hover:underline hover:text-white transition-all ease-in duration-150 hover:underline-offset-4"
        >
          Back
        </button>
        <IconBtn text="Next" onClick={goNext}></IconBtn>
      </div>
    </div>
  );
}
