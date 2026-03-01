import contactService from "../service/contactService.js";
import express from "express";
const router = express.Router();

router.get("/", async (req, res) => {
    try{
        const contactRes = await contactService.getAllContacts();
        res.json(contactRes);
    }
    catch(err){
        res.status(500).json({ error: err.message });
    }
});

router.get("/:id", async (req, res) => {
    try{
        const contact = await contactService.getContactById(req.params.id);
        if (!contact) {
            return res.status(404).json({ error: "Contact not found" });
        }
        res.json(contact);
    }
    catch(err){
        res.status(500).json({ error: err.message });
    }
});



export default router;