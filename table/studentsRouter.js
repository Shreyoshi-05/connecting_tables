import { Sequelize, DataTypes } from 'sequelize';
import { db } from '../db/db.js';

export const User = db.define(
  'User',
  {
    id:{
      type:DataTypes.INTEGER,
      primaryKey:true,
      autoIncrement:true,
      allowNull:false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
    },
  },
);