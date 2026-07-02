import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RxDropdownMenu } from "react-icons/rx";
import { MdEdit,MdAdd } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import { IoIosArrowDropdownCircle } from "react-icons/io";
import SubSectionModal from "../../../common/SubSectionModal";
import { deleteSection, deleteSubSection } from "../../../../servers/operations/courseDetailsAPI";
import { setCourse } from "../../../../slices/courseSlice";
import ComfirmModal from "./../../../common/ComfirmModal"

export default function NestView({ handleChangeEditSection }) {
  const [addSubSection, setAddSubSection] = useState(null);
  const [viewSubSection, setViewSubSection] = useState(null);
  const [editSubSection, setEditubSection] = useState(null);
  const [confirmModel, setConfirmModal] = useState(null);
  const { course } = useSelector((state) => state.course);
  const { token } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  const handleDeleteSection = async (sectionId) => {
    const result =await deleteSection({
      sectionId, courseId:course._id
    },token)
    if(result){
      dispatch(setCourse(result))
    }
    setConfirmModal(null)
  };

	const handleDeleteSubSection=async (subSectionId,sectionId)=>{
     const result=await deleteSubSection({subSectionId, sectionId},token)
      if(result){
        const updateCourseContent=course.courseContent.map((section)=> section._id == sectionId ? result : section)
        const updateCourse={
          ...course,
          courseContent:updateCourseContent
        }
      dispatch(setCourse(updateCourse))
    }
    setConfirmModal(null)

	}

  return (
    <div>
      <div className="rounded-lg bg-richblack-700 p-6 px-8 m-4">
        {course?.courseContent.map((section) => (
          <details key={section._id} open>
            <summary className="flex items-center justify-between gap-x-3 border-b-2">
              <div className="flex items-center gap-x-3 ">
                <RxDropdownMenu className="text-lg" />
                <p className="text-xl text-richblack-100">
                  {section.sectionName}
                </p>
              </div>
              <div className="flex gap-5 items-center">
                <button
                  onClick={() =>
                    handleChangeEditSection(section._id, section.sectionName)
                  }
                >
                  <MdEdit className="text-lg" />
                </button>
                <button
                  onClick={() => {
                    setConfirmModal({
                      text1: "Delete this Section",
                      text2:
                        "All the lectures will be deleted from this Section",
                      btn1Text: "Delete",
                      btn2Text: "Cancel",
                      btn1Handler: () => handleDeleteSection(section._id),
                      btn2Handler: () => setConfirmModal(null),
                    });
                  }}
                >
                  <RiDeleteBin6Line className="text-lg" />
                </button>
                <IoIosArrowDropdownCircle className="text-lg" />
              </div>
            </summary>
            <div className="text-white">
              {section?.subSection?.map((data) => {
                return(
                  <div key={data?._id} onClick={() => setViewSubSection(data)} className="flex items-center justify-between mt-1">
                  <div className="flex items-center gap-x-3 ">
                    <RxDropdownMenu className="text-lg" />
                    <p className="text-xl text-richblack-100">{data.title}</p>
                  </div>
									<div className="flex gap-x-10">
										<button onClick={()=> setEditubSection({...data,sectionId:section._id})}><MdEdit/></button>
										<button
										onClick={()=>{
											setConfirmModal({
                      text1: "Delete this Sub Section",
                      text2:"Selected sections will be deleted from this Section",
                      btn1Text: "Delete",
                      btn2Text: "Cancel",
                      btn1Handler: () => handleDeleteSubSection(data._id,section._id),
                      btn2Handler: () => setConfirmModal(null),
                    });
										}}
										><RiDeleteBin6Line/></button>
									</div>
                </div>
                )
              })}
							<div>
								<button
								onClick={()=>setAddSubSection(section._id)} 
								className="text-yellow-5 flex gap-x-2 items-center mt-1"><MdAdd className="text-lg"/> <span>Add lecture</span></button>
							</div>
            </div>
          </details>
        ))}
      </div>
			{
				addSubSection ?
				  (<SubSectionModal  modalData={addSubSection} setModalData={setAddSubSection} add={true}/>) : viewSubSection ?  
					(<SubSectionModal modalData={viewSubSection} setModalData={setViewSubSection} view={true}/>) : editSubSection ? 
					 (<SubSectionModal modalData={editSubSection} setModalData={setEditubSection} edit={true}/>) : (<div></div>)
			}
			{
				confirmModel ? (<ComfirmModal modalData={confirmModel}/>) : (<div></div>)
			}
    </div>
  );
}
