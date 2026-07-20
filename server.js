import express from "express";
import { User } from "./table/studentsRouter.js";
import { db } from "./db/db.js";
import { userRouter } from "./router/userRoter.js";
import { courses } from "./table/courses.js";
import { studentCourses } from "./table/studentCourses.js";
import "./db/index.js"

const app = express();

app.use(express.json());
app.use(userRouter);

db.sync({ force: true })
  .then(() => {
    const port = 3000;
    app.listen(port, () => {
      console.log("server is running on ", port);
    });
  })
  .catch((err) => {
    console.log(err.message);
  });
