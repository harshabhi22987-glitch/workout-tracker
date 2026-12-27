const db = require("../db");
async function createExercise(req,res)
{
try
{
const {name,description,category,muscleGroup} = req.body
if(!name||!description||!category)
{
    return res.status(400).json({
        error:"All Fields are Required"
    })
}
const duplicate = await db.exercise.findFirst({
    where:{name,
        userId: req.user.id
    }
})
if(duplicate)
{
    return res.status(409).json({
        message: "Exercise already Exists"
    })
}
if (!["CARDIO", "STRENGTH", "FLEXIBILITY"].includes(category)) {
    return res.status(400).json({
        error: "Invalid exercise category"
    });
}
const exercise = await db.exercise.create({
    data:
    {
    name,
    description,
    category,
    muscleGroup,
    userId: req.user.id,
    }
})
return res.status(201).json({
   message:"Exercise successfully created",
   exercise: exercise
 })
}
catch(error)
{
    console.error("Exercsie creation Failed",error)
    return res.status(500).json({
        error:"Internal Server Error",
    })
}
}
 async function deleteExercise(req,res)
 {
    
    try
    {
    const id = Number(req.params.id);
    if(!Number.isInteger(id)||id<=0)
    {
        return res.status(400).json({
            message: "Invalid Id",
        })
    }
    const ex = await db.exercise.findUnique({
        where:{id,
            userId: req.user.id
        }
    })
    if(!ex)
    {
        return res.status(404).json({
            message: "Exercise not found",
        })
    }
    await db.exercise.delete({
        where: {id,
            userId: req.user.id
        }
    })
    return res.status(200).json({
        message:"Exercise Deleted Successfully"
    })
 }
 catch(error)
 {
    console.error("Exercise Deletion Failed",error)
    return res.status(500).json({
        error:"Internal Server Error"
    })
 }
}
async function UpdateExercise(req,res)
{
    try
    {
    const id = Number(req.params.id)
    if(!Number.isInteger(id)||id<=0)
    {
        return res.status(400).json({
            message: "Invalid Id",
        })
    }
    const ex = await db.exercise.findUnique({
        where:{id,
            userId: req.user.id
        }
    })
    if(!ex)
    {
        return res.status(404).json({
            message: "Exercise Not Found",
        })
    }
    const{name,description,category,muscleGroup} = req.body;
    if(!name && !description && !category && !muscleGroup)
    {
        return res.status(400).json({
            message: "Info is required to Update a Exercise",
        })
    }
    if (category && !["CARDIO", "STRENGTH", "FLEXIBILITY"].includes(category)) {
    return res.status(400).json({
        error: "Invalid exercise category"
    });
}

     await db.exercise.update({
        where: {id,
            userId: req.user.id
        },
        data:
        {
        name,
        description,
        category,
        muscleGroup,
        }
     })
     return res.status(200).json({
        message: "Exercise Updated Successfully"
     })
    }
    catch(error)
    {
        console.error("Exercise Couldn't Be Updated",error)
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}
async function getAllExercises(req,res)
{
    try
    {
        const allExercises = await db.exercise.findMany({
          where:
          {
            userId:req.user.id
          },
        })
        return res.status(200).json({
            message :"Exercises Fetched Successfully",
            exercises: allExercises,
        })
    }
    catch(error)
    {
        console.error("Couldn't Fetch Exercises",error)
        return res.status(500).json({
            message: "Internal Server Error",
        })
    }
}
module.exports = {
    createExercise,
    deleteExercise,
    UpdateExercise,
    getAllExercises,
}