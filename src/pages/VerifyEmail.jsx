import React, { useState } from "react";
import OtpInput from "react-otp-input";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Spinner from "../components/common/Spinner/Spinner";
import { signUp } from "../servers/operations/authAPI";

export default function VerifyEmail() {
  const [otp, setOtp] = useState("");
  const dispatch = useDispatch();
	const navigate = useNavigate();
  const { loading,signUpData } = useSelector((state) => state.auth);

	const handleVerifyEmail =(e)=>{
    e.preventDefault()
		const {firstName,
			lastName,
			email,
			password,
			confirmPassword,
			accountType}=signUpData
			dispatch(signUp(firstName,lastName,email,password,confirmPassword,otp,accountType,navigate))
		setOtp("")
	}

  return (
    <div className="flex justify-center items-center min-h-[90vh] px-4">
      {loading ? (
        <Spinner />
      ) : (
        <div className="w-full max-w-[500px] bg-richblack-800 p-6 rounded-md shadow-md">
          <h1 className="text-white text-2xl font-semibold mb-2 text-center">Verify Email</h1>
          <p className="text-richblack-50 text-sm text-center mb-6">
            A verification code has been sent to you. Enter the code below.
          </p>
          <form onSubmit={handleVerifyEmail} className="flex flex-col gap-4">
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={6}
              renderInput={(props) => (
                <input
                  {...props}
                  placeholder="-"
                  style={{
                    boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                  }}
                  className="w-[48px] lg:w-[60px] border-0 bg-richblack-800 rounded-[0.5rem] text-richblack-5 aspect-square text-center focus:border-0 focus:outline-2 focus:outline-yellow-50"
                />
              )}
              containerStyle={{
								justifyContent:"space-evenly",
								gap:"3px"
							}}
            />
            <button
              type="submit"
              className="w-full text-center text-[13px] font-bold rounded-md px-7 py-3 hover:scale-95 transition-all duration-200 bg-yellow-50 text-black mb-4 mt-6"
            >
              Verify Email
            </button>
          </form>
          <div className="text-center mt-2">
            <Link to="/login" className="text-blue-50 hover:underline text-sm">
              <p>Back to login</p>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
