import aboutService from "../service/aboutService.js";
import express from "express";
const router = express.Router();

router.get("/", async (req, res) => {
    try{
        const aboutRes = await aboutService.getAbout();
        res.json(aboutRes);
    }
    catch(err){
        res.status(500).json({ error: err.message });
    }

});


export default router;