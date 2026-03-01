import projectService from '../service/projectService.js';
import authenticate from '../middleware/authMiddleware.js';
import aboutService from '../service/aboutService.js';
import jobsService from '../service/jobsService.js';
import skillsService from '../service/skillsService.js';
import contactService from '../service/contactService.js';
import upload from '../service/upload.js';
import express from 'express';
import Project from '../model/Project.js';

const router = express.Router();

router.post("/project",upload.single('img'), authenticate, async (req, res) => {
    try {

        const savedProject = await projectService.createProject(req.body,req.file);
        res.status(201).json(savedProject);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.put("/project/:id",upload.single('img'), authenticate, async (req, res) => {
    try {
        const project = await projectService.updateProject(req.params.id, req.body, req.file);
        if (!project) {
            return res.status(404).json({ error: "Project not found" });
        }
        res.json(project);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }   
});


router.delete("/project/:id", authenticate, async (req, res) => {
    try {
        const project = await projectService.deleteProject(req.params.id);
        if (!project) {
            return res.status(404).json({ error: "Project not found" });
        }
        res.json({ message: "Project deleted successfully" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.post("/skill",authenticate, async (req, res) => {
    try{
        const skill = await skillsService.createSkill(req.body);
        res.status(201).json(skill);
    }
    catch(err){
        res.status(400).json({ error: err.message });
    }

});
router.delete("/skill/:id", authenticate, async (req, res) => {
    try {
        const skill = await skillsService.deleteSkill(req.params.id);
        if (!skill) {
            return res.status(404).json({ error: "Skill not found" });
        }
        res.json({ message: "Skill deleted successfully" });
    }
    catch(err){
        res.status(400).json({ error: err.message });
    }
});

router.put("/about", authenticate, async (req, res) => {
    try {
        const about = await aboutService.updateAbout(req.body);
        res.json(about);
    }
    catch(err){
        res.status(400).json({ error: err.message });
    }
});

router.post("/jobs", authenticate, async (req, res) => {
    try {
        const job = await jobsService.createJob(req.body);
        res.status(201).json(job);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.delete("/jobs/:id", authenticate, async (req, res) => {
    try {
        const job = await jobsService.deleteJob(req.params.id);
        if (!job) {
            return res.status(404).json({ error: "Job not found" });
        }
    }
    catch(err){
        res.status(400).json({ error: err.message });
    }
});

router.put("/jobs/:id", authenticate, async (req, res) => {
    try {
        const job = await jobsService.updateJob(req.params.id, req.body);
        if (!job) {
            return res.status(404).json({ error: "Job not found" });
        }
        res.json(job);
    }
    catch(err){
        res.status(400).json({ error: err.message });
    }
});

router.post("/contact", authenticate, async (req, res) => {
    try {
        const contact = await contactService.createContact(req.body);
        res.status(201).json(contact);
    }
    catch(err){
        res.status(400).json({ error: err.message });
    }
});

router.delete("/contact/:id", authenticate, async (req, res) => {
    try {
        const contact = await contactService.deleteContact(req.params.id);
        if (!contact) {
            return res.status(404).json({ error: "Contact not found" });
        }
        res.json({ message: "Contact deleted successfully" });
    }
    catch(err){
        res.status(400).json({ error: err.message });
    }
});

router.put("/contact/:id", authenticate, async (req, res) => {
    try {
        const contact = await contactService.updateContact(req.params.id, req.body);
        if(!contact){
            return res.status(404).json({ error: "Contact not found" });
        }
        res.json(contact);
    }
    catch(err){
        res.status(400).json({ error: err.message });
    }
});



export default router;