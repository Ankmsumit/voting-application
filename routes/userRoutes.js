const express = require('express');
require('dotenv').config();
const router = express.Router();
const User = require('../models/user');
const { jwtAuthMiddleware, TokenGeneration } = require('../jwt');
router.post('/signup', async (req, res) => {//async is used to define an asynchronous function that can use the await keyword inside it. This allows for handling asynchronous operations, such as saving data to a database, in a more readable and manageable way.
  try {
    const user = new User(req.body);
    const response =await user.save();//await is used to wait for the save operation to complete before proceeding. This ensures that the User is saved to the database before sending a response back to the client.
    console.log("User saved successfully:", response);
    const payload = { 
      id: response._id
     };
      // Create a payload with the objectid
    const token = TokenGeneration(payload); // Generate a token for the newly created user
    console.log(process.env.JWT_SECRET);
    res.status(200).json({response: response, token: token }); // Send the response along with the generated token
  } catch (error) {
    console.error("Error saving User:", error); 
    res.status(500).json({ error: 'Internal server error' });
  }
});
//login route
router.post('/login', async (req, res) => {
  try {
    const{aadharcard, password}= req.body;
    const user =  await User.findOne({ aadharcard: aadharcard });
    if(!user ||!(await user.comparePassword(password))){
      return res.status(401).json({error:"Invalid aadharcard or password"});
    }
    const payload = { 
      id: user.id
    }
    const token = TokenGeneration(payload);
    res.status(200).json({message:"Login successful", token: token});
  }
  catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ error: 'Internal server error' });
  }
})

//profile route
router.get('/profile', jwtAuthMiddleware, async (req, res) => {
  try{
    const userData = req.user;
    const userid = userData.id;
    const user = await User.findById(userData.id);
    res.status(200).json(user);
  }
  catch(error){
    console.error("Error fetching user profile:", error);
    res.status(500).json({ error: 'Internal server error' });
  }
})


router.put('/profile/password', jwtAuthMiddleware, async (req, res) => {
  try {
    const UserId = req.user;
    const {currentPassword, newPassword} = req.body;
    // Find the user by ID
    const user = await User.findById(UserId.id);
    
    if (!(await user.comparePassword(currentPassword))) {
    return res.status(401).json({ error: "Invalid password" });
  }

   user.password = newPassword;

  await user.save();
    res.status(200).json({message:"Password updated successfully"});
    console.log("Password updated successfully:", user);
   
  } catch (error) {
    console.error("Error updating User:", error);
    res.status(500).json({ error: 'Internal server error' });
  }
});




module.exports = router;