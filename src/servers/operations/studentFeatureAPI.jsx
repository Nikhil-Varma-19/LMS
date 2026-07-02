import toast from "react-hot-toast";
import { studentEndpoints } from "../apis";
import { apiConnector } from "../apiconnector";
import rzpLogo from "../../assets/Logo/rzp_logo.png"
const {
  COURSE_PAYMENT_API,
  COURSE_VERIFY_API,
  SEND_PAYMENT_SUCCESS_EMAIL_API,
} = studentEndpoints;

function loadScript(src) {
  return new Promise((resolve) => {
    const script = document.createElement("script");
		script.src = src;
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
}

export async function buyCourse(token,dispatch,navigate,courses,userDetails) {
	const toastID=toast.loading("Loading........")
	try {
		// const res=await loadScript("https://checkout.razorpay.com/v1/checkout.js")
		const res=await loadScript("https://checkout.razorpay.com/v1/checkout.js")
		if(!res){
			toast.error("Razorpay SDK failed to load")
			return;
		}
		// const orderResponse=await apiConnector("POST",COURSE_PAYMENT_API,{courses},{
		// 	Authorization: `Bearer ${token}`,
		// })
		// console.log("orderResponse",orderResponse)
		// if(!orderResponse.data.success){
		// 	toast.error(orderResponse.data.message)
		// 	return
		// }

		const option={
			key:import.meta.env.VITE_RAZORPAY_KEY,
			currency:orderResponse.data.data.currency,
			amount:orderResponse.data.data.amount,
			order_id:orderResponse.data.data.id,
			name:"StudyNotion",
			description:"Thank You for Purchaseing the Course",
			image:rzpLogo,
			prefill:{
				name:`${userDetails.firstName}`,
				email:`${userDetails.email}`
			},
			handler:function(res){
				sendPaymentSuccessEmail(res,orderResponse.data.data.amount,token);

				verifyPayment({...res,courses},token,navigate,dispatch)
			}
		}

		const paymentObject=new window.Razorpay(option)
		paymentObject.open()
		paymentObject.on("payment.failed",function(res){
			console.log(res.error)
			toast.error("Opps,Payment Failed Try Again!!")
		})

	} catch (error) {
		console.log("While Buying the Course",error)
		toast.error("Could Process Payment Right Now Trying Again.")
	}
	toast.dismiss(toastID);
}


async function sendPaymentSuccessEmail(res,amount,token) {
	try {
		await apiConnector("POST",SEND_PAYMENT_SUCCESS_EMAIL_API,{
			amount,
			orderId:res.razorpay_order_id,
			paymentId:res.razorpay_payment_id
		},{
			Authorization: `Bearer ${token}`,
		})
	} catch (error) {
		console.log("Erorr while sending the email of payment",error)
	}
}


async function verifyPayment(bodyData,token,navigate,dispatch) {
	const toastId=toast.loading("Verifying Payment.....")
	dispatch(setPaymentLoading(true))
	try {
		const res=await apiConnector("POST",COURSE_VERIFY_API,bodyData,{
			Authorization: `Bearer ${token}`,
		})

		if(!res.data.success){
			toast.error(res.data.message)
	   return
		}
		toast.success("Payment Successfull, Course added")
		navigate("/dashboard/enrolled-courses")
		dispatch(resetCourseState())
	} catch (error) {
		console.log("Error while verfing the payment",error)
		toast.error("Could not procced the payment. Try Again!!")
	}
	toast.dismiss(toastId)
	dispatch(setPaymentLoading(false))
}
