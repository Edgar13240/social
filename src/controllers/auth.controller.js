import authService from "../services/auth.service.js"

class AuthController {
    async signup(req,res){
        const result = await authService.signup(req.body);
        return res.status(result.status).json(result);
    };
    async login(req,res){
        const result = await authService.login(req.body);
        return res.status(result.status).json(result);
    };
    async getUser(req,res){
        const result = await authService.getUser(req.user);
        return res.status(200).json(result);
    };
    async updateUsername (req, res){
        const result = await authService.updateUsername(req.user, req.body);
        return res.status(result.status).json(result);
    };
    async togglePrivacy(req,res){
        const result = await authService.togglePrivacy(req.user);
        return res.status(200).json(result);
    };
    async followers(req,res){
        const result = await authService.followers(req.user);
        return res.status(200).json(result);
    };
    async followings(req,res){
        const result = await authService.followings(req.user);
        return res.status(200).json(result);
    };
    async posts(req,res){
        const result = await authService.posts(req.user);
        return res.status(200).json(result);
    };
}

export default new AuthController();