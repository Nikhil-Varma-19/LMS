import React, { useRef,useState ,useEffect} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IoMdCloudUpload } from "react-icons/io";
import IconBtn from "../../common/IconBtn";
import { toast } from "react-hot-toast";
import { updateProfileImage } from '../../../servers/operations/settingAPI';

export default function ChangeProfile() {

	const { token } = useSelector((state) => state.auth)
	const { user }=useSelector(state => state.profile)
	const dispatch=useDispatch()
	const [imageP, setImageP] = useState(null)
	const [previewS, setPreviewS] = useState(null)
	const [loading, setLoading] = useState(false)
	const fileInputRef=useRef(null)

	const handleChangeImage=(e)=>{
		const file=e.target?.files[0] ?? null 
		if(file){
			setImageP(file)
			// previewImage(file)
		}else{
			toast.error("File not Uploaded")
			return
		}

	}

	const previewImage=(file)=>{
		const reader=new FileReader()
		reader.readAsDataURL(file)
		reader.onloadend=()=>{
			setPreviewS(reader.result)
		}
	}

	const handleClickImage=()=>{
     fileInputRef.current.click()
	}

	const submitImageProfile =()=>{
      setLoading(true)
			const formData=new FormData()
			formData.append("displayPicture",imageP)
			dispatch(updateProfileImage(token,formData))
			setLoading(false)
	}

	useEffect(() => {
		if(!imageP){
				setImageP(null)
				return
		}
	
		const imageURL=URL.createObjectURL(imageP)
		console.log("imageURL",imageURL)
		setPreviewS(imageURL)	

		return ()=>URL.revokeObjectURL(imageURL)
		
	}, [imageP])
	

	return (
		<div className='bg-richblack-800 items-center p-5 rounded-md'>
			<div className='flex flex-row gap-x-10'>
				<img
          src={previewS || user.image}
          alt={`profile-${user.firstName}`}
          className="aspect-square w-[100px] h-[100px] rounded-full object-cover"
        />
				<div className='flex flex-col space-y-4'>
					<h1 className='text-richblack-50 text-xl'>Change the profile</h1>
					<input type="file" 
					  className='hidden'
						ref={fileInputRef}
						accept='image/png, image/gif, image/jpeg'
						onChange={handleChangeImage}
					/>
					<div className='flex flex-row gap-x-3'>
						<button className='text-white bg-richblack-600 px-5 py-2 text-lg rounded-md hover:text-black hover:bg-richblack-100  transition-all duration-200 ease-in' onClick={handleClickImage} >Select</button>
						<IconBtn text={loading ? "Uploading...." : "Upload"} onClick={submitImageProfile}>{loading  ? "" : (<IoMdCloudUpload className='text-[19px]'/>)}</IconBtn>
					</div>
				</div>
			</div>
			<div></div>
		</div>
	)
}
