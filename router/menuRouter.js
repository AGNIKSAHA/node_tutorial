const express = require("express");
const router = express.Router();

const menu = require('./../models/menu');

router.post('/', async (req, res) => {

    try {
        const data = req.body;
        const newMenu = new menu(data);
        // save
        const response = await newMenu.save();
        console.log('data save...');
        res.status(200).json(response);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
        console.log(err);
    }

})

router.get('/', async (req, res) => {
    try {
        const data = await menu.find();
        console.log('data fetched');
        res.status(200).json(data);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: "Internal server error" });
    }
})

router.get("/:tastes", async (req, res) => {
    try {
        const tastes = req.params.tastes;
        if (tastes == "sweet" || tastes == "spicy" || tastes == "sour") {
            const data = await menu.find({ taste: tastes });
            console.log("data send..");
            res.status(200).json(data);
        } else {
            res.status(404).json({ error: "Invalid work type" });
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Internal server error" });
    }
});

module.exports=router;
