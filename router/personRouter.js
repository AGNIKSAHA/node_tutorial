const express = require("express");
const router = express.Router();
const person = require('./../models/person');


router.get("/", async (req, res) => {
    try {
        const data = await person.find();
        console.log("data fetched");
        res.status(200).json(data);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Internal server error" });
    }
});

router.post("/", async (req, res) => {
    try {
        const data = req.body;
        const newPerson = new person(data);
        // save
        const response = await newPerson.save();
        console.log("data save...");
        res.status(200).json(response);
    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
        console.log(err);
    }
});

router.post("/Find", async (req, res) => {
    try {
        const data = req.body;
        const result = await person.find(data);
        // save
        // const response=await newPerson.save();
        console.log("data found...");
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
        console.log(err);
    }
});

router.get("/:workType", async (req, res) => {
    try {
        const workType = req.params.workType;
        if (workType == "chef" || workType == "manager" || workType == "waiter") {
            const data = await person.find({ work: workType });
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

//put

router.put('/:id',async(req,res)=>{
    try{
        const personId=req.params.id;
        const updatedPersonData=req.body;

        const response=await person.findByIdAndUpdate(personId,updatedPersonData,{
            new: true,
            runValidators:true,
        });
        if(!response)
        {
            res.status(404).json({error:'person not found'});
        }
        console.log("data update..");
            res.status(200).json(response);

    }
    catch(err){
        console.log(err);
        res.status(500).json({ error: "Internal server error" });
    }
})


//delete
router.delete('/:id',async(req,res)=>{
    try{
        const personId=req.params.id;
        // const updatedPersonData=req.body;

        const response=await person.findByIdAndDelete(personId);
        if(!response)
        {
            res.status(404).json({error:'person not found'});
        }
        console.log("data delete..");
            res.status(200).json({message:'person Delete'});

    }
    catch(err){
        console.log(err);
        res.status(500).json({ error: "Internal server error" });
    }
})


module.exports=router;
