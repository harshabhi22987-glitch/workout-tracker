const db = require('../db')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
async function handleusersignin(req,res)
{
    try
    {
   const {email,password} = req.body
   if(!email||!password)
   {
    return res.status(400).json({
        error:"Email and password are required",
    })
   }
    const user = await db.user.findUnique({
      where:{email},
    })
    if(!user)
    {
        return res.status(401).json({
            error:"Invalid Username or password",
        })
    }
     const isMatch = await bcrypt.compare(password, user.password);
     if(!isMatch)
     {
         return res.status(401).json({
                error: "Invalid Username or password"
            });
     }
  const token = jwt.sign({
    id: user.id,
    email: user.email,
  },
  process.env.JWT_SECRET,
  {
    expiresIn: '1d'
  }
);
return res.status(200).json({
    message:"Login Successfull",
    token: token
});
}
catch(error)
{
    console.error("Signin error:",error);
    return res.status(500).json({
        error:"Internal server error"
    })
}
   
}
async function handleusersignup(req,res)
{
    const{name,email,password} = req.body;
    try
    {
    if(!name||!email||!password)
    {
        return res.status(400).json({
            error:"Email and Password are required"
        })
    }
     const Match = await db.user.findUnique({
        where:{email},
     })
     if(Match)
    {
        return res.status(409).json({
            error: "User already exist"
        })
    }
    else
    {
         const hash = await bcrypt.hash(password,10);
        await db.user.create({
           data:
           {
            name,
            email,
            password:hash
           }
        })
    }
}
   
catch(error)
{
    console.error("Signup error",error);
    return res.status(500).json({
      error:"Internal server error"
    })
}
return res.status(201).json({
    message: "Account created successfully"
});
}
module.exports = {
    handleusersignin,
    handleusersignup,
}