const user = require("../models/user")
const User = require("../models/user")

const registerUser = async(req, res) =>{
    try{
        const { name, email, password, age} = req.body

if(!name||!email||!password||!age){
    //return res.status(400).json({
      //  success:false,
        message:"all field must be fill"
   // })
}

        const existinguser=await User.findOne({email})
        console.log(existinguser)
            if(existinguser){
                return res.status(409).json({
                    success:false,
                    message:"already user exists",
                    data:email
                })
            }
        

        const data = new User({
            name,
            email,
            password,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}



const loginUser=async(req,res)=>{
    try{
        const {email,password}=req.body
        if(!user){
            return res.status(400).json({
                success:false,
                message:"user not found"
            })
        }

        if(user.password!=password){
            return res.status(400).json({
                success:false,
                message:"pwd not correct"
            })
        }
    }
    catch(error){
        console.log(error.response)
    }

}



module.exports = {registerUser}