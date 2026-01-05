import React, {useState, useEffect} from 'react';
import ExerciseTable from '../components/ExerciseTable';

const RetrievePage = () => {
    const [exercises, setExercises] = useState([]);

    useEffect(() => {
        fetchExercises();
    }, []);

    const fetchExercises = async () => {
        const res = await fetch('/exercises');
        const data = await res.json();
        setExercises(data);
    };

    const handleDelete = async (id) => {
        const res = await fetch(`/exercises/${id}`, {method: 'DELETE'});
        setExercises(exercises.filter(ex => ex._id !==id))
    }

    return (
        <div>
            <h2>Exercise Table</h2>
            <ExerciseTable exercises={exercises} onDelete={handleDelete}/>
        </div>
    );
};

export default RetrievePage;