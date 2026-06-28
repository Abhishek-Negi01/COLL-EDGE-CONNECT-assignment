import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/taskService";

function App() {
  const [tasks, setTasks] = useState([]);

  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data.tasks);
    } catch (error) {
      console.log(error);
    }
  };

  const saveTask = async (taskData) => {
    try {
      if (editingTask) {
        await updateTask(editingTask._id, taskData);
        setEditingTask(null);
      } else {
        await createTask(taskData);
      }

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleStatusChange = async (id, currentStatus) => {
    try {
      const nextStatus =
        currentStatus === "Pending"
          ? "In Progress"
          : currentStatus === "In Progress"
            ? "Completed"
            : "Pending";

      const task = tasks.find((t) => t._id === id);

      await updateTask(id, {
        title: task.title,
        description: task.description,
        status: nextStatus,
      });

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-r from-indigo-900 via-slate-900 to-black p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center text-white mb-2">
          Task Tracker
        </h1>

        <p className="text-center text-gray-300 mb-10">
          Manage your daily tasks efficiently
        </p>

        <TaskForm
          onAddTask={saveTask}
          editingTask={editingTask}
          setEditingTask={setEditingTask}
        />

        <TaskList
          tasks={tasks}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onStatusChange={handleStatusChange}
        />
      </div>
    </div>
  );
}

export default App;
