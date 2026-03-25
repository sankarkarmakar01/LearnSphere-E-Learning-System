const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
const cookeiParser = require('cookie-parser')
const http = require("http");
const path = require("path");

const connectDB = require("./config/databaseConnection/connectDB.config");
const configureSocket = require("./socketServer/socketServer"); 

const signupRoute = require("./routes/authRoutes/signupRoute/signup.route");
const loginRoute = require("./routes/authRoutes/loginRoute/login.route");
const protectedRoutes = require("./routes/protectedRoutes/protected.route");
const courseRoutes = require("./routes/courseRoutes/createCourse/course.route");
const getCoursesRoute = require("./routes/courseRoutes/getAllCourses/getAllCourses.route");
const deleteCourseRoute = require("./routes/courseRoutes/deleteCourse/deleteCourse.route");
const getAllBlogsRoute = require("./routes/blogRoutes/getAllBlogs/getAllBlogs.route");
const createBlogRoute = require("./routes/blogRoutes/createBlog/createBlog.route");
const getBlogByIdRoute = require("./routes/blogRoutes/getBlogById/getBlogById.route");
const deleteBlogRoute = require("./routes/blogRoutes/deleteBlog/deleteBlog.route");
const getAllUsersRoute = require("./routes/userRoutes/getAllUsers/getAllUsers.route");
const getUserByIdRoute = require("./routes/userRoutes/getUserById/getUserById.route");
const updateUserRoute = require("./routes/userRoutes/updateUser/updateUser.route");
const deleteUserRoute = require("./routes/userRoutes/deleteUser/deleteUser.route");
const createQuizRoutes = require("./routes/quizRoutes/createQuiz/createQuiz.route");
const getAllQuizRoutes = require("./routes/quizRoutes/getAllQuizzes/getAllQuizzes.route");
const deleteQuizRoutes = require("./routes/quizRoutes/deleteQuiz/deleteQuiz.route");
const healthCheckRoute = require("./routes/healthCheckRoute/healthCheck.route");
const createCheckoutSessionRoute = require("./routes/purchaseRoutes/createCheckoutSession/createCheckoutSession.route");
const purchasedCoursesRoute = require("./routes/purchaseRoutes/purchasedCourses/purchasedCourses.route");
const storePaymentRoute = require("./routes/purchaseRoutes/storePayment/storePayment.route");

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;

//* Middlewares
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookeiParser())
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//* Connect MongoDB
connectDB();

//* server Check Route
app.use("/api", healthCheckRoute);

//* Routes
app.use("/api/auth", signupRoute);
app.use("/api/auth", loginRoute);
app.use("/api", protectedRoutes);

//* User Routes
app.use("/api/users/getallusers", getAllUsersRoute);
app.use("/api/users/getoneuser", getUserByIdRoute);
app.use("/api/users/updateuser", updateUserRoute);
app.use("/api/users/deleteuser", deleteUserRoute);

//* Course Routes
app.use("/api", courseRoutes);
app.use("/api", getCoursesRoute);
app.use("/api", deleteCourseRoute);

//* Quiz Routes
app.use("/api/quizzes", createQuizRoutes);
app.use("/api/quizzes", getAllQuizRoutes);
app.use("/api/quizzes", deleteQuizRoutes);

//* Blog Routes
app.use("/api/blogs", getAllBlogsRoute);
app.use("/api/blogs", createBlogRoute);
app.use("/api/blogs", getBlogByIdRoute);
app.use("/api/blogs", deleteBlogRoute);

//* payment route
app.use("/api", createCheckoutSessionRoute);
app.use("/api", purchasedCoursesRoute);
app.use("/api", storePaymentRoute);

//* Create HTTP server and configure Socket.io
const server = http.createServer(app);
configureSocket(server);

//^ Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: "Internal server error" });
});

//* Start server
server.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
