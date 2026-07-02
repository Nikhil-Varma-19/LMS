import { toast } from "react-hot-toast"
import { apiConnector } from "../apiconnector"
import { setLoading,setUser } from "../../slices/profileSlice"
import { profileEndpoints } from "../apis"


export async function getUserEnrolledCourses(token) {
	const toastId=toast.loading("Loading.....")
	let result=[]
	try {
		const respone=await apiConnector("GET",profileEndpoints.GET_USER_ENROLLED_COURSES_API,null,{
			Authorization: `Bearer ${token}`,
		})
		if(!respone.data.success){
			toast.error( respone.data.message ?? "No find the user course")
       return
		}
	   result=respone.data.data
	} catch (error) {
		console.log("GET_USER_ENROLLED_COURSES_API API ERROR............", error)
		 toast.error("Could Not Get Enrolled Courses")
	}
	toast.dismiss(toastId)
}