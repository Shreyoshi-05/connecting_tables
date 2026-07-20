import express from "express";
import { addCourses, addUser } from "../controller/userController.js";

export const userRouter = express.Router();

userRouter.post("/users",addUser);
userRouter.post("/courses",addCourses);
userRouter.post("/courses/studentcourses",addCourses);