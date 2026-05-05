import db from "../model/index.model.js";

export const createPost = (data) => {
  return db.Post.create(data);
};

export const findPostsByUser = (userId) => {
  return db.Post.findAll({
    where: { userId },
    include: [
      {
        model: db.User,
        attributes: ["name", "email"],
      },
    ],
    order: [["createdAt", "DESC"]],
  });
};
