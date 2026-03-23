import express from "express";
import taskmodel from "./models/taskscheam.js";
import cors from "cors";



const app = express();

app.use(express.json())

app.use(cors())

app.post("/add",async(req , res)=>{
    const data= req.body
     await taskmodel.create({
        task: data.task
     })
     console.log("task is added")
     res.status(201).json({
        message:"task added"

     })

})
 
app.get("/show", async(req,res)=>{
   const tasks = await  taskmodel.find();

   res.status(200).json({
    tasks:tasks,
    message:"task fteched suceesfully"

   })


})
export default app;
