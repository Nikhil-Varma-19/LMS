import { createSlice } from "@reduxjs/toolkit"

const initialState={
	courseSectionData: [],
  courseEntireData: [],
  completedLectures: [],
  totalNoOfLectures: 0,

}

const viewCourseSlise=createSlice({
	name:"viewCourse",
	initialState:initialState,
	reducers:{
     setCourseSection:(state,action)=>{
        state.courseSectionData=action.payload
		 },
     setCourseEntireData:(state,action)=>{
        state.courseEntireData=action.payload
		 },
     setCourseSection:(state,action)=>{
        state.courseSectionData=action.payload
		 },
     setCompletedLectures:(state,action)=>{
        state.completedLectures=action.payload
		 },
     setTotalNoOfLectures:(state,action)=>{
        state.totalNoOfLectures=action.payload
		 },
     updateCompletedLectures:(state,action)=>{
        state.completedLectures = [...state.completedLectures, action.payload]
		 },
	}
})

export const {setCompletedLectures,setCourseEntireData,setCourseSection,setTotalNoOfLectures,updateCompletedLectures}=viewCourseSlise.actions

export default viewCourseSlise.reducer