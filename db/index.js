import { courses } from "../table/courses.js";
import { studentCourses } from "../table/studentCourses.js";
import { User } from "../table/studentsRouter.js";


User.belongsToMany(courses, { through: studentCourses });
courses.belongsToMany(User, { through: studentCourses });

