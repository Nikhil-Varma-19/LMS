import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const initialState={
	token:Cookies.get("token") ?? null,
	loading:false,
	signUpData:null

}


const authSlice=createSlice({
	name:"auth",
	initialState:initialState,
	reducers:{
		setToken(state,value){
		     state.token=value.payload
		},
		setLoading(state,value){
		     state.loading=value.payload
		},
		setSingUpDate(state,value){
		     state.signUpData=value.payload
		},
	}
})



export const {setToken,setLoading,setSingUpDate}=authSlice.actions

export default authSlice.reducer