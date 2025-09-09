import { User } from "../models/user.model.js";


const postuser = async (req, res) => {
  const { name, email, departement, role } = req.body;
  try {
    const user = new User({
      name, email, departement, role
    });
    const saveUser = await user.save();
    res.status(202).json({
      success: true,
      data: saveUser,
      message:"User is Successfully created.."
    })
  } catch (error) {
    console.error(error);
    res.status(505).json({
      success: false,
      data: null,
      message: 'Somthing is Errror..',
    })
  }
}

const getuser = async (req, res) => {
  try {
    const response = await User.find({});
    res.status(202).json({
      success: true,
      data: response,
      message:"Successfully data come "
    })
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      data: null,
      message: 'data fetching error on the backend ',
    })
  }
}

export { postuser ,getuser}
