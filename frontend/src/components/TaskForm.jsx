import { useEffect, useState } from "react";

function TaskForm({ onAddTask, editingTask, setEditingTask }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
  });

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description,
        status: editingTask.status,
      });
    }
  }, [editingTask]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Task title is required.");
      return;
    }

    onAddTask(formData);

    setFormData({
      title: "",
      description: "",
      status: "Pending",
    });
  };

  const handleCancel = () => {
    setFormData({
      title: "",
      description: "",
      status: "Pending",
    });

    setEditingTask(null);
  };

  return (
    <div className="w-full mb-10">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-700 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-md sm:p-8">
        <h2 className="mb-2 text-3xl font-bold text-white">
          {editingTask ? "Update Task" : "Create New Task"}
        </h2>

        <p className="mb-8 text-slate-400">
          Add a new task and manage your daily workflow.
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {/* Title */}
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Task Title
            </label>

            <input
              type="text"
              name="title"
              placeholder="Enter task title"
              value={formData.title}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 transition duration-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Description
            </label>

            <textarea
              rows="5"
              name="description"
              placeholder="Write task description..."
              value={formData.description}
              onChange={handleChange}
              className="w-full resize-none rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 transition duration-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Status */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full cursor-pointer rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white transition duration-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option className="bg-slate-900" value="Pending">
                Pending
              </option>

              <option className="bg-slate-900" value="In Progress">
                In Progress
              </option>

              <option className="bg-slate-900" value="Completed">
                Completed
              </option>
            </select>
          </div>

          {/* Button */}
          <div className="flex items-end">
            <div className="flex gap-4">
              <button
                type="submit"
                className="mt-4 w-full rounded-xl bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-indigo-500/40 active:scale -95"
              >
                {editingTask ? "Update Task" : "Add Task"}
              </button>

              {editingTask && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="mt-3 w-full cursor-pointer rounded-xl border border-slate-600 bg-slate-800 py-3 text-white transition-all duration-300 hover:bg-slate-700"
                >
                  Cancel Editing
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
