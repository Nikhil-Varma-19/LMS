import axios from "axios"

export const axiosInstance=axios.create({})

export const apiConnector=(method,Url,bodyData,header,params)=>{
	// console.log("apiLogger",method,Url,bodyData,header,params)
		return axiosInstance({
			method:method,
			url:Url,
			data:bodyData ?? null,
			headers:header ?? {},
			params:params ?? {}
		})
}