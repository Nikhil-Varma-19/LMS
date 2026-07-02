import { toast } from "react-hot-toast";
import { setLoading, setToken } from "../../slices/authSlice";
import { apiConnector } from "../apiconnector";
import { endpoints } from "../apis";
import { setUser } from "../../slices/profileSlice";
const PROFILE_IMAGE = import.meta.env.VITE_PROFILE_IMAGE;
import Cookies from "js-cookie";

export function login(email, password, navigate) {
  return async (dispatch) => {
    const toastID = toast.loading("Loading......");
    dispatch(setLoading(true));
    try {
      const response = await apiConnector("POST", endpoints.LOGIN_API, {
        email,
        password,
      });
        if(!response.data.success){
            toast.error(response.data?.message || "Login Failed")
            return
        }
      toast.success("Login Successfully");
      dispatch(setToken(response.data.token));
      const userImage = response.data.user?.image
        ? response.data.user.image
        : `${PROFILE_IMAGE}${response.data.user.firstName} ${response.data.user.lastName}`;
      // console.log("datatata",{ ...response.data.user,image:userImage})
      dispatch(setUser({ ...response.data.user, image: userImage }));
      // localStorage.setItem("token", JSON.stringify(response.data.token));
    Cookies.set("token",response.data.token,{
      expires:1
    })
      localStorage.setItem(
        "user",
        JSON.stringify({ ...response.data.user, image: userImage })
      );
      navigate("/dashboard/my-profile");
    } catch (error) {
      console.log("LOGIN API ERROR............", error);
      toast.error("Try to Login with Right Credential");
    }
    dispatch(setLoading(false));
    toast.dismiss(toastID);
  };
}
export function logout(navigate) {
  return (dispatch) => {
    dispatch(setToken(null));
    dispatch(setUser(null));
    // localStorage.removeItem("token");
    Cookies.remove("token")
    localStorage.removeItem("user");
    localStorage.clear()
    toast.success("Logged Out");
    navigate("/");
  };
}

export function signUp(
  firstName,
  lastName,
  email,
  password,
  confirmPassword,
  otp,
  accountType,
  navigate
) {
  return async (dispatch) => {
    dispatch(setLoading(true));
    console.log(firstName,lastName,password,confirmPassword,accountType,otp,email)
    try {
      const response =await apiConnector("POST",endpoints.SIGNUP_API,{
        firstName,lastName,password,confirmPassword,accountType,otp,email
      })
      if(!response.data.success){
        toast.error(response.data.message || " Try again later")
        return;
      }
      toast.success("Account Created Successfully");
      navigate("/login");
    } catch (error) {
      console.log("Failed to create account..",error)
      toast.error("Failed to create account, Try again later")
     }
    finally {
      dispatch(setLoading(false));

    }
  };
}

export function sendOtp(email, navigate) {
  return async (dispatch) => {
    dispatch(setLoading(true));
    console.log("sendOtp",email)
    try {
      const response = await apiConnector("POST", endpoints.SENDOTP_API, {
        email,
      });

      if (!response.data.success) {
        toast.error(response.data.message);
        return;
      }
      toast.success("OTP Sent Successfully");
      navigate("/verify-email");
    } catch (error) {
      console.log("Sent OTP Pass...", error);
      toast.error("Something Went Wrong.");
    }
    finally{
      dispatch(setLoading(false))
    }
  };
}

export function getForgotPasswordToken(email, setEmailSend) {
  return async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const response = await apiConnector(
        "POST",
        endpoints.RESETPASSTOKEN_API,
        {
          email,
        }
      );

      if (!response.data.success) {
        toast.error(response.data.message || "Failed to send reset email.");
        return;
      }
      toast.success("Reset email sent successfully.");
      setEmailSend(true);
    } catch (error) {
      console.error("Failed to send reset email:", error);
      toast.error("Something Went Wrong.");
    }
    finally {
      dispatch(setLoading(false));
    }
  };
}

export function restPassword(password, confirmPassword, token,navigate) {
  return async (dispatch) => {
    dispatch(setLoading(true))
    console.log(password, confirmPassword, token)
    try {
      const response = await apiConnector("POST", endpoints.RESETPASSWORD_API, {
        password,
        confirmPassword,
        token
      })
      if (!response.data.success) {
        toast.error(response.data.message || "Try Again later")
        return;
      }
      toast.success(response.data.message || "Password Reset Successfully")
      navigate("/login")
    } catch (error) {
      console.error("Failed to rest the password:", error);
      toast.error("Something Went Wrong.");
    }
    finally {
      dispatch(setLoading(false));
    }
  }
}
