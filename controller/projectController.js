import projectService from "../service/projectService.js";
import express from "express";
import authenticate from "../middleware/authMiddleware.js";

const router = express.Router();




router.get("/", async (req, res) => {
    try {
        const projects = await projectService.getAllProjects();
        res.json(projects);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const project = await projectService.getProjectById(req.params.id);
        if (!project) {
            return res.status(404).json({ error: "Project not found" });
        }
        res.json(project);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



export default router;