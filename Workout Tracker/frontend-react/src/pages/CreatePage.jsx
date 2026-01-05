import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreatePage = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        reps: "",
        weight: "",
        unit: "kgs",
        date: ""
    });

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev => ({...prev, [name]: value}))
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newExercise = {
            ...formData,
        reps: Number(formData.reps),
        weight: Number(formData.weight)
        };
        
        // if no entered date send nothing so it can default to current date
        if (!formData.date) {
            delete newExercise.date;
        }

        const res = await fetch('/exercises', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(newExercise)
        });

        if (res.status === 201) {
            alert('Exercise created successfully!');
            navigate('/');
        } else {
            alert('Failed to create exercise.');
            navigate('/');
        }
    };

    return (
        <div>
            <h2>Create Exercise</h2>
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
                        Date: <input type="date" name="date" value={formData.date} onChange={handleChange}/>
                    </label>
                </p>
                <button type="submit">Create Exercise</button>
            </form>
        </div>
    );
};

export default CreatePage;