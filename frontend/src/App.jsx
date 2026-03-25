import React from "react";
import { Routes, Route } from "react-router-dom";
import Signup from "./pages/Authentication/signup/Signup";
import Login from "./pages/Authentication/Login/Login";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Navbar from "./components/NavbarComponents/Navbar";
import Home from "./pages/Home/Home";
import CreateCourse from "./components/CourseComponents/CreateCourse/CreateCourse";
import ContactPage from "./pages/Contact/ContactPage";
import ChatContainer from "./pages/ForumPage/ChatContainer/ChatContainer";
import AddBlog from "./pages/BlogPage/AddBlog/AddBlog";
import BlogList from "./pages/BlogPage/BlogList/BlogList";
import BlogPost from "./pages/BlogPage/BlogPost/BlogPost";
import InstructorDashboard from "./components/InstroctorComponents/InstructorDashboard/InstructorDashboard";
import AllCoursesPage from "./pages/CoursePage/AllCoursesPage/AllCoursesPage";
import CourseDetails from "./pages/CoursePage/CourseDetails/CourseDetails";
import QuizzeComponent from "./pages/Quizze/QuizzeComponent";
import AdminPanel from "./pages/AdminPage/AdminPanel/AdminPanel";
import AllUsers from "./pages/AdminPage/AllUsers/AllUsers";
import Checkout from "./pages/PaymentPage/Checkout/Checkout";
import PaymentSuccess from "./pages/PaymentPage/PaymentSuccess/PaymentSuccess";
import MyCourses from "./pages/MyCoursesPage/MyCourses";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/course/:id"
          element={
            <ProtectedRoute>
              <CourseDetails />
            </ProtectedRoute>
          }
        />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route
          path="/my-courses"
          element={
            <ProtectedRoute>
              <MyCourses />{" "}
            </ProtectedRoute>
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />{" "}
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-course"
          element={
            <ProtectedRoute>
              {" "}
              <CreateCourse />{" "}
            </ProtectedRoute>
          }
        />
        <Route
          path="/courses"
          element={
            <ProtectedRoute>
              {" "}
              <AllCoursesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/course-details/:id"
          element={
            <ProtectedRoute>
              <CourseDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructor-dashboard"
          element={
            <ProtectedRoute>
              <InstructorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <ContactPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/forum"
          element={
            <ProtectedRoute>
              {" "}
              <ChatContainer />
            </ProtectedRoute>
          }
        />
        <Route
          path="/blog"
          element={
            <ProtectedRoute>
              {" "}
              <BlogList />{" "}
            </ProtectedRoute>
          }
        />
        <Route
          path="/blog/:id"
          element={
            <ProtectedRoute>
              {" "}
              <BlogPost />{" "}
            </ProtectedRoute>
          }
        />
        <Route
          path="/quizze"
          element={
            <ProtectedRoute>
              {" "}
              <QuizzeComponent />{" "}
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-blog"
          element={
            <ProtectedRoute>
              {" "}
              <AddBlog />{" "}
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              {" "}
              <AdminPanel />{" "}
            </ProtectedRoute>
          }
        />
        <Route
          path="/all-users"
          element={
            <ProtectedRoute>
              {" "}
              <AllUsers />{" "}
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

export default App;
