import {
  deleteUser,
  findAllUser,
  findOneUser,
  updateUser,
} from "../service/user.service.js";

export const getUserProfile = async (req, res) => {
  try {
    const { userId } = req.user;
    const user = await findOneUser({ id: userId });
    if (!user) {
      return res.fail(404, "This user is not found");
    }
    return res.success(200, "User profile retrive successfully", user);
  } catch (error) {
    console.log("getUserProfile API Error:", error);
    return errorResponse(res, 500, "Internal server error");
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const { name, email } = req.body;

    await updateUser({ name, email }, userId);
    const updatedUser = await findOneUser({ id: userId });
    if (updatedUser) {
      return res.success(
        200,
        "User profile updated successfully.",
        updatedUser,
      );
    }
    return res.fail(400, "User profile not updated");
  } catch (error) {
    console.log("updateUserProfile API Error:", error);
    return res.fail(500, "Internal server error");
  }
};

export const deleteUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await findOneUser({ id: userId }, ["id"]);
    if (!user) {
      return res.fail(404, "This user is not found");
    }
    await deleteUser({ id: userId });
    return res.success(200, "User deleted successfully.");
  } catch (error) {
    console.log("deleteUserProfile API Error", error);
    return res.fail(500, "Internal server error");
  }
};

export const getAllUser = async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 10;
    const page = Number(req.query.page) || 1;

    const users = await findAllUser(limit, page);
    return res.success(200, "Users list retrive successfully", users);
  } catch (error) {
    console.log("getAllUser Error:", error);
    return res.fail(500, "Internal server error");
  }
};
