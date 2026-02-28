import express from "express"
import { authRouter, userRouter } from "./modules/index.js";
import { PORT } from "../config/config.service.js";
import { authenticateDB } from "./DB/index.js";
import { globalErrorHandling } from "./common/utils/index.js";
import cors from "cors"
const NODE_ENV ="development"
async function bootstrap() {
  const app = express();
  //convert buffer data
  app.use(cors(),express.json())
  //DB
  await authenticateDB()
  //handle application routing
  app.get("/", (req, res, next) => {res.send("hello")})
  app.use('/auth',authRouter)
  app.use('/user',userRouter)

 
  //express has bulit in handle middle ware
  app.use(globalErrorHandling)

  //invalid routing
  app.use('{/*dummy}',(req,res)=>{
    return res.status(404).json({message:'invalid application routing'})
  })
  app.listen(PORT, () => {console.log(`server is running in port ${PORT} ❤️`)})
}

export default bootstrap