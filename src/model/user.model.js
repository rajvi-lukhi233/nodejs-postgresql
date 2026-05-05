import { DataTypes } from "sequelize";
import { DB_NAME, ROLE } from "../util/constant.js";

export const userModel = (sequelize) => {
  return sequelize.define(
    DB_NAME.USER,
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM(...Object.values(ROLE)),
        defaultValue: ROLE.USER,
      },
    },
    {
      timestamps: true,
      indexes: [
        {
          fields: ["email",],
        },
      ],
    },
  );
};
