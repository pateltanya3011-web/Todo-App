import mongoose from "mongoose";

const taskschema = new mongoose.Schema({task: {

type: String,
required:[true, "task should be there"]

    
}})

const taskmodel = mongoose.model("task", taskschema)

export default taskmodel;