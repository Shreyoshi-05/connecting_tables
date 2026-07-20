import { Sequelize, DataTypes } from 'sequelize';
import { db } from '../db/db.js';

export const studentCourses = db.define(
  'studentCourses',
  {
    id:{
      type:DataTypes.INTEGER,
      primaryKey:true,
      autoIncrement:true,
      allowNull:false
    },
  },
);