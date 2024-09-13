const UserModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class AuthController {
  register = async (req, res) => {
    try {
      let user = req.body.registerData;

      const existUser = await UserModel.findOne({ email: user.email });

      if (existUser) {
        return res.status(400).json({ error: 'User already exists.' });
      }

      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(user.password, salt);

      user.password = hash;

      const newUser = await UserModel.create({ ...user, role: 'user' });

      res.status(200).json({
        success: true,
        message: 'User registered successfully!',
        data: newUser,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: 'Internal server error.' });
    }
  };

  login = async (req, res) => {
    try {
      const user = req.body.loginData;

      const existingUser = await UserModel.findOne({ email: user.email });

      if (!existingUser) {
        return res.status(400).json({ error: 'User not found!' });
      }

      const isPassword = await bcrypt.compareSync(
        user.password,
        existingUser.password
      );

      if (!isPassword || user.email !== existingUser.email) {
        return res.status(400).json({
          success: false,
          error: 'Incorrect credentials.',
        });
      }

      const token = jwt.sign(
        {
          id: existingUser._id,
          role: existingUser.role,
        },
        process.env.JWT_SECRET_KEY,
        {
          expiresIn: process.env.JWTExpires,
        }
      );

      const { password, role, ...otherDetails } = existingUser._doc;

      res.status(200).json({
        success: true,
        message: 'Login successfull!',
        data: { ...otherDetails },
        token: token,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: 'Internal server error.' });
    }
  };

  googleLogin = async (req, res) => {
    try {
      const user = req.body.googleData;

      // Find existing user by email
      const existingUser = await UserModel.findOne({
        email: user.email,
      });

      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync('random@123', salt);

      // If user doesn't exist, return error message
      if (existingUser) {
        const token = jwt.sign(
          {
            id: existingUser._id,
            role: existingUser.role,
          },
          process.env.JWT_SECRET_KEY,
          {
            expiresIn: process.env.JWTExpires,
          }
        );

        const { password, role, ...otherDetails } = existingUser._doc;

        return res.status(200).json({
          success: true,
          message: 'Login successfull!',
          data: { ...otherDetails },
          token: token,
        });
      }

      const newUser = await UserModel.create({
        ...user,
        firstname: user.given_name,
        lastname: user.family_name,
        password: hash,
        role: 'user',
      });

      const token = jwt.sign(
        {
          id: newUser._id,
          role: newUser.role,
        },
        process.env.JWT_SECRET_KEY,
        {
          expiresIn: process.env.JWTExpires,
        }
      );

      const { password, role, ...otherDetails } = newUser._doc;

      res.status(200).json({
        success: true,
        message: 'Login successfull!',
        data: { ...otherDetails },
        token: token,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while logining user!',
      });
    }
  };
}

module.exports = new AuthController();
