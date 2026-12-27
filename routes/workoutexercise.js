const express = require("express")
const router = express.Router()
const {checkauth} = require('../middleware/auth')
const workoutExerciseControllers = require('../controllers/workoutexercise')
router.post('/workoutexercise',checkauth,workoutExerciseControllers.addExerciseToWorkout)
router.delete('/workoutexercise',checkauth,workoutExerciseControllers.deleteExerciseFromWorkout)
router.patch('/workoutexercise',checkauth,workoutExerciseControllers.updateExerciseInWorkout)
router.get('/workoutexercise',checkauth,workoutExerciseControllers.getAllWorkoutExercise)
module.exports = router
