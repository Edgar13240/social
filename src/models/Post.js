import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Post = sequelize.define("Post", {
    content: { type: DataTypes.STRING, allowNull: false }
});

User.hasMany(Post, { as: "posts", foreignKey: "userId" });
Post.belongsTo(User);

export default Post;
