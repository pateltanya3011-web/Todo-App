import app from "./src/app.js"
import connectdb from "./src/db/db.js"

app.listen(3000 , ()=>{
    console.log("server connected at port 3000")
})

connectdb();