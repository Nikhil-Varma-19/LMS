import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdModeEdit } from "react-icons/md";
import { FaCircleCheck } from "react-icons/fa6";
import { ImCross } from "react-icons/im";
import { Table, Tbody, Th, Thead, Tr, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import { COURSE_STATUS } from "../../../utilis/constants";
import { formattedDate } from "../../../utilis/dateFormatter";
import ConfirmModal from "../../common/ComfirmModal";
import {
  fetchInstructorCourses,
  deleteCourse,
} from "../../../servers/operations/courseDetailsAPI";
import { useNavigate } from "react-router-dom";

const lengthofDescription = 30;

export default function CourseTable({ courses, setCourses }) {
  const navigate=useNavigate()
  const { token } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [confrimModal, setConfrimModal] = useState(null);

  const handleDeleteCourse = async (courseId) => {
    setLoading(true);
    await deleteCourse({ courseId }, token);
    const allCourses = await fetchInstructorCourses(token);
    if (allCourses) setCourses(allCourses);
    setLoading(false);
    setConfrimModal(null);
  };

  return (
    <div className="mt-7 overflow-x-auto">
      <Table className="text-white w-full">
        <Thead className="uppercase bg-richblack-800 text-left">
          <Tr>
            <Th className="px-4 py-2">Courses</Th>
            <Th className="px-4 py-2">Duration</Th>
            <Th className="px-4 py-2">Price</Th>
            <Th className="px-4 py-2">Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          {courses.map((course) => (
            <Tr key={course._id} className="border-b border-richblack-800">
              <Td className="px-4 py-3">
                <div className="flex gap-x-5 items-start">
                  <img
                    src={course?.thumbnail}
                    alt={course.courseName}
                    className="object-cover rounded-lg h-[150px] w-[220px]"
                  />
                  <div className="flex flex-col gap-1">
                    <h1 className="text-lg font-semibold">
                      {course.courseName}
                    </h1>
                    <p className="text-sm text-richblack-300">
                      {course.courseDescription.split(" ").length >
                      lengthofDescription
                        ? `${course.courseDescription
                            .split(" ")
                            .slice(0, lengthofDescription)
                            .join(" ")}...`
                        : course.courseDescription}
                    </p>
                    <p className="text-xs text-richblack-400">
                      Created: {formattedDate(course.createdAt)}
                    </p>
                    <p
                      className={`flex gap-x-2 items-center rounded-lg w-fit px-2 py-1 text-xs font-semibold ${
                        course.status === COURSE_STATUS.DRAFT
                          ? "text-pink-100"
                          : "text-yellow-100"
                      } bg-richblack-500`}
                    >
                      {course.status === COURSE_STATUS.DRAFT ? (
                        <ImCross  className="text-xs"/>
                      ) : (
                        <FaCircleCheck className="text-xs" />
                      )}
                      {course.status}
                    </p>
                  </div>
                </div>
              </Td>
              <Td className="px-4 py-3">2h 35min</Td>
              <Td className="px-4 py-3 whitespace-nowrap">₹ {course?.price}</Td>
              <Td className="px-4 py-3">
                <div className="flex items-center gap-x-3 text-lg">
                  <button disabled={loading} 
                  onClick={()=> navigate(`/dashboard/my-courses/${course._id}`)}
                  >
                    <MdModeEdit className="cursor-pointer hover:text-yellow-200" />
                  </button>
                  <button
                    disabled={loading}
                    onClick={() =>
                      setConfrimModal({
                        text1: "Do you want to delete this course?",
                        text2:
                          "All the data related to this course will be deleted",
                        btn1Text: "Yes",
                        btn2Text: "No",
                        btn1Handler: () => handleDeleteCourse(course._id),
                        btn2Handler: () => setConfrimModal(null),
                      })
                    }
                  >
                    <RiDeleteBin6Line className="cursor-pointer hover:text-pink-200" />
                  </button>
                </div>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>

      {confrimModal && <ConfirmModal modalData={confrimModal} />}
    </div>
  );
}
