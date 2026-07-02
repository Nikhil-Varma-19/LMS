import React, { useState,useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import toast from "react-hot-toast";
import { createSubSection, updateSubSection } from '../../servers/operations/courseDetailsAPI';
import { setCourse } from '../../slices/courseSlice';
import { RxCross2 } from "react-icons/rx";
import Upload from "../core/AddCourse/Form/Upload";
import IconBtn from './IconBtn';


export default function SubSectionModal({
	modalData,
	setModalData,
	add=false,
	view = false,
	edit = false
}) {

	const {register,handleSubmit,getValues,setValue,formState:{errors}}=useForm()

	const dispatch=useDispatch()
	const [loading,setLoading]=useState(false)
	const { course } = useSelector((state) => state.course);
  const { token } = useSelector((state) => state.auth);

	useEffect(()=>{
		if( view || edit ){
			setValue("lectureTitle",modalData.title)
			setValue("lectureDesc",modalData.description)
			setValue("lectureVideo",modalData.videoUrl)
		}
	},[])

	const isFormUpdate=()=>{
		const currentValues=getValues()
		if(currentValues.lectureTitle !== modalData.title || currentValues.lectureDesc !== modalData.description || currentValues.lectureVideo !== modalData.videoUrl){
				return true
		}else{
			return false
		}
	}

	const handleEditSubSection=async()=>{

		const formData=new FormData()
		const currentValues=getValues()

		formData.append("sectionId",modalData.sectionId)
		formData.append("subSectionId",modalData._id)

		if(currentValues.lectureTitle !== modalData.title){
			formData.append("title",currentValues.lectureTitle)
		}
		if(currentValues.lectureDesc !== modalData.description){
			formData.append("description",currentValues.lectureDesc)
		}
		if(currentValues.lectureVideo !== modalData.title){
			formData.append("video",currentValues.lectureVideo)
		}

		setLoading(true)
		const result=await updateSubSection(formData,token)
		if(result){
			const updateCourseContent=course.courseContent.map((section)=> section._id == modalData.sectionId ? result : section)
        const updateCourse={
          ...course,
          courseContent:updateCourseContent
        }
			dispatch(setCourse(updateCourse))

		}
		setModalData(null)
		setLoading(false)
	}

	const onSubmit=async(data)=>{
		if(view){
			return ;
		}
		if(edit){
			if(!isFormUpdate){
				toast.error("No change made to the form")
			}else{
				handleEditSubSection()
			}
			return;  
		}
		const formData=new FormData()
		formData.append("sectionId",modalData)
		formData.append("title",data.lectureTitle)
		formData.append("description",data.lectureDesc)
		formData.append("video",data.lectureVideo)
		setLoading(true)
console.log("Foemdataaa",formData)
		const result=await createSubSection(formData,token)
		if(result){
			console.log("Resultttt",result)
			const updateCourseContent=course.courseContent.map((section)=> section._id == modalData ? result : section)
        const updateCourse={
          ...course,
          courseContent:updateCourseContent
        }
				console.log("updateCourseeeeeeeeeeeeeeee",updateCourse)
			dispatch(setCourse(updateCourse))
		}
		setModalData(null)
		setLoading(false)
	}

	return (
		<div>
			<div>
				<div>
					<p>{view && "Viewing"} {edit && "Editing"} {add && "Adding"} Lecture</p>
					<button onClick={()=>(!loading ? setModalData(null) : {})}>
            <RxCross2 />
					</button>
				</div>
				<form onSubmit={handleSubmit(onSubmit)}>
						<Upload
						name="lectureVideo"
						label="Lecture Video"
						register={register}
						setValue={setValue}
						errors={errors}
						video={true}
						viewData={view ? modalData.videoUrl:null }
						editData={edit ? modalData.videoUrl:null }
						/>
						 <div>
                    <label>Lecture Title</label>
                    <input 
                        id='lectureTitle'
                        placeholder='Enter Lecture Title'
                        {...register("lectureTitle", {required:true})}
                        className='w-full'
                    />
                    {errors.lectureTitle && (<span>
                        Lecture Title is required
                    </span>)}
                </div>
                <div>
                    <label>Lecture Description</label>
                    <textarea 
                        id='lectureDesc'
                        placeholder='Enter Lecture Description'
                        {...register("lectureDesc", {required:true})}
                        className='w-full min-h-[130px]'
                    />
                    {
                        errors.lectureDesc && (<span>
                            Lecture Description is required
                        </span>)
                    }
                </div>
								{
                    !view && (
                        <div>
                            <IconBtn 
                                text={loading ? "Loading...": edit ? "Save Changes" : "Save"}
                            />
                        </div>
                    )
                }
				</form>
			</div>
		</div>
	)
}
