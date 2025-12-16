import { Router } from "express";
import authController from "../controllers/auth.controller.js";
import { protect } from "../middleware/auth.js";


const router = Router()

// router.post("/signup",(req,res)=> authController.signup(req,res))
// router.post("/login", (req, res) => authController.login(req, res));

router.post("/signup", authController.signup);
router.post("/login", authController.login);

// Protected
router.get("/user", protect, authController.getUser);
router.patch("/user/username", protect, authController.updateUsername);
router.patch("/user/privacy", protect, authController.togglePrivacy);

router.get("/user/followers", protect, authController.followers);
router.get("/user/followings", protect, authController.followings);
router.get("/user/posts", protect, authController.posts);

export default router;

