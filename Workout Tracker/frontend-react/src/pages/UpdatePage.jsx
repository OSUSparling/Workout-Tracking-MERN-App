import { useState} from 'react';
import {useLocation, useNavigate} from 'react-router-dom';

const UpdatePage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const exercise = location.state;

    const [formData, setFormData] = useState({
        name: exercise.name,
        reps: exercise.reps,
        weight: exercise.weight,
        unit: exercise.unit,
        date: exercise.date?.split('T')[0]
    });

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev => ({...prev, [name]: value}))
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await fetch(`/exercises/${exercise._id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({...formData,
            reps: Number(formData.reps),
            weight: Number(formData.weight)})
        });

        if (res.status === 200) {
            alert('Exercise updated successfully!');
            navigate('/');
        } else {
            alert('Failed to update exercise.');
            navigate('/');
        }
    };

    return (
        <div>
            <h2>Edit Exercise</h2>
            <form onSubmit={handleSubmit}>
                <p>
                    <label>
                        Name: <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </label>
                </p>
                <p>
                    <label>
                        Reps: <input type="number" name="reps" value={formData.reps} onChange={handleChange} required min="1" />
                    </label>
                </p>
                <p>
                    <label>
                         Weight: <input type="number" name="weight" value={formData.weight} onChange={handleChange} required min="0" />
                    </label>
                </p>
                <p>
                    <label>
                        Unit: 
                        <select name="unit" value={formData.unit} onChange={handleChange} required>
                            <option value="kgs">kgs</option>
                            <option value="lbs">lbs</option>
                            <option value="miles">miles</option>
                        </select>
                    </label>
                </p>
                <p>
                    <label>
                        Date: <input type="date" name="date" value={formData.date} onChange={handleChange} required />
                    </label>
                </p>
                <button type="submit">Update Exercise</button>
            </form>
        </div>
    )

}

export default UpdatePage;