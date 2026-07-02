import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
  addCourseDetails,
  editCourseDetails,
  fetchCourseCategories,
} from "../../../../servers/operations/courseDetailsAPI";
import { BiRupee } from "react-icons/bi";
import Tags from "./Tags";
import IconBtn from "../../../common/IconBtn";
import Upload from "./Upload";
import { setCourse, setStep } from "../../../../slices/courseSlice";
import toast from "react-hot-toast";
import { COURSE_STATUS } from "../../../../utilis/constants";
export default function CourseInformation() {
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors },
    watch,
  } = useForm();

  const xyz = watch("courseCategory")
  console.log("=================================",xyz)

  const dispatch = useDispatch();
  const { editCourse, course } = useSelector((state) => state.course);
  const { token } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [courseCategories, setCourseCategories] = useState([]);
  useEffect(() => {
    const getCourseCategories = async () => {
      setLoading(true);
      const categories = await fetchCourseCategories();
      if (categories.length > 0) {
        setCourseCategories(categories);
        console.log("CourseIn",course)
        console.log("editCourseeditCourse",categories)
      }
      setLoading(false);
    };
   
    if (editCourse) {
      console.log("Tagsss",course.tag,course.category.name,course.instructions,course.price)
      setValue("courseTitle", `${course.courseName}`);
      setValue("courseShortDesc", course.courseDescription);
      setValue("coursePrice", course.price);
      setValue("courseTags", course.tag);
      setValue("courseBenefits", course.whatYouWillLearn);
      setValue("courseCategory",course.category?._id );
      setValue("courseRequirements", course.instructions);
      setValue("courseImage", course.thumbnail);
    }
     getCourseCategories();
  }, []);
  const isFormUpdate = () => {
    const currentValue = getValues();
    if (
      currentValue.courseTitle !== course.courseName ||
      currentValue.courseShortDesc !== course.courseDescription ||
      currentValue.coursePrice !== course.price ||
      currentValue.courseTags.toString() !== course.tag.toString() ||
      currentValue.courseBenefits !== course.whatYouWillLearn ||
      currentValue.courseCategory._id !== course.category._id ||
      currentValue.courseRequirements.toString() !== course.instructions.toString() ||
      currentValue.courseImage !== course.thumbnail
    )
      return true;

    return false;
  };

  const onSubmit = async (data) => {
    const currentValues = getValues();
    const formData = new FormData();
    if (editCourse) {
      if (isFormUpdate()) {
        formData.append("courseId", course._id);
        if (currentValues.courseTitle !== course.courseName) {
          formData.append("courseName", data.courseTitle);
        }
        if (currentValues.courseShortDesc !== course.courseDescription) {
          formData.append("courseDescription", data.courseShortDesc);
        }
        if (currentValues.coursePrice !== course.price) {
          formData.append("price", data.coursePrice);
        }
        if (currentValues.courseTags.toString() !== course.tag.toString()) {
          formData.append("tag", JSON.stringify(data.courseTags));
        }
        if (currentValues.courseBenefits !== course.whatYouWillLearn) {
          formData.append("whatYouWillLearn", data.courseBenefits);
        }
        if (currentValues.courseCategory._id !== course.category._id) {
          formData.append("category", data.courseCategory);
        }
        if (
          currentValues.courseRequirements.toString() !==
          course.instructions.toString()
        ) {
          formData.append(
            "instructions",
            JSON.stringify(data.courseRequirements)
          );
        }
        if (currentValues.courseImage !== course.thumbnail) {
          formData.append("thumbnailImage", data.courseImage);
        }
        setLoading(true);
        const result = await editCourseDetails(formData, token);
        setLoading(false);
        if (result) {
          setStep(2);
          dispatch(setCourse(result));
        }
      } else {
        toast.error("No changes to the form");
      }
    }
    console.log("data",data)
    formData.append("courseName", data.courseTitle);
    formData.append("courseDescription", data.courseShortDesc);
    formData.append("price", data.coursePrice);
    formData.append("tag", JSON.stringify(data.courseTags));
    formData.append("whatYouWillLearn", data.courseBenefits);
    formData.append("category", data.courseCategory);
    formData.append("instructions", JSON.stringify(data.courseRequirements));
    formData.append("thumbnailImage", data.courseImage);
    formData.append("status", COURSE_STATUS.DRAFT);
    setLoading(true);
    const result = await addCourseDetails(formData, token);
    if (result) {
      dispatch(setStep(2));
      dispatch(setCourse(result));
    }
    setLoading(false);
  };

  return (
    <div className="mt-4">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="courseTitle" className="text-richblue-5">
            Course Title <sup className="text-[#ec55557d] text-sm">*</sup>
          </label>
          <input
            type="text"
            id="courseTitle"
            placeholder="Enter the Course title"
            {...register("courseTitle", { required: true })}
            className="w-full pl-3 rounded-md py-1 text-richblack-800"
          />
          {errors.courseTitle && (
            <span className="text-[#e016167d]">Course Title is Required**</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="courseShortDesc" className="text-richblue-5">
            Course Description <sup className="text-[#ec55557d] text-sm">*</sup>
          </label>
          <textarea
            name="courseShortDesc"
            id="courseShortDesc"
            className="min-h-[100px] w-full pl-1 py-1 rounded-md"
            placeholder="Enter Description"
            defaultValue=""
            {...register("courseShortDesc", { required: true })}
          />

          {errors.courseShortDesc && (
            <span className="text-[#e016167d]">
              Course Description is Required**
            </span>
          )}
        </div>
        {/* <div className="relative flex flex-col gap-2">
          <label htmlFor="coursePrice" className="text-richblue-5">
            Course Price <sup className="text-[#ec55557d] text-sm">*</sup>
          </label>
          <div>
            <input
              type="number"
              name="coursePrice"
              id="coursePrice"
              placeholder="       Enter the price of the course"
              {...register("coursePrice", {
                required: true,
                valueAsNumber: true,
              })}
              className="w-full"
            />
            <BiRupee className="absolute top-[2.1rem] left-2 text-lg" />
          </div>
          {errors.coursePrice && (
            <span className="text-[#e016167d]">Course Price is Required**</span>
          )}
        </div> */}
        <div className="relative flex flex-col gap-2">
          <label htmlFor="coursePrice" className="text-richblue-5">
            Course Price <sup className="text-[#ec55557d] text-sm">*</sup>
          </label>
          <div className="relative">
            <input
              type="number"
              name="coursePrice"
              id="coursePrice"
              placeholder="Enter the price of the course"
              {...register("coursePrice", {
                required: "Course Price is required",
                valueAsNumber: true,
                min: { value: 0, message: "Price must be zero or more." },
                validate: (value) =>
                  value >= 0 || "Course Price must be  0 for greater then 0",
              })}
              className="w-full pl-8 py-2 border rounded"
              aria-invalid={errors.coursePrice ? "true" : "false"}
              aria-describedby={
                errors.coursePrice ? "coursePrice-error" : undefined
              }
            />
            <BiRupee className="absolute top-1/2 left-2 -translate-y-1/2 text-lg text-gray-500 pointer-events-none" />
          </div>
          {errors.coursePrice && (
            <span
              id="coursePrice-error"
              className="text-[#e016167d] text-xs"
              role="alert"
            >
              {errors.coursePrice.message || "Course Price is Required**"}
            </span>
          )}
        </div>

        <div className=" flex flex-col gap-2">
          <div className="flex flex-row gap-x-5">
            <label htmlFor="courseCategory" className="text-richblue-5">
              Course Category<sup className="text-[#ec55557d] text-sm">*</sup>
            </label>
            <select
              // name="courseCategory"
              id="courseCategory"
              defaultValue=""
              className="bg-richblack-25 text-richblack-900"
              {...register("courseCategory")}
              required
            >
              <option value="" disabled>
                Choose a Category
              </option>
              {!loading &&
                courseCategories.map((item) => (
                  <option key={item?._id}  value={item?._id} >
                    {item?.name}
                  </option>
                ))}
            </select>
          </div>
          {errors.courseCategory && (
            <span className="text-[#e016167d]">
              Course Category is required**
            </span>
          )}
        </div>
        <Tags
          label="Tags"
          name="courseTags"
          placeholder="Enter the tags"
          register={register}
          errors={errors}
          getValues={getValues}
          setValue={setValue}
          tagC={true}
          required={true}
        />
        <Upload
          name="courseImage"
          label="Course Thumbnail"
          register={register}
          errors={errors}
          setValue={setValue}
          editData={editCourse ? course?.thumbnail : null}
        />

        <div className="flex flex-col gap-2">
          <label htmlFor="courseBenefits" className="text-richblue-5">
            Benefits of the course{" "}
            <sup className="text-[#ec55557d] text-sm">*</sup>
          </label>
          <textarea
            name="courseBenefits"
            id="courseBenefits"
            className="min-h-[100px] w-full pl-3 rounded-md pt-1"
            placeholder="Enter Benefits of the course"
            defaultValue=""
            {...register("courseBenefits", { required: true })}
          />
          {errors.courseBenefits && (
            <span className="text-[#e016167d]">
              Benefits of the course is required**
            </span>
          )}
        </div>

        <Tags
          name="courseRequirements"
          label="Requirements/Instructions"
          register={register}
          errors={errors}
          setValue={setValue}
          getValues={getValues}
          tagC={false}
          placeholder="Enter the Instructions"
          required={true}
        />

        <div className="flex flex-row gap-x-3 justify-end">
          {editCourse && (
            <button
              onClick={() => dispatch(setStep(2))}
              disabled={loading}
              className="text-black bg-richblack-200 p-1 rounded-md hover:text-richblack-50 text-base font-medium hover:bg-richblack-800  hover:border-richblack-25 hover:border transition-all duration-150 ease-in hover:text-base"
            >
              Continue Without Saving
            </button>
          )}
          <IconBtn text={editCourse ? "Save Change" : "Next"} />
        </div>
      </form>
    </div>
  );
}
