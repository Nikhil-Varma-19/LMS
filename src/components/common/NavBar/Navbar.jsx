import toast from "react-hot-toast";
import React, { useState, useEffect } from "react";
import { Link, matchPath ,NavLink,useNavigate} from "react-router-dom";
import { NavbarLinks } from "../../../data/navbar-links";
import Logo from "../../../assets/Logo/Logo-Full-Light.png";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaShoppingCart } from "react-icons/fa";
import {ACCOUNT_TYPE} from "../../../utilis/constants.js"
import ProfileDropDown from "../../core/Auth/ProfileDropDown.jsx";
import { apiConnector } from "../../../servers/apiconnector";
import { categories } from "../../../servers/apis";
import { IoIosArrowDown } from "react-icons/io";

export default function Navbar() {

	const navigate = useNavigate();
	const location =useLocation()
	const {token}=useSelector((state)=> state.auth)
	const {user}=useSelector((state)=> state.profile)
	const {totalItem}=useSelector((state) => state.cart)
	const [subLinks,setSubLinks]=useState([])
	const [loading,setLoading]=useState(false)

	const navbarDashoardPresent= location.pathname.includes("dashboard")

	const loginPage=()=>{
      navigate("/login")
	}

	const mathRoute=(route)=>{
		return matchPath({path:route},location.pathname)
	}
	const fetchAllCategories=async()=>{
			try{
			const result=await apiConnector("GET",categories.CATEGORIES_API)
			 return result.data.data
			}catch(e){
				toast.error("Something went wrong")
				console.log("Error :".e)
				return []
			}		
		 
	}

	// useEffect(() => {
  //   const fetchData = async () => {
  //     setLoading(true);
  //     const data = await fetchAllCategories();
  //     setSubLinks(data);
  //     setLoading(false);
  //   };
  //   fetchData();
  // }, []);

	useEffect(()=>{
		let retryInterval;
		 const fetchData = async () => {
      setLoading(true);
      const data = await fetchAllCategories();
      setSubLinks(data);
      setLoading(false);
			if(retryInterval)  clearInterval(retryInterval)
    };
	fetchData()
	retryInterval =setInterval(async() => {
		if(subLinks.length == 0){
         await fetchData()
		}else{
			clearInterval(retryInterval)
		}
	}, 5000);
	
	},[])


  return (
    <div className={`flex h-20 items-center justify-center broder-b-[1px] broder-b-white ${navbarDashoardPresent ? "bg-richblack-800 opacity-100" : ""}`}>
      <div className="w-11/12 text-white flex flex-row items-center justify-around max-w-maxContent mt-1 ">
        <Link to={"/"}><img src={Logo} alt="LOGO" width={200} height={42} loading="lazy" /></Link>
				<nav>
					<ul className="flex text-richblack-25 gap-x-6">
						{
							NavbarLinks.map((ele,i)=>(
							   <li key={i}>
										{
											ele.title == "Catalog" ? (<div className={`flex items-center gap-x-1 relative group ${mathRoute("/catalog/:catalogName") ? "text-yellow-50" : ""}`}>
												<p className="text-lg">{ele.title}</p>
												<IoIosArrowDown />
												<div className="absolute invisible left-[55%] top-[50%] translate-x-[-50%]  translate-y-[15px] flex flex-col bg-richblack-5 p-5 text-richblack-800 opacity-0 rounded-md transition-all duration-200 group-hover:visible group-hover:opacity-100 lg:w-[300px] z-10">
													<div className=" rounded h-5 w-10 absolute left-[55.6%]   top-0 rotate-45 bg-richblack-5 "></div>			
														{
															loading ? (<div>Loading.....</div> ) : ( 
																subLinks.length ? (
																subLinks.map((ele,i)=>(
																	<Link to={`/catalog/${ele.name.replace(/[ /]+/g, "-").toLowerCase()}`} key={i} className="py-1 border-b border-richblack-400 text-richblack-600 hover:text-black hover:border-black hover:font-semibold">
																	<p>{ele.name}</p>
																	</Link>
																))
															) :( <div>No Data</div> )) 
														}

												</div>
											</div>) :(
												<NavLink to={ele?.path} className={({isActive})=>  isActive ? "text-yellow-50" : ""} >
													<p className="text-lg">{ele.title}</p>
												</NavLink>
											)
										}
								 </li>
							))
						}
					</ul>
				</nav>

			<div className="flex gap-x-7 items-center">
						{
							user && user?.accountType ==  ACCOUNT_TYPE.INSTRUCTOR && (
								<Link to={"/dashboard/cart"} className="relative">
								<FaShoppingCart />
								{
									totalItem > 0 && (
										<span>
											{totalItem}
										</span>
									)
								}
								</Link>
							)
						}

						{
							token == null && (
								<button onClick={loginPage} className="border border-richblack-700 bg-richblack-800 text-richblack-100 rounded-md px-[12px] py-[7px]">
									Login 
								</button>
							)
						}
						{
							token == null && (
								<button onClick={()=> navigate("/signup")} className="border border-richblack-700 bg-richblack-800 text-richblack-100 rounded-md px-[12px] py-[7px]">
									Sign Up 
								</button>
							)
						}

						{
							token != null && <ProfileDropDown/>
						}
				</div>
        
      </div>
    </div>
  );
}
