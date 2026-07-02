import React from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/common/NavBar/Navbar";
import OpenRoute from "./components/core/Auth/OpenRoute";
import { Signup } from "./pages/Signup";
import { Login } from "./pages/Login";
import Error from "./pages/Error";
import ForgotPassword from "./pages/ForgotPassword";
import UpdatePassword from "./pages/UpdatePassword";
import VerifyEmail from "./pages/VerifyEmail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MyProfile from "./components/core/DashBoard/MyProfile";
import PrivateRoute from "./components/core/Auth/PrivateRoute";
import DashBoard from "./pages/DashBoard";
import Setting from "./pages/Setting";
import EnrolledCourse from "./components/core/DashBoard/EnrolledCourse";
import { useSelector } from "react-redux";
import { ACCOUNT_TYPE } from "./utilis/constants";
import AddCourse from "./components/core/AddCourse";
import MyCourses from "./components/core/Courses/MyCourses"
import EditCourse from "./components/core/EditCourse/EditCourse";
import Catalog from "./components/core/Catalog/Catalog";
import CourseDetail from "./components/common/CourseDetails/CourseDetail";

export default function App() {
  const { user } = useSelector((state) => state.profile);

  return (
    <div className="w-screen min-h-screen flex flex-col font-inter  bg-richblack-900">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/catalog/:catalogName" element={<Catalog />} />
        <Route path="/course/:courseId" element={<CourseDetail />} />
        <Route
          path="signup"
          element={
            <OpenRoute>
              <Signup />
            </OpenRoute>
          }
        />
        <Route
          path="login"
          element={
            <OpenRoute>
              <Login />
            </OpenRoute>
          }
        />
        <Route
          path="forgot-password"
          element={
            <OpenRoute>
              <ForgotPassword />
            </OpenRoute>
          }
        />
        <Route
          path="forgot-password"
          element={
            <OpenRoute>
              <ForgotPassword />
            </OpenRoute>
          }
        />
        <Route
          path="update-password/:id"
          element={
            <OpenRoute>
              <UpdatePassword />
            </OpenRoute>
          }
        />

        <Route
          path="verify-email"
          element={
            <OpenRoute>
              <VerifyEmail />
            </OpenRoute>
          }
        />

        {/* DashBoard ka route private hai tu Outlet use kiya ha to Route use (<Route><Route/>) childern ma sab render hoga */}
        <Route
          element={
            <PrivateRoute>
              <DashBoard />
            </PrivateRoute>
          }
        >
          <Route path="/dashboard/my-profile" element={<MyProfile />} />
          <Route path="/dashboard/settings" element={<Setting />} />
          <Route
            path="/dashboard/enrolled-courses"
            element={<EnrolledCourse />}
          />
          {user?.accountType === ACCOUNT_TYPE.INSTRUCTOR && (
            <>
              <Route path="dashboard/add-course" element={<AddCourse />} />
              <Route path="dashboard/my-courses" element={<MyCourses />} />
              <Route path="dashboard/my-courses/:courseId" element={<EditCourse />} />
            </>
          )}
        </Route>

        <Route path="*" element={<Error />} />
      </Routes>
    </div>
  );
}
