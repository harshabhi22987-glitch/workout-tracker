const express = require("express")
const app = express()
const dotenv = require('dotenv/config')
app.use(express.json())
const PORT = 8000;
app.get("/",(req,res)=>
{
    return res.json({
        status: "success",
        message: "Workout Tracker app started successfully"
    })
})
const workoutRoutes = require('./routes/workout')
app.use('/api',workoutRoutes)
const exerciseRoutes = require('./routes/exercise')
app.use('/api',exerciseRoutes)
const userRoutes = require('./routes/user')
app.use('/api',userRoutes)
const workoutexerciseRoutes = require('./routes/workoutexercise')
app.use('/api', workoutexerciseRoutes)
if (require.main === module) {
    app.listen(PORT, () => console.log("Server Started on " + PORT))
}

module.exports = app;
// app.listen(PORT,()=>console.log("Server Started on "+ PORT))
