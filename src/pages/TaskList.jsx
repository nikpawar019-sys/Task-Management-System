function TaskList({ tasks, onEdit, onDelete, onStatusChange }) {

    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <div>📋</div>
                <h3>No tasks found</h3>
                <p>Create a task or change your search and filters.</p>
            </div>
        );
    }

    return (

        <div className="task-grid">

            {tasks.map((task) => (

                <div className="task-card" key={task.id}>

                    <div className="task-card-top">

                        <span className={`priority-badge ${task.priority?.toLowerCase()}`}>
                            {task.priority}
                        </span>

                        <span className={`status-badge ${task.status?.toLowerCase()}`}>
                            {task.status?.replace("_", " ")}
                        </span>

                    </div>

                    <h3>{task.title}</h3>

                    <p className="task-description">
                        {task.description || "No description provided."}
                    </p>

                    <div className="task-due-date">
                        📅 Due: {task.dueDate || "Not set"}
                    </div>

                    <div className="task-card-actions">

                        <select
                            value={task.status}
                            onChange={(e) =>
                                onStatusChange(task.id, e.target.value)
                            }
                        >
                            <option value="PENDING">Pending</option>
                            <option value="IN_PROGRESS">In Progress</option>
                            <option value="COMPLETED">Completed</option>
                        </select>

                        <button
                            className="edit-btn"
                            onClick={() => onEdit(task)}
                        >
                            Edit
                        </button>

                        <button
                            className="delete-btn"
                            onClick={() => onDelete(task.id)}
                        >
                            Delete
                        </button>

                    </div>

                </div>

            ))}

        </div>
    );
}

export default TaskList;