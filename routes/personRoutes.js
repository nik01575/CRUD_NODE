const express = require('express');
const Person = require('../models/personSchema');
const router = express.Router();


router.get('/', async (req,res)=>{
    try {
        let data = await Person.find()
        console.log("Data Fetched")
        res.status(200).json(data)
    } catch (error) {
        console.log(error)
        res.status(500).json({error : "Internal Server Error"})
    }

})
router.get("/:workType", async(req,res)=>{
    try {
        const workType = req.params.workType;

        if(workType=="chief" || workType=="waiter" || workType=="manager"){
            const response = await Person.find({work: workType})
            console.log("Data Fetched")
            res.status(200).json(response)
        }else{
            res.status(404).json({error : "Invalid worktype"})
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({error : "Internal Server Error"})
    }
})
router.post('/', (req,res)=>{
    try {
        //! Assuming the request body contains the person data
        const data = req.body;

        //! Create a new Person document using the mongoose model
        const newPerson = new Person(data)

        //! Save the new person to the data base
        const response = newPerson.save()
        console.log("Data Save")
        res.status(200).json(response)

    } catch (error) {
        console.log(error)
        res.status(500).json({error : "Internal Server Error..."})
    }
})
router.put('/:id', async(req,res)=>{
    try {
        let personId = req.params.id; // Extract the id from the USER
        let updatedPersonData = req.body; // Extract Updated Data
        let response = await Person.findByIdAndUpdate(personId,updatedPersonData,{
            new : true, // return the updated document
            runValidators : true, // run mongoose validations
        })
        if(!response){
            return res.status(404).json({error : "Person Not Found"})
        }
        console.log("Data Updated")
        res.status(200).json(response)
    } catch (error) {
        console.log(error)
        res.status(500).json({error : "Internal Server Error..."})
    }
})
router.delete('/:id', async(req,res)=>{
    try {
        let personId = req.params.id; // Extract the id from the USER
        let response = await Person.findByIdAndDelete(personId)
        if(!response){
            return res.status(404).json({error : "Person Not Found"})
        }
        console.log("Data Updated")
        res.status(200).json(response)
    } catch (error) {
        console.log(error)
        res.status(500).json({error : "Internal Server Error..."})
    }
})


module.exports = router