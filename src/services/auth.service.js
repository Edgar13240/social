import User from "../models/User.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


class AuthService {
    async signup({name,surname,username,password}){
        if(!name || !surname || !username || !password){
            return { error: "All fields required", status: 400 };
        }

        const exists = await User.findOne({where:{username}});
        if(exists){
            return { error: "Username already taken", status: 400 };
        }
        
          const hash = await bcrypt.hash(data.password,10);
          const user = User.create({name,surname,username,password: hash});
          return user
    }

    async login({username,password}){
        if (!username || !password){
            return { error: "All fields required", status: 400 };
        }
         const user = User.findOne({where:{username}});

        if (!user){
            return { error: "User not found", status: 404 };
        }

        const match = await bcrypt.compare(password,user.password)
        if (!match){
            return { error: "Invalid password", status: 400 };
        }

           const token = generateToken(user.id);

           return { ok: true, token, status: 200 };
        
    }
    async getUser(user){
        return {
            ok:true,
            user:{
                id: user.id,
                name: user.name,
                surname: user.surname,
                username: user.username,
                privacy: user.privacy
            }
        }
    }
     async updateUsername(user, { username, password }) {
        if (!username || !password)
            return { error: "Missing fields", status: 400 };

        const match = await bcrypt.compare(password, user.password);
        if (!match)
            return { error: "Password incorrect", status: 400 };

        const taken = await User.findOne({ where: { username } });
        if (taken)
            return { error: "Username taken", status: 400 };

        user.username = username;
        await user.save();

        return { ok: true, status: 200 };
    }

    async togglePrivacy(user) {
        user.privacy = !user.privacy;
        await user.save();

        return { ok: true, privacy: user.privacy };
    }

    async followers(user) {
        const followers = await user.getFollowers({
            attributes: ["id", "name", "surname", "username"]
        });
        return { ok: true, users: followers };
    }

    async followings(user) {
        const followings = await user.getFollowings({
            attributes: ["id", "name", "surname", "username"]
        });
        return { ok: true, users: followings };
    }

    async posts(user) {
        const posts = await Post.findAll({
            where: { userId: user.id },
            attributes: ["id", "content", "createdAt"]
        });

        return { ok: true, posts };
    }
}

export default new AuthService();

// export const register = async (data) =>{
//     const exists = await User.findOne({where: {username: data.username}});
//     if(exists) throw new Error("User already exists");

    // const hash = await bcrypt.hash(data.password,10);
    // const user = User.create({...data,password:hash});
    // return user
// }

// export const login = async(username,password) =>{
//     const user = await User.findOne({where:{username}})
//     if(!user) throw new Error("user not found")

//     const match = await bcrypt.compare(password,user.password)
//     if(!match) throw new Error("wrong password")

//     const token = jwt.sign(
//         {id:user.id},
//         process.env.JWT_SECRET,
//         {expiresIn:'7d'}
//     )

//     return token
// }