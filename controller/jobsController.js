import jobsService from "../service/jobsService.js";
import express from "express";
const router = express.Router();

router.get("/", async (req, res) => {
    try{
        const jobsRes = await jobsService.getAllJobs();
        res.json(jobsRes);
    }
    catch(err){
        res.status(500).json({ error: err.message });
    }
});

router.get("/:id", async (req, res) => {
    try{
        const job = await jobsService.getJobById(req.params.id);
        if (!job) {
            return res.status(404).json({ error: "Job not found" });
        }
    }
    catch(err){
        res.status(500).json({ error: err.message });
    }
});



export default router;