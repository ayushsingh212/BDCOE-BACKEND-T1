import mongoose from "mongoose"













export const connectDB = async()=>{

try {
   const connectString =   await mongoose.connect(`${process.env.DB_URL}/${process.env.DB_NAME}`)

  console.log("Database Connected successfully with host",connectString.connection.host )

} catch (error) {
  

  console.log("Something went wrong while connecting the database")


}


}