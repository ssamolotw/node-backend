import { Router } from "express";

const router = Router()

router.get("/api/test", (req, res) => {
    res.status(418).json({ message: "Hello from API" });
});

router.get("/api/test/:id", (req, res) => {
    const id = req.params.id
    console.log(req.query);
    res.json({ message: "Hello from API", userID: id });
});

router.post('/api/test', (req, res) => {
    const user = req.body;
    const result = {message: "User created "};
    res.status(201).json({...user, ...result })
})

export default router;