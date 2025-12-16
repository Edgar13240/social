import express from "express";
import dotenv from "dotenv";
import authRouter from "./src/routes/auth.routes.js";
import sequelize from "./src/config/database.js";
import cors from 'cors';

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors())


app.use("/auth", authRouter);

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await sequelize.authenticate(); 
    console.log("Database connected");
    await sequelize.sync();   
    app.listen(3000, () => console.log("Server started on port 3000"));
  } catch (err) {
    console.error(err);
  }
};

start()