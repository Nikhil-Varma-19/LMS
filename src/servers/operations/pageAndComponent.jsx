import { toast } from "react-hot-toast"
import { apiConnector } from "../apiconnector"
import { catalogData } from "../apis"


export const  getCatalogPageData =async(catagoryId)=>{
		const toastId=toast.loading("Loading.....")
		let result=[]
		try {
			const res=await apiConnector("POST",catalogData.CATALOGPAGEDATA_API,{categoryId:catagoryId})
			if(!res?.data?.success){
					 toast.error(res.data.message)
			}
			result= res.data.data
		} catch (error) {
			console.log("Could Not Fetch the Category Page",error.message)
			toast.error(error?.message)
		}
		toast.dismiss(toastId)
		return result
}
