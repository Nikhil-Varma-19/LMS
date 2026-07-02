import React, { useState } from "react";
import { Link ,useNavigate} from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { login } from "../../../servers/operations/authAPI";

export const LoginForm = () => {

	const navigate = useNavigate();
  const dispatch=useDispatch()

  const [showPassword, setShowPassword] = useState(false);

  const [fromValue, setFromValue] = useState({
    email: "",
    password: "",
  });
  const changeFormHandler = (e) => {
    setFromValue((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const passwordVisible = () => {
    setShowPassword((prev) => !prev);
  };
	const submitFormHandler=(e)=>{
		e.preventDefault()
    dispatch(login(fromValue.email,fromValue.password,navigate))
	}

  return (
    <form onSubmit={submitFormHandler}
    className="flex flex-col mt-4 gap-y-4 w-full"
    >
      <label className="w-full">
        <p className="text-[0.875rem] text-[#F1F2FF] mb-1 leading-[1.375rem]">
          Email Address <sup className="text-[#ec55557d] text-sm">*</sup>
        </p>
        <input
        className="bg-[#161D29] w-full rounded-[0.5rem] p-[12px] text-[#F1F2FF] shadow-gray-400 shadow-[]"
          type="email"
          name="email"
          id="email"
          autoComplete="username"
          value={fromValue.email}
          required
          placeholder="Enter your email Id"
          style={{
            boxShadow: "inset 0px 1px 0px rgba(255, 255, 255, 0.18)",
          }}
          onChange={changeFormHandler}
        />
      </label>
      <label className="w-full">
      <p className="text-[0.875rem] text-[#F1F2FF] mb-1 leading-[1.375rem]">
          Password <sup className="text-[#ec55557d] text-sm">*</sup>
        </p>
        <div className="relative w-full">
  <input
    className="bg-[#161D29] w-full rounded-[0.5rem] p-[12px] text-[#F1F2FF] pr-[36px]"
    type={showPassword ? "text" : "password"}
    name="password"
    id="password"
    value={fromValue.password}
    autoComplete="current-password"
    required
    placeholder="Enter your password"
    style={{
      boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
    }}
    onChange={changeFormHandler}
  />
  <span
    className="absolute right-3 top-1/2 transform -translate-y-1/2 z-[1] cursor-pointer"
    onClick={passwordVisible}
  >
    {showPassword ? (
      <AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />
    ) : (
      <AiOutlineEye fontSize={24} fill="#AFB2BF" />
    )}
  </span>
</div>

        <Link to="/forgot-password">
          <p
          className="text-xs pt-3 text-blue-100 max-w-max ml-auto "
          >Forgot Password</p>
        </Link>
      </label>

      <button className="cursor-pointer border rounded-md py-2 bg-yellow-300 text-black items-center text-xl border-white">Sign In</button>
    </form>
  );
};
