import { courses } from "../table/courses.js";
import { User } from "../table/studentsRouter.js";


export const addUser = async(req,res) =>{
  try {
    const{name,email} = req.body;

    if(!name || !email){
      res.json({
        "message":"name and email should be given"
      })
    };
    const users = await User.create({ name,email });

  } catch (error) {
    console.log(error.message);
  }
};




export const addCourses = async(req,res) =>{
  try {
    const{type} = req.body;

    if(!type){
      res.json({
        "message":"type should be given"
      })
    };
    const courses = await courses.create({ type });

  } catch (error) {
    console.log(error.message);
  }
}

export const studentCourses = async(req,res) =>{
  // {
  //   "studentid":1,
  //   "coursesid":[1,3,,4]
  // }

  try {
    const{studentId ,courseId} = req.body;

    if(!type){
      res.json({
        "message":"type should be given"
      })
    };
    const user = await User.findByPk({ studentId });
    const courses = await User.findAll({ 
      where:{id:courseId}
     });

     await User.addCourses(courses);
     const updatedStudent = await User.findByPk(studentId,{include:courses});
     res.status(200).json({
      data:updatedStudent
     })

  } catch (error) {
    console.log(error.message);
  }
}