import React from 'react';
import ExerciseRow from './ExerciseRow';

const ExerciseTable = ({exercises, onDelete}) => {
    return (
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Reps</th>
                        <th>Weight</th>
                        <th>Unit</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {exercises.map((ex) => (
                        <ExerciseRow key={ex._id} exercise={ex} onDelete={onDelete}/>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ExerciseTable;