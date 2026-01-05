// Get the mongoose object
import mongoose from 'mongoose';
import 'dotenv/config';

let connection = undefined;

/**
 * This function connects to the MongoDB server.
 */
async function connect(){
    try{
        await mongoose.connect(process.env.MONGODB_CONNECT_STRING);
        connection = mongoose.connection;
        console.log("Successfully connected to MongoDB using Mongoose!");
    } catch(err){
        console.log(err);
        throw Error(`Could not connect to MongoDB ${err.message}`)
    }
}

const exerciseSchema = new mongoose.Schema({
        name: {type: String, required: true},
        reps: {type: Number, required: true},
        weight: {type: Number, required: true},
        unit: {type: String, required: true},
        date: {type: Date, default: Date.now}},
        // ensuring collection name is exercises
        {collection: 'exercises'}
);

const exercises = mongoose.model("exercises", exerciseSchema)

async function createExercise(data){
        const exercise = new exercises(data);
        return await exercise.save();
}

async function getAllExercises(){
    const docs = await exercises.find({}).exec()
    return docs.map(monDoc => monDoc.toObject());
}

async function getExerciseByID(id){
    const doc = await exercises.findById(id).exec()
    // if no exercise found return null for controller
    return doc ? doc.toObject() : null;
}

async function updateExercise(id, data){
    const changeExercise = await exercises.findByIdAndUpdate(id, data, {new: true,}).exec();
    // if no exercise exists return null for controller
    if (!changeExercise) return null;
    return changeExercise.toObject();
}

async function deleteExercise(id){
    const deleteStatus = await exercises.deleteOne({_id: id}).exec();
    return deleteStatus.deletedCount;
}

export { connect, createExercise, getAllExercises, getExerciseByID, updateExercise, deleteExercise };
