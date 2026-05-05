import { Sequelize, where } from "sequelize";
import db from "../model/index.model.js";

export const findOneUser = (where, attributes) => {
  return db.User.findOne({ where, attributes });
};

export const createUser = (data) => {
  return db.User.create(data);
};

export const updateUser = (data, userId) => {
  return db.User.update(data, { where: { id: userId } });
};

export const deleteUser = (where) => {
  return db.User.destroy({ where });
};

export const findAllUser = (limit = 10, page = 1) => {
  const skip = (page - 1) * limit;
  return db.User.findAll({
    attributes: [
      "id",
      "name",
      "email",
      "createdAt",
      [Sequelize.fn("COUNT", Sequelize.col("posts.id")), "postCount"],
    ],
    include: [
      {
        model: db.Post,
        attributes: [],
      },
    ],
    group: ["users.id"],
    order: [["createdAt", "DESC"]],
    offset: skip,
    limit: Number(limit),
    subQuery: false,
  });
};

export const findAll = (limit, page) => {
  const skip = (page - 1) * limit;
  return db.User.findAll({
    where: id,
    attributes: ["id", "name", "email"],
    include: [
      {
        model: db.Post,
        attributes: ["id", "name"],
      },
    ],
    offset: skip,
    limit: Number(limit),
    subQuery: false,
  });
};
