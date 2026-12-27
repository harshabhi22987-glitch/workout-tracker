const db = require("../db");
async function createWorkout(req,res)
{
try
{
    const {title,scheduledAt, comments} = req.body;
if(!title)
{
    return res.status(400).json({
        error:"Title is required"
    });
}
const workout = await db.workout.create({
    data:
    {
    title,
    scheduledAt,
    comments,
    userId: req.user.id
}
})
return res.status(201).json({
    message:"Workout Created Succesfully",
    workout: workout
})
}
catch(error)
{
    console.error("Workout Couldn't be Created",error);
    res.status(500).json({
        error:"Internal Server Error"
    })
}
}

async function deleteWorkout(req,res)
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
    const ex = await db.workout.findUnique({
        where:{id,
            userId: req.user.id
        }
    })
    if(!ex)
    {
        return res.status(404).json({
            message: "Workout not found",
        })
    }
    await db.workout.delete({
        where: {id,
            userId: req.user.id
        }
    })
    return res.status(200).json({
        message:"Workout Deleted Successfully"
    })
 }
 catch(error)
 {
    console.error("Workout Deletion Failed",error)
    return res.status(500).json({
        error:"Internal Server Error"
    })
 }
}
async function UpdateWorkout(req,res)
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
    const workout = await db.workout.findUnique({
        where:{id,
            userId: req.user.id
        }
    })
    if(!workout)
    {
        return res.status(404).json({
            message: "Workout Not Found",
        })
    }
    const{title,scheduledAt,status,comments} = req.body;
    if(!title && !scheduledAt && !status && !comments)
    {
        return res.status(400).json({
            message: "Info is required to Update a Workout",
        })
    }
    if (status && !["PENDING", "COMPLETED", "CANCELLED"].includes(status)) {
    return res.status(400).json({
        error: "Invalid workout status"
    });
}

     await db.workout.update({
        where: {id,
            userId: req.user.id
        },
        data:
        {
        title,
        scheduledAt,
        status,
        comments,
        }
     })
     return res.status(200).json({
        message: "Workout Updated Successfully"
     })
    }
    catch(error)
    {
        console.error("Workout Couldn't Be Updated",error)
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}
async function getallWorkouts(req,res)
{
const id = req.user.id;
try
{
const allWorkouts = await db.workout.findMany({
    where:{
        userId: id},
        orderBy:
        {
            createdAt: "desc"
        }
})
return res.status(200).json({
    message: "Workouts Fetched Successfully",
    workouts: allWorkouts
})
}
catch(error)
{
 
    console.error("Couldn't Fetch Workouts",error);
    res.status(500).json({
        error:"Internal Server Error"
    })
}
}
module.exports =
{
    createWorkout,
    getallWorkouts,
    deleteWorkout,
    UpdateWorkout
}