import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const {DB_NAME,DB_USER,DB_PASS,DB_HOST} = process.env

const sequelize = new Sequelize(
   DB_NAME,
   DB_USER,
   DB_PASS,
   {
    host: DB_HOST,
    dialect: "mysql",
    logging: false,
   }
);

export default sequelize;

console.log("DB_USER:", process.env.DB_USER);
console.log("DB_PASSWORD:", process.env.DB_PASS);
console.log("DB_NAME:", process.env.DB_NAME);