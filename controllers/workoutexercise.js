const db = require("../db");
async function addExerciseToWorkout(req,res)
{
    try
    {
    const{workoutId,exerciseId,sets,reps,weight} = req.body;
    if(!workoutId || !exerciseId || !sets || !reps)
    {
        return res.status(400).json({
            message: "Information is Required to add to exercise"
        })
    }
    if(!Number.isInteger(sets)||sets<=0)
    {
        return res.status(400).json({
            message: "Incorrect Sets Value",
        })
    }
    if(!Number.isInteger(reps)||reps<=0)
    {
        return res.status(400).json({
            message: "Incorrect Reps Value",
        })
    }
    if (!Number.isInteger(workoutId) || workoutId <= 0 ||
    !Number.isInteger(exerciseId) || exerciseId <= 0) 
   {
    return res.status(400).json({
        message: "Invalid Workout or Exercise ID"
    });
   }
    const check1 = await db.exercise.findUnique({
        where:{id:exerciseId,
            userId: req.user.id,
        }
    })
    const check2 =  await db.workout.findUnique({
        where:{id:workoutId,
            userId: req.user.id,
        }
    })
    if(!check1 || !check2)
    {
        return res.status(404).json({
            message: "Exercise or Workout not Found"
        })
    }
    const addExercise = await db.workoutExercise.create({
        data:
        {
            workoutId,
            exerciseId,
            sets,
            reps,
            weight,
        }
    })
    return res.status(201).json({
        message: "Exercise Added to Workout Successfully",
        workoutExercise: addExercise
    })
    }
 catch(error)
 {
    console.error("Couldn't Add Exercise to Workout",error)
    return res.status(500).json({
        message: "Internal Server Error"
    })
 }
}
async function deleteExerciseFromWorkout(req,res)
{
    try
    {
    const{workoutId,exerciseId} = req.body;
    if(!workoutId || !exerciseId)
    {
        return res.status(400).json({
            message: "Information is Required to add to exercise"
        })
    }
    if (!Number.isInteger(workoutId) || workoutId <= 0 ||
    !Number.isInteger(exerciseId) || exerciseId <= 0) 
    {
    return res.status(400).json({
        message: "Invalid Workout or Exercise ID"
    });
    }
    const check1 = await db.exercise.findUnique({
        where:{id:exerciseId,
            userId: req.user.id,
        }
    })
     const check2 =  await db.workout.findUnique({
        where:{id:workoutId,
            userId: req.user.id,
        }
    })
     if(!check1 || !check2)
    {
        return res.status(404).json({
            message: "Exercise or Workout not Found"
        })
    }
   const deleteExercise = await db.workoutExercise.deleteMany({
    where:{
        workoutId,
        exerciseId,
    }
   })
   if (deleteExercise.count === 0) {
    return res.status(404).json({
        message: "Exercise not found in this Workout"
    });
}
   return res.status(200).json({
        message: "Exercise Removed Successfully",
        workoutExercise: deleteExercise
    })
}
catch(error)
 {
    console.error("Couldn't Delete Exercise From Workout",error)
    return res.status(500).json({
        message: "Internal Server Error"
    })
 }
} async function updateExerciseInWorkout(req,res)
{
    try
    {
        const{workoutId,exerciseId,sets,reps,weight} = req.body;
        if(!workoutId || !exerciseId)
         {
        return res.status(400).json({
            message: "Cant find the Right Exercise"
        })
         }
         if (!Number.isInteger(workoutId) || workoutId <= 0 ||
          !Number.isInteger(exerciseId) || exerciseId <= 0) 
        {
          return res.status(400).json({
          message: "Invalid Workout or Exercise ID"
         });
        }
        if(sets=== undefined && reps===undefined && weight===undefined)
        {
        return res.status(400).json({
            message: "Cant Update"
        })
        }
         if ((!Number.isInteger(sets) || sets<=0) && sets!=undefined)
        {
          return res.status(400).json({
          message: "Invalid Value to Update Sets"
         });
        }
         if ((!Number.isInteger(reps) || reps<=0) && reps!=undefined)
        {
          return res.status(400).json({
          message: "Invalid Values to Update reps"
         });
        }
         if (weight!=undefined && (typeof weight != "number" || weight<0 || !Number.isFinite(weight) ))
        {
          return res.status(400).json({
          message: "Invalid Values to Update  Weights"
         });
        }
        const check1 = await db.exercise.findUnique({
        where:{id:exerciseId,
            userId: req.user.id,
        }
    })
    const check2 =  await db.workout.findUnique({
        where:{id:workoutId,
            userId: req.user.id,
        }
    })
       if(!check1 || !check2)
    {
        return res.status(404).json({
            message: "Exercise or Workout not Found"
        })
    }
    const existing = await db.workoutExercise.findFirst({
        where:{
            workoutId,
            exerciseId,
        }
    })
    if(!existing)
    {
        return res.status(404).json({
            message: "Exercise not found in this Workout"
        })
    }
        const updatedData = await db.workoutExercise.update({
            where:
            {
                id:existing.id
            },
            data:
            {
                sets,
                weight,
                reps,
            }
        })
         return res.status(200).json({
        message: "Exercise Updated Successfully",
        workoutExercise: updatedData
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
async function getAllWorkoutExercise(req,res)
{
    try
    {
        const userId = req.user.id
         const user = await db.workout.findMany({
               where:{ userId: req.user.id}
            })
            const ids = user.map(workout=>workout.id);
            const allWorkoutExercises = await db.workoutExercise.findMany({
                where:{workoutId:
                    {
                        in:ids
                    }
                },
                    include:
                    { 
                        exercise:true,
                    },
            })
            return res.status(200).json({
                message: "All Workouts and Exercises Fetched Successfully",
                workouts: user,
                workoutExercises: allWorkoutExercises
            })
 }
 catch(error)
 {
    console.error("Can't Fetch the Data",error)
    return res.status(500).json({
        message: "Internal Server Error"
    })
 }
}
module.exports = {
    addExerciseToWorkout,
    deleteExerciseFromWorkout,
    updateExerciseInWorkout,
    getAllWorkoutExercise
}

