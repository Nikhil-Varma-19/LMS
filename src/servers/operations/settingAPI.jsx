import { toast } from "react-hot-toast"
import { apiConnector } from "../apiconnector";
import { settingsEndpoints } from "../apis";
import { setUser } from "../../slices/profileSlice";



export function updateProfileImage(token,formData){
	return async (dispatch)=>{
		const toastId = toast.loading("Loading...")
		try {
			const respone=await apiConnector("PUT",settingsEndpoints.UPDATE_DISPLAY_PICTURE_API,formData,{
				"Content-Type":"multipart/form-data",
				Authorization:`Bearer ${token}`	
			})
			if(!respone.data.success){
				toast.error(respone.data?.message ?? "" )
			}
			dispatch(setUser(respone.data.data))
			toast.success(respone.data.message ?? "Profile image is updated")
		} catch (error) {
			console.log("UPDATE_DISPLAY_PICTURE_API API ERROR............", error)
      toast.error("Could Not Update Display Picture")
		}
		toast.dismiss(toastId)
	}
}