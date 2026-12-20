import { useState, useEffect } from "react";

function TaskForm({ onSubmit, editingTask, onCancel }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("MEDIUM");
    const [dueDate, setDueDate] = useState("");

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title || "");
            setDescription(editingTask.description || "");
            setPriority(editingTask.priority || "MEDIUM");
            setDueDate(editingTask.dueDate || "");
        } else {
            setTitle("");
            setDescription("");
            setPriority("MEDIUM");
            setDueDate("");
        }
    }, [editingTask]);

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({
            title,
            description,
            priority,
            status: editingTask?.status || "PENDING",
            dueDate: dueDate || null
        });
    };

    return (

        <div className="task-form">

            <div className="form-heading">
                <div>
                    <h2>{editingTask ? "Update Your Task" : "Create a New Task"}</h2>
                    <p>Fill in the details to organize your work.</p>
                </div>

                <span className="form-icon">✎</span>
            </div>

            <form onSubmit={handleSubmit}>

                <div className="input-group">
                    <label>Task Title</label>

                    <input
                        type="text"
                        placeholder="What needs to be done?"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Description</label>

                    <textarea
                        placeholder="Add some details about your task..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="3"
                    />
                </div>

                <div className="form-row">

                    <div className="input-group">
                        <label>Priority</label>

                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="LOW">Low</option>
                            <option value="MEDIUM">Medium</option>
                            <option value="HIGH">High</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label>Due Date</label>

                        <input
                            type="date"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                        />
                    </div>

                </div>

                <div className="form-actions">

                    <button type="submit" className="primary-btn">
                        {editingTask ? "Update Task" : "+ Add Task"}
                    </button>

                    {editingTask && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>
                    )}

                </div>

            </form>

        </div>
    );
}

export default TaskForm;