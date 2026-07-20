import { Sequelize, DataTypes } from 'sequelize';
import { db } from '../db/db.js';

export const courses = db.define(
  'courses',
  {
    id:{
      type:DataTypes.INTEGER,
      primaryKey:true,
      autoIncrement:true,
      allowNull:false
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
);