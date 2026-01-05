import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exercise-model.mjs';
import { body, validationResult } from "express-validator";

const app = express();
app.use(express.json())

const PORT = process.env.PORT;

// validating with express-validator
const validateExercise = [
    body("name").trim().exists().withMessage("name required").notEmpty(),
    body("reps").trim().exists().withMessage("reps required").isInt({gt: 0}).withMessage("reps must be an integer > 0"),
    body("weight").trim().exists().withMessage("weight required").isInt({min: 0}).withMessage("weight must be an integer >= 0"),
    body("unit").trim().exists().isIn(["kgs", "lbs", "miles"]).withMessage("unit invalid"),
    body("date").optional().trim().custom(value => (
        !value || !isNaN(Date.parse(value)))).withMessage("invalid date")
]

app.post('/exercises', validateExercise, asyncHandler(async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({Error: "Invalid request"});
    }

    const postExercise = await exercises.createExercise(req.body);
    return res.status(201).json(postExercise);
}));

app.get("/exercises", asyncHandler(async (req, res) => {
    const getExercises = await exercises.getAllExercises();
    return res.status(200).json(getExercises);
}));

app.get("/exercises/:_id", asyncHandler(async (req, res) => {
    const getExercise = await exercises.getExerciseByID(req.params._id);

    if (!getExercise) {
        return res.status(404).json({Error: "Not found"});
    }

    return res.status(200).json(getExercise);
}));

app.put("/exercises/:_id", validateExercise, asyncHandler(async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({Error: "Invalid request"});
    }

    const updatedExercise = await exercises.updateExercise(req.params._id, req.body);

    if (!updatedExercise) {
        return res.status(404).json({Error: "Not found"});
    }

    return res.status(200).json(updatedExercise)
}));

app.delete("/exercises/:_id", asyncHandler(async (req, res) => {
    const deletedCount = await exercises.deleteExercise(req.params._id);

    if (deletedCount === 0) {
        return res.status(404).json({Error: "Not found"});
    }

    return res.sendStatus(204);
}));

app.listen(PORT, async () => {
    await exercises.connect(false)
    console.log(`Server listening on port ${PORT}...`);
});

