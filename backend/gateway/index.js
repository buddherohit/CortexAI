import express from "express";
import dotenv from "dotenv";
import proxy from "express-http-proxy"
import cors from "cors"
import cookieParser from "cookie-parser";
dotenv.config();
const app = express();
const PORT = process.env.PORT 
app.use(cors({
    origin:process.env.FRONTENE_URL,
    credentials:true,
}))

app.use(cookieParser())
app.use("/auth",proxy(process.env.AUTH_SERVICE))
app.get("/", (req, res) => {
  res.json({message: "hello from gateway"});
});

app.listen(PORT, () => {
  console.log(`gateway is running on port ${PORT}`);
});