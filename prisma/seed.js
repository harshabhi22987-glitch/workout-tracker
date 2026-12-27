const db = require('../db')
const exercises = [
  {
    name: "Bench Press",
    description: "Barbell chest press on a flat bench",
    category: "STRENGTH",
    muscleGroup: "Chest",
  },
  {
    name: "Push-ups",
    description: "Bodyweight push exercise for chest and triceps",
    category: "STRENGTH",
    muscleGroup: "Chest",
  },
  {
    name: "Pull-ups",
    description: "Bodyweight vertical pulling exercise for upper back",
    category: "STRENGTH",
    muscleGroup: "Back",
  },
  {
    name: "Deadlift",
    description: "Compound barbell lift targeting back, glutes, and hamstrings",
    category: "STRENGTH",
    muscleGroup: "Back",
  },
  {
    name: "Barbell Squat",
    description: "Compound lower-body lift for quads and glutes",
    category: "STRENGTH",
    muscleGroup: "Legs",
  },
  {
    name: "Overhead Shoulder Press",
    description: "Vertical press for shoulders and triceps",
    category: "STRENGTH",
    muscleGroup: "Shoulders",
  },
  {
    name: "Bicep Curl",
    description: "Dumbbell or barbell curl isolating the biceps",
    category: "STRENGTH",
    muscleGroup: "Arms",
  },
  {
    name: "Plank",
    description: "Isometric core stability hold",
    category: "STRENGTH",
    muscleGroup: "Core",
  },
  {
    name: "Treadmill Running",
    description: "Cardio running session on treadmill",
    category: "CARDIO",
    muscleGroup: "Full Body",
  },
  {
    name: "Cycling",
    description: "Stationary or outdoor cycling for cardiovascular endurance",
    category: "CARDIO",
    muscleGroup: "Legs",
  },
  {
    name: "Hamstring Stretch",
    description: "Static stretch to improve leg flexibility",
    category: "FLEXIBILITY",
    muscleGroup: "Legs",
  },
];
async function seedExercises()
{
    try
    {
   await db.exercise.createMany(
    {
       data : exercises,
       skipDuplicates:true,
    }
   );
   console.log("Exercises seeded!");
}
catch(error)
{
    console.log("Error:",error);
}
finally
{
    await db.$disconnect();
}
}
seedExercises()