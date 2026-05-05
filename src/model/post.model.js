import { DataTypes } from "sequelize";
import { DB_NAME } from "../util/constant.js";

export const postModel = (sequelize) => {
  return sequelize.define(
    DB_NAME.POST,
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      description: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      timestamps: true,
      indexes: [{ fields: ["userId"] }],
    },
  );
};
