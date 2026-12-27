const express = require("express")
const router = express.Router()
const { checkauth } = require("../middleware/auth");
const exerciseController = require("../controllers/exercise")
router.post('/exercise',checkauth,exerciseController.createExercise)
router.delete('/exercise/:id',checkauth,exerciseController.deleteExercise)
router.patch('/exercise/:id',checkauth,exerciseController.UpdateExercise)
router.get('/exercise',checkauth,exerciseController.getAllExercises)
module.exports = router;