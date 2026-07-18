import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import router from "./routes/auth.route.js";

dotenv.config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT 

app.use("/", router);
app.get("/", (req, res) => {
  res.json({message: "hello from auth"});
});

app.listen(PORT, () => {
  console.log(`auth is running on port ${PORT}`);
  connectDb();
});
