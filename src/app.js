import cookieParser from "cookie-parser"
import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import allRoutes from "./routes/index.js"
dotenv.config()

const app = express()

app.use(cors({
  origin:process.env.origin,
  credentials:true
}))

app.use(express.json({
  limit: "1mb"
}))
app.use(express.urlencoded({
  limit: "1mb",
  extended: true
}))
app.use(express.static("public")) 

app.use(cookieParser())


app.use(allRoutes)

app.use((err,req,res,next)=>{
   const statusCode = err.statusCode || 500
   res.status(statusCode)
   .json({
    success:false,
    message:err.message || "Somethig wrong internally",
    error : err.error || [],
    stack : err.stack || []

  }
   )

})





export default app