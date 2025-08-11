import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database/index.js';
import { User } from './user.js';

export class Task extends Model {}
Task.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    description: { type: DataTypes.STRING, allowNull: false },
     details: { type: DataTypes.TEXT, allowNull: true },
    priority: { type: DataTypes.ENUM('Alta','Média','Baixa'), allowNull: false, defaultValue: 'Média' },
    completed: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
  },
  { sequelize, modelName: 'Task', tableName: 'tasks' }
);

User.hasMany(Task, { foreignKey: 'userId', as: 'tasks' });
Task.belongsTo(User, { foreignKey: 'userId', as: 'user' });
