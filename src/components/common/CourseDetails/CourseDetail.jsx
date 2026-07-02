import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { fetchCourseDetails } from "../../../servers/operations/courseDetailsAPI";
import NotFound from "./NotFound";
import toast from "react-hot-toast";
import { buyCourse } from "../../../servers/operations/studentFeatureAPI";

export default function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.profile);
  const { token } = useSelector((state) => state.auth);
  const [courseData, setCourseData] = useState(null);

  useEffect(() => {
    const fetchCourseData = async () => {
      const data = await fetchCourseDetails(courseId);
			console.log("Data",data)
      if (data) setCourseData(data);
    };
    fetchCourseData();
  }, [courseId]);


	const handleCourseBuy=()=>{
     if(!token || !user){
			toast.success("Please Login First to Buy the Course")
			 navigate("/login")
       return;
		 }
     buyCourse(token,dispatch,navigate,[courseId],user)
	}

  return <div>
{
	!courseData ?  (<NotFound/>) : (
		<div className="text-white">
			<h1 className="text-2xl "> Name :{courseData.courseDetails.courseName}</h1>
			<h3>Price :{courseData.courseDetails.price}</h3>
			<button onClick={handleCourseBuy}>Buy</button>
		</div>
	)
}
	</div>;
}
