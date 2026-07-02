import React, { useState, useEffect } from "react";
// import { toast } from "react-hot-toast";
import { getUserEnrolledCourses } from "../../../servers/operations/profileAPI";
import { useSelector } from "react-redux";

export default function EnrolledCourse() {
  const [getEnrolledCourse, setGetEnrolledCourse] = useState(null);
  const { token } = useSelector((state) => state.auth);

  const getEnrolledCourseAPI = async () => {
    try {
      const response = await getUserEnrolledCourses(token);
      setGetEnrolledCourse(response);
    } catch (error) {
      console.log("Unable to get the enrolled course.");
      setGetEnrolledCourse(null);
    }
  };

  useEffect(() => {
    getEnrolledCourseAPI();
  }, []);

  return (
    <div>
      <h1 className="text-white text-3xl text-center">Enrolled Courses</h1>

      <div className="mt-2">
        <table className="w-full text-left rounded-lg">
          <thead>
            <tr className="bg-richblack-400 ">
              <th className="text-richblack-50 py-2 px-4">Course Name</th>
              <th className="text-richblack-50 py-2 px-4">Durations</th>
              <th className="text-richblack-50 py-2 px-4">Progress</th>
            </tr>
          </thead>
          <tbody className="text-richblack-100">
            <tr>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
