import skillsService from "../service/skillsService.js";
import express from "express";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const skills = await skillsService.getAllSkills();
        res.json(skills);
    }
    catch(err){
        res.status(500).json({ error: err.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const skill = await skillsService.getSkillById(req.params.id);
        if (!skill) {
            return res.status(404).json({ error: "Skill not found" });
        }
        res.json(skill);
    }
    catch(err){
        res.status(500).json({ error: err.message });
    }
});
export default router;
