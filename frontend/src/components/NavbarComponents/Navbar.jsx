import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import AdminNavbar from "./Admin/AdminNavbar";
import InstructorNavbar from "./Instructor/InstructorNavbar";
import StudentNavbar from "./Student/StudentNavbar";
import DefaultNavbar from "./Default/DefaultNavbar";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8000/api/dashboard",
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );
        setData(response.data);
        // console.log(response.data)
      } catch (error) {
        console.error("Error fetching protected data:", error);
        logout();
      }
    };
    if (user) fetchData();
  }, [user, logout]);

  return (
    <>
      {!user && <DefaultNavbar />}
      {user &&
        (data?.userId?.role === "admin" ? (
          <AdminNavbar userRole={data?.userId?.role} />
        ) : data?.userId?.role === "instructor" ? (
          <InstructorNavbar userRole={data?.userId?.role} />
        ) : data?.userId?.role === "student" ? (
          <StudentNavbar userRole={data?.userId?.role} />
        ) : (
          <DefaultNavbar />
        ))}
    </>
  );
};

export default Navbar;
