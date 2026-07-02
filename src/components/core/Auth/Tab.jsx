import React from 'react'

export default function Tab({tabData,field, setField}) {
	return (
		// <div>
		// 	 <div className="flex my-5 bg-[#161D29] text-white gap-x-3 p-1 rounded-full max-w-max items-center">
    //     <button className={`${accountType == "student" ? " bg-[#000814] text-[#F1F2FF] ": "bg-transparent text-[#999DAA]"} py-2 px-5  transition-all duration-200 cursor-pointer  rounded-full ` } onClick={()=> setAccountType("student")}>Student</button>
    //     <button className={`${accountType == "instructor" ? " bg-[#000814] text-[#F1F2FF] ": "bg-transparent text-[#999DAA]"} py-2 px-5 transition-all duration-200 cursor-pointer rounded-full` } onClick={()=> setAccountType("instructor")}>Instructor</button>
    //   </div>
		// </div>
		<div
        style={{
          boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
        }}
        className="flex bg-[#161D29] p-1 gap-x-1 my-6 rounded-full max-w-max"
      >
        {tabData.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setField(tab.type)}
            className={`${
              field === tab.type
                ? "bg-[#000814] text-[#F1F2FF]"
                : "bg-transparent text-[#999DAA]"
            } py-2 px-5 rounded-full transition-all duration-200`}
          >
            {tab?.tabName}
          </button>
        ))}
      </div>
	)
}
