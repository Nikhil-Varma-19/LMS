import { LiaEditSolid } from "react-icons/lia";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import IconBtn from "../../common/IconBtn";

export default function MyProfile() {
  const { user } = useSelector((state) => state.profile);
  const navigate = useNavigate();
  return (
     <div className="text-white flex flex-col gap-y-6 w-11/12 mx-auto">
      <h1 className="text-4xl text-center">My Profile</h1>
      {/* section 1 */}
      <div className="flex flex-row justify-between bg-richblack-700 p-5  rounded-2xl ">
        <div className="flex flex-row gap-x-4 items-center">
          <img src={user?.image} alt={`profile-${user?.firstName}`} className="aspect-square w-[78px] object-cover rounded-full"/>
          <div>
            <p className=""> Name : {user?.firstName+ " "+ user?.lastName }</p>
            <p>Email : {user?.email ?? "Add Email"}</p>
          </div>
        </div>
       <div>
         <IconBtn
       text={"Edit"}
				onClick={()=> navigate("/dashboard/settings")}>
          <LiaEditSolid className="text-2xl" />
        </IconBtn>
       </div>
      </div>

      {/* Section 2 */}
      <div className="bg-richblack-700 p-5 rounded-2xl ">
        <div className="flex flex-row justify-between mb-3">
          <h1 className="text-2xl">About</h1>
        <IconBtn
       text={"Edit"}
				onClick={()=> navigate("/dashboard/settings")}>
         <LiaEditSolid className="text-2xl" />
        </IconBtn>
        </div>
        <p>{user?.additionalDetails?.about ?? "Write Something About YourSelf."}</p>
      </div>

  {/* Section 3 */}
      <div className="bg-richblack-700 p-5 rounded-2xl ">
      <div className="flex flex-row justify-between">
          <h1 className="text-2xl" >Personal Details</h1>
           <IconBtn
       text={"Edit"}
				onClick={()=> navigate("/dashboard/settings")}>
          <LiaEditSolid className="text-2xl" />
        </IconBtn>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-2">
        <div>
          <p>First Name</p>
          <p>{user?.firstName}</p>
        </div>
        <div>
          <p>Last Name</p>
          <p>{user?.lastName}</p>
        </div>
        <div>
          <p>Date of Birth</p>
          <p>{user?.additionalDetails?.dateOfBirth ??" Add BOD"}</p>
        </div>
        <div>
          <p>Gender</p>
          <p>{user?.additionalDetails?.gender ?? "Add Gender"}</p>
        </div>
        <div>
          <p>Contact Number</p>
          <p>{user?.additionalDetails?.contactNumber ?? "Add Contact Number"}</p>
        </div>
        <div>
          <p>About</p>
          <p>{user?.additionalDetails?.about ?? "Write Something About YourSelf."}</p>
        </div>
      </div>
    </div>
    </div>

    
  
  );
}
