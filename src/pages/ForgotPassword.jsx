import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Spinner from "../components/common/Spinner/Spinner";
import { Link } from "react-router-dom";
import { getForgotPasswordToken } from "../servers/operations/authAPI";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [emailSend, setEmailSend] = useState(false);
  const { loading } = useSelector((state) => state.auth);
	const dispatch=useDispatch()

	const handeForgotPasswordSubmit =(e)=>{
   e.preventDefault()
	 dispatch(getForgotPasswordToken(email,setEmailSend))
	 setEmailSend(true)

	}

  return (
    // <div className="w-11/12 justify-center items-center flex mx-auto min-h-screen">
    //   {loading ? (
    //     <Spinner />
    //   ) : (
    //     <div>
    //       <h2 className="text-white">
    //         {emailSend ? "Check Your Email" : "Reset your password"}
    //       </h2>

    //       <p className="text-richblack-50">
    //         {emailSend
    //           ? `Please check your mail : ${email} `
    //           : "Have no fear. We'll email you instructions to reset your password. If you dont have access to your email we can try account recovery"}
    //       </p>

    //       <form>
    //         {!emailSend && (
    //           <label>
    //             <p className="text-richblack-25">
    //               Email Address <sup className="text-red-500">*</sup>
    //             </p>
    //             <input
    //               type="email"
    //               className="bg-[#161D29] w-full rounded-[0.5rem] p-[12px] text-[#F1F2FF] pr-[36px]"
    //               required
    //               name="email"
    //               value={email}
    //               onChange={(e) => setEmail(e.target.value)}
    //               style={{
    //                 boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
    //               }}
    //               placeholder="Enter Your Email"
    //             />
    //           </label>
    //         )}
    //         <button type="submit" className="text-center text-[13px] font-bold rounded-md px-7 py-4 hover:scale-95 transition-all duration-200 bg-yellow-50 text-black">
    //           {emailSend ? "Resend Email" : "Submit"}
    //         </button>
    //       </form>

    //       <div>
    //         <Link to="/login">
    //           <p>Back to login</p>
    //         </Link>
    //       </div>
    //     </div>
    //   )}
    // </div>
		<div className="w-11/12 h-[80vh] flex items-center justify-center mx-auto ">
  {loading ? (
    <Spinner />
  ) : (
    <div className="max-w-md w-full p-6 bg-[#1C1F26] rounded-md">
      <h2 className="text-white text-2xl font-semibold mb-4">
        {emailSend ? "Check Your Email" : "Reset your password"}
      </h2>

      <p className="text-richblack-50 mb-6">
        {emailSend
          ? `Please check your mail: ${email}`
          : "Have no fear. We'll email you instructions to reset your password. If you don’t have access to your email, we can try account recovery."}
      </p>

      <form onSubmit={handeForgotPasswordSubmit}>
        {!emailSend && (
          <label className="block mb-4">
            <p className="text-richblack-25 mb-1">
              Email Address <sup className="text-[#ec55557d] text-sm">*</sup>
            </p>
            <input
              type="email"
              className="bg-[#161D29] w-full rounded-[0.5rem] p-[12px] text-[#F1F2FF] pr-[36px]"
              required
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
              }}
              placeholder="Enter Your Email"
            />
          </label>
        )}
        <button
          type="submit"
          className="w-full text-center text-[13px] font-bold rounded-md px-7 py-3 hover:scale-95 transition-all duration-200 bg-yellow-50 text-black mb-4"
        >
          {emailSend ? "Resend Email" : "Submit"}
        </button>
      </form>

      <div className="text-center">
        <Link to="/login" className="text-blue-50 hover:underline">
          <p>Back to login</p>
        </Link>
      </div>
    </div>
  )}
</div>

  );
}
