import express,{
    type NextFunction,
    type Request,
    type Response,
} from "express";
import {env} from './env';
import cors from "cors";

const app = express();

app.use(cors({origin: true}));
app.use(express.json({limit: "10mb"}));

app.get("/health", (_req, res)=>{
    res.json({status: "ok"});
})

app.listen(env.port, ()=>{
    console.log("Server is running on port 3001")
})