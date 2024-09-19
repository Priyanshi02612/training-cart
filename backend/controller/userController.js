const UserModel = require('../models/user.model');

class UserController {
  all = async (req, res) => {
    try {
      const users = await UserModel.find();
      res.json({ success: true, data: users });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Internal server error.' });
    }
  };

  getById = async (req, res) => {
    try {
      const userId = req.params.id;

      const existUser = await UserModel.findById({ _id: userId });

      if (!existUser) {
        return res
          .status(404)
          .json({ success: false, error: 'User not found.' });
      }

      res.json({ success: true, data: existUser });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Internal server error.' });
    }
  };

  update = async (req, res) => {
    try {
      const userId = req.params.id;
      const objectToBeUpdated = req.body.userData;

      const existUser = await UserModel.findById({ _id: userId });

      if (!existUser) {
        return res
          .status(404)
          .json({ success: false, error: 'User not found.' });
      }

      const updatedUser = await UserModel.findByIdAndUpdate(
        { _id: userId },
        objectToBeUpdated,
        { new: true }
      );

      res.json({
        success: true,
        data: updatedUser,
        message: 'Profile updated successfully!',
      });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Internal server error.' });
    }
  };
}

module.exports = new UserController();
