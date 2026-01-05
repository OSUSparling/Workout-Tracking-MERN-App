import React from 'react';
import {useNavigate} from 'react-router-dom';
import {FaEdit, FaTrash} from 'react-icons/fa'

const ExerciseRow = ({exercise, onDelete}) => {
    const navigate = useNavigate();

    const handleEdit = () => {
        navigate(`/edit/${exercise._id}`, {state: exercise});
    };

    const handleDelete = async () => {
        await onDelete(exercise._id)
    };

    return (
        <tr>
            <td>{exercise.name}</td>
            <td>{exercise.reps}</td>
            <td>{exercise.weight}</td>
            <td>{exercise.unit}</td>
            <td>{exercise.date?.split('T')[0]}</td>
            <td>
                <FaEdit onClick={handleEdit} style={{ cursor: 'pointer', marginRight: '10px'}}/>
                <FaTrash onClick={handleDelete} style={{ cursor: 'pointer', color: 'red'}}/>
            </td>
        </tr>
    );
};

export default ExerciseRow;