import userServices from "../services/user.services.js";

const createUser = async (req, res) => {
  try {
    const user = await userServices.createUser(req.body);
    return res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const updateAuthUserPassword = async (req, res) => {
  try {
    const data = await userServices.updateAuthUserPassword(
      req.user.id,
      req.body,
    );
    return res.status(200).json(data);
  } catch (error) {
    return res.status(error.statusCode || 400).json({ message: error.message });
  }
};

export default {
  createUser,
  updateAuthUserPassword,
};
