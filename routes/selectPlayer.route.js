import { Router } from "express";
const router = Router();
import User from "../models/user.js";
router.post('/selectplayer', async (req, res) => {
    try {
        const { name } = req.body || {};   

        if (!name) {
            return res.status(400).send({ message: "Please provide player's name" });
        }

        const trimmedName = name.trim().toLowerCase();

        if (!["shahnawaz","tushar","nishit","jagdish"].includes(trimmedName)) {
            return res.status(401).send({ message: "Player is not among the 4" });
        }

        const user = await User.findOne({ name: trimmedName });
        if (!user) {
            return res.status(404).send({ message: "User not found" });
        }
        const email = user.email;
        return res.status(200).send(user);
    } catch (e) {
        console.error(e);
        return res.status(500).send({ message: "internal server error" });
    }
});

export default router;