import { createPost, findPostsByUser } from "../service/post.service.js";

export const addNewPost = async (req, res) => {
  try {
    const { userId } = req.user;
    const { title, description } = req.body;
    const post = await createPost({ userId, title, description });
    if (!post) {
      return res.fail(400, "Post not created");
    }
    return res.success(201, "Post created successfully", post);
  } catch (error) {
    console.log("createPost API Error:", error);
    return res.fail(500, "Internal server error");
  }
};

export const getUserWiseAllPost = async (req, res) => {
  try {
    const { userId } = req.user;
    const posts = await findPostsByUser(userId);
    return res.success(200, "Posts retrive successfully", posts);
  } catch (error) {
    console.log("getUserWiseAllPost API Error:", error);
    return res.fail(500, "Internal server error");
  }
};
