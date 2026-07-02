import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { ACCOUNT_TYPE } from "../../../utilis/constants";
import Tab from "./Tab";
import { useDispatch } from "react-redux";
import { setSingUpDate } from "../../../slices/authSlice";
import { sendOtp } from "../../../servers/operations/authAPI";



export const SignUpForm = () => {
  const navigate = useNavigate();
  const dispatch=useDispatch()
  const [showPassword0, setShowPassword0] = useState(false);
  const [showPassword1, setShowPassword1] = useState(false);
  const [accountType,setAccountType]=useState(ACCOUNT_TYPE.STUDENT)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const passwordVisible0 = () => {
    setShowPassword0((prev) => !prev);
  };
  const passwordVisible1 = () => {
    setShowPassword1((prev) => !prev);
  };
  const changeFormHandler = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const submitForm = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("Password should be same");
      return;
    }
    const signUpData={
      ...formData,
      accountType
    }
    console.log("signUpData",signUpData)
    dispatch(setSingUpDate(signUpData))
    dispatch(sendOtp(formData.email,navigate))
 
    // Reset
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          password: "",
          confirmPassword: "",
        })
        setAccountType(ACCOUNT_TYPE.STUDENT)
  };

  const tabData = [
    {
      id: 1,
      tabName: "Student",
      type: ACCOUNT_TYPE.STUDENT,
    },
    {
      id: 2,
      tabName: "Instructor",
      type: ACCOUNT_TYPE.INSTRUCTOR,
    },
  ]
  
  return (
    <div>
  
    <Tab tabData={tabData} field={accountType} setField={setAccountType}/>
      <form onSubmit={submitForm} className="flex flex-col mt-4 gap-y-4 w-full">
        <div className="flex gap-6">
          <label>
            <p className="text-[0.875rem] text-[#F1F2FF] mb-1 leading-[1.375rem]">
              First Name <sup className="text-[#ec55557d] text-sm">*</sup>
            </p>
            <input
              className="bg-[#161D29] w-full rounded-[0.5rem] p-[12px] text-[#F1F2FF]"
              type="text"
              name="firstName"
              id="firstName"
              required
              placeholder="Enter your first name"
              value={formData.firstName}
              style={{
                boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
              }}
              onChange={changeFormHandler}
            />
          </label>
          <label>
            <p className="text-[0.875rem] text-[#F1F2FF] mb-1 leading-[1.375rem]">
              Last Name <sup className="text-[#ec55557d] text-sm">*</sup>
            </p>
            <input
              className="bg-[#161D29] w-full rounded-[0.5rem] p-[12px] text-[#F1F2FF]"
              type="text"
              name="lastName"
              id="lastName"
              required
              placeholder="Enter your last name"
              value={formData.lastName}
              style={{
                boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
              }}
              onChange={changeFormHandler}
            />
          </label>
        </div >
        <label>
          <p className="text-[0.875rem] text-[#F1F2FF] mb-1 leading-[1.375rem]">
            Email Address <sup className="text-[#ec55557d] text-sm">*</sup>
          </p>
          <input
            className="bg-[#161D29] w-full rounded-[0.5rem] p-[12px] text-[#F1F2FF]"
            type="email"
            name="email"
            id="email"
            value={formData.email}
            required
            placeholder="Enter your email Id"
            style={{
              boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
            }}
            onChange={changeFormHandler}
          />
        </label>
        <div className="flex flex-col gap-3">
          <label>
            <p className="text-[0.875rem] text-[#F1F2FF] mb-1 leading-[1.375rem]">
              Password <sup className="text-[#ec55557d] text-sm">*</sup>
            </p>
        <div className="relative">
        <input
              className="bg-[#161D29] w-full rounded-[0.5rem] p-[12px] text-[#F1F2FF]"
              type={showPassword0 ? "text" : "password"}
              name="password"
              id="password"
              value={formData.password}
              required
              autoComplete="new-password"
              placeholder="Enter your password"
              style={{
                boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
              }}
              onChange={changeFormHandler}
            />
            <span onClick={passwordVisible0} className="absolute right-3 top-6 transform -translate-y-1/2 cursor-pointer ">
              {!showPassword0 ? <AiOutlineEye fontSize={24} fill="#AFB2BF" /> : <AiOutlineEyeInvisible  fontSize={24} fill="#AFB2BF"/>}
            </span>
        </div>
          </label>
          <label>
            <p className="text-[0.875rem] text-[#F1F2FF] mb-1 leading-[1.375rem]">
              Confirm Password <sup className="text-[#ec55557d] text-sm">*</sup>
            </p>
            <div className="relative">
            <input
              className="bg-[#161D29] w-full rounded-[0.5rem] p-[12px] text-[#F1F2FF]"
              type={showPassword1 ? "text" : "password"}
              name="confirmPassword"
              id="confirmPassword"
              autoComplete="new-password"
              value={formData.confirmPassword}
              required
              placeholder="Enter your password again"
              style={{
                boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
              }}
              onChange={changeFormHandler}
            />
            <span onClick={passwordVisible1} className="absolute right-3  top-6 transform -translate-y-1/2 cursor-pointer ">
              {!showPassword1 ? <AiOutlineEye fontSize={24} fill="#AFB2BF" /> : <AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF"/>}
            </span>
            </div>
          </label>
        </div>
        <button className="cursor-pointer border rounded-md py-2 bg-yellow-300 text-black items-center text-xl border-white mt-2" >Create Account</button>
      </form>
    </div>
  );
};
