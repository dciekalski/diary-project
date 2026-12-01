import { useState } from 'react'

const AddEntryModal = ({ setIsAddOpen, setEntries }) => {
    const [formData, setFormData] = useState({
        date: '',
        title: '',
        imageUrl: '',
        text: ''
    })
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.date === '' || formData.title === '' || formData.imageUrl === '' || formData.text  === '') {
        return;
        };
        setEntries((prev) => [...prev, {
            id: Date.now(),
            date: formData.date,
            title: formData.title,
            imageUrl: formData.imageUrl,
            text: formData.text,
        }]);
        setIsAddOpen(false);
    };

    console.log(formData)
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>Date
                    <input name="date" type="date" value={formData.date} onChange={handleChange} />
                </label>
                <label>Title
                    <input name="title" value={formData.title} onChange={handleChange} />
                </label>
                <label> Image
                    <input name="imageUrl" type="url" value={formData.imageUrl} onChange={handleChange} />
                </label>
                <label> Text
                    <textarea name="text" value={formData.text} onChange={handleChange} />
                </label>
                <button type='submit'>Save </button>

            </form>

            <button onClick={() => setIsAddOpen(false)}>Close</button>
        </div >

    );
};
export default AddEntryModal;