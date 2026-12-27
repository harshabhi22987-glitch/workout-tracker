const express = require("express")
const router = express.Router()
const { checkauth } = require("../middleware/auth");
const workoutController = require("../controllers/workout")
router.post('/workouts',checkauth,workoutController.createWorkout);
router.delete('/workouts/:id',checkauth,workoutController.deleteWorkout);
router.patch('/workouts/:id',checkauth,workoutController.UpdateWorkout);
router.get('/workouts',checkauth,workoutController. getallWorkouts);
module.exports = router;