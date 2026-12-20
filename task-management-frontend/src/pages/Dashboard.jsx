import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import "./Dashboard.css";

function Dashboard() {

    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("ALL");

    const navigate = useNavigate();

    const fetchTasks = async () => {
        try {
            const response = await api.get("/tasks");

            setTasks(
                Array.isArray(response.data)
                    ? response.data
                    : response.data.content || []
            );

            setError("");

        } catch (error) {
            console.error("Fetch Tasks Error:", error);
            setError("Unable to load tasks.");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleSubmit = async (taskData) => {
        try {
            if (editingTask) {
                await api.put(`/tasks/${editingTask.id}`, taskData);
                alert("Task updated successfully!");
            } else {
                await api.post("/tasks", taskData);
                alert("Task created successfully!");
            }

            setEditingTask(null);
            await fetchTasks();

        } catch (error) {
            console.error("Task Save Error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to save task."
            );
        }
    };

    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            await api.delete(`/tasks/${id}`);

            await fetchTasks();

            alert("Task deleted successfully!");

        } catch (error) {
            console.error("Delete Error:", error);
            alert("Unable to delete task.");
        }
    };

    const handleStatusChange = async (id, status) => {
        try {
            await api.patch(`/tasks/${id}/status`, { status });

            await fetchTasks();

        } catch (error) {
            console.error("Status Update Error:", error);
            alert("Unable to update task status.");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        task => task.status === "PENDING"
    ).length;

    const progressTasks = tasks.filter(
        task => task.status === "IN_PROGRESS"
    ).length;

    const completedTasks = tasks.filter(
        task => task.status === "COMPLETED"
    ).length;

    const completion = totalTasks
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    const filteredTasks = tasks.filter(task => {

        const matchesSearch = task.title
            ?.toLowerCase()
            .includes(search.toLowerCase());

        const matchesFilter =
            filter === "ALL" || task.status === filter;

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="app-layout">

            {/* SIDEBAR */}

            <aside className="sidebar">

                <div className="brand">
                    <span className="brand-icon">✓</span>
                    <h2>TaskFlow</h2>
                </div>

                <p className="sidebar-label">WORKSPACE</p>

                <nav className="sidebar-nav">

                    <button
                        className={filter === "ALL" ? "nav-item active" : "nav-item"}
                        onClick={() => setFilter("ALL")}
                    >
                        <span>▦</span> Dashboard
                    </button>

                    <button
                        className={filter === "PENDING" ? "nav-item active" : "nav-item"}
                        onClick={() => setFilter("PENDING")}
                    >
                        <span>◷</span> Pending Tasks
                    </button>

                    <button
                        className={filter === "IN_PROGRESS" ? "nav-item active" : "nav-item"}
                        onClick={() => setFilter("IN_PROGRESS")}
                    >
                        <span>↻</span> In Progress
                    </button>

                    <button
                        className={filter === "COMPLETED" ? "nav-item active" : "nav-item"}
                        onClick={() => setFilter("COMPLETED")}
                    >
                        <span>✓</span> Completed
                    </button>

                </nav>

                <div className="sidebar-bottom">

                    <div className="sidebar-tip">
                        <span>💡</span>
                        <h4>Stay Productive!</h4>
                        <p>Small progress every day leads to big results.</p>
                    </div>

                    <button className="logout-btn" onClick={handleLogout}>
                        ⇥ Logout
                    </button>

                </div>

            </aside>

            {/* MAIN CONTENT */}

            <main className="main-content">

                <header className="topbar">

                    <div>
                        <p className="topbar-subtitle">YOUR WORKSPACE</p>
                        <h2>My Dashboard</h2>
                    </div>

                    <div className="profile-area">
                        <div className="profile-avatar">N</div>
                        <div>
                            <strong>My Account</strong>
                            <p>Task Manager</p>
                        </div>
                    </div>

                </header>

                {/* WELCOME SECTION */}

                <section className="welcome-section">

                    <div>
                        <h1>Welcome Back! 👋</h1>
                        <p>Organize your work and achieve your goals.</p>
                    </div>

                    <button
                        className="primary-btn"
                        onClick={() => {
                            setEditingTask(null);
                            document.getElementById("create-task")
                                ?.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        + Create New Task
                    </button>

                </section>

                {/* STATISTICS */}

                <section className="stats-grid">

                    <div className="stat-card">
                        <div className="stat-icon purple">▦</div>
                        <p>Total Tasks</p>
                        <h2>{totalTasks}</h2>
                        <span>All your tasks</span>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">◷</div>
                        <p>Pending Tasks</p>
                        <h2>{pendingTasks}</h2>
                        <span>Waiting to start</span>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon blue">↻</div>
                        <p>In Progress</p>
                        <h2>{progressTasks}</h2>
                        <span>Currently working</span>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">✓</div>
                        <p>Completed</p>
                        <h2>{completedTasks}</h2>
                        <span>Successfully finished</span>
                    </div>

                </section>

                {/* PROGRESS */}

                <section className="progress-card">

                    <div className="progress-heading">
                        <div>
                            <h3>Overall Progress</h3>
                            <p>Track your task completion</p>
                        </div>

                        <strong>{completion}%</strong>
                    </div>

                    <div className="progress-track">
                        <div
                            className="progress-fill"
                            style={{ width: `${completion}%` }}
                        ></div>
                    </div>

                    <p className="progress-caption">
                        {completedTasks} out of {totalTasks} tasks completed
                    </p>

                </section>

                {/* CREATE TASK */}

                <section id="create-task" className="form-section">

                    <TaskForm
                        onSubmit={handleSubmit}
                        editingTask={editingTask}
                        onCancel={() => setEditingTask(null)}
                    />

                </section>

                {/* TASK LIST */}

                <section className="tasks-section">

                    <div className="section-heading">
                        <div>
                            <h2>My Tasks</h2>
                            <p>Manage and track your daily activities.</p>
                        </div>
                    </div>

                    <div className="task-toolbar">

                        <input
                            type="text"
                            placeholder="🔍  Search tasks..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <span>{filteredTasks.length} tasks</span>

                    </div>

                    {error && <p className="error-message">{error}</p>}

                    <TaskList
                        tasks={filteredTasks}
                        onEdit={setEditingTask}
                        onDelete={handleDelete}
                        onStatusChange={handleStatusChange}
                    />

                </section>

                <footer className="dashboard-footer">
                    Made with ❤️ | TaskFlow Task Management System
                </footer>

            </main>

        </div>
    );
}

export default Dashboard;