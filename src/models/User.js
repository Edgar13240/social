import { DataTypes } from "sequelize";
import sequelize  from "../config/database.js";


const User = sequelize.define('User', {
  name: { type: DataTypes.STRING, allowNull: false },
  surname: { type: DataTypes.STRING, allowNull: false },
  username: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  privacy: { type: DataTypes.BOOLEAN, defaultValue: false }
})

User.belongsToMany(User, {
    through: "Followers",
    as: "followers",
    foreignKey: "followingId",
});

User.belongsToMany(User, {
    through: "Followers",
    as: "followings",
    foreignKey: "followerId",
});

export default User