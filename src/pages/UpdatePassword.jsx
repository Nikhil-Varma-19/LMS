import React,{useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import Spinner from '../components/common/Spinner/Spinner'
import toast from 'react-hot-toast';
import { restPassword } from '../servers/operations/authAPI';

export default function UpdatePassword() {
	const {loading}=useSelector((state)=> state.auth)
	const location =useLocation()
	const dispatch=useDispatch()
	const navigate=useNavigate()
		const [showPassword0, setShowPassword0] = useState(false);
		const [showPassword1, setShowPassword1] = useState(false);
		const [updatePassword,setUpdatePassword]=useState({
			newPassword:"",
			confirmNewPassword:""
		})
		const passwordVisible0 = () => {
			setShowPassword0((prev) => !prev);
		};
		const passwordVisible1 = () => {
			setShowPassword1((prev) => !prev);
		};

		const changeFormHandler =(e)=>{
			setUpdatePassword((prev)=>({
				...prev,
				[e.target.name]:e.target.value
			}))	
		}

		const handleSumbitPassword=(e)=>{
			e.preventDefault()
			const {newPassword,confirmNewPassword}=updatePassword
			if(!Object.is(newPassword,confirmNewPassword)){
				toast.error("Enter the same Password")
				return;
			}
			const token =location.pathname.split("/").at(-1)
			dispatch(restPassword(newPassword,confirmNewPassword,token,navigate))
			setUpdatePassword({
				newPassword:"",
				confirmNewPassword:""
			})
		}
	return (
		<div className='w-11/12 flex justify-center items-center mx-auto h-[80vh]'>
				{
					loading ? <Spinner/> :(
						<div className='flex flex-col gap-2 mt-5'>
							<h3 className='text-white  text-2xl '>Choose New Password</h3>
							<p className='text-richblack-50'>Almost done. Enter your new password and youre all set.</p>
							<form onSubmit={handleSumbitPassword}>
				<div className="flex flex-col gap-3">
					<label>
						<p className="text-[0.875rem] text-[#F1F2FF] mb-1 leading-[1.375rem]">
							Password <sup className="text-[#ec55557d] text-sm">*</sup>
						</p>
				<div className="relative">
				<input
							className="bg-[#161D29] w-full rounded-[0.5rem] p-[12px] text-[#F1F2FF]"
							type={showPassword0 ? "text" : "password"}
							name="newPassword"
							id="newPassword"
							value={updatePassword.newPassword}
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
							name="confirmNewPassword"
							id="confirmNewPassword"
							autoComplete="new-password"
							value={updatePassword.confirmNewPassword}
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
				<button
          type="submit"
          className="w-full text-center text-[13px] font-bold rounded-md px-7 py-3 hover:scale-95 transition-all duration-200 bg-yellow-50 text-black mb-4 mt-10"
        >
          Reset Password
        </button>
							</form>
							<div className="text-center">
        <Link to="/login" className="text-blue-50 hover:underline">
          <p>Back to login</p>
        </Link>
      </div>
						</div>
					)
				}
		</div>
	)
}
