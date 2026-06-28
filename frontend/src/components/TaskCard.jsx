function TaskCard({ task, onDelete, onEdit, onStatusChange }) {
  const statusStyle = {
    Pending: "bg-yellow-500",
    "In Progress": "bg-blue-500",
    Completed: "bg-green-500",
  };

  const nextStatus = {
    Pending: "In Progress",
    "In Progress": "Completed",
    Completed: "Pending",
  };

  const statusClass = {
    Pending: "bg-yellow-500/20 text-yellow-300 border border-yellow-500",

    "In Progress": "bg-blue-500/20 text-blue-300 border border-blue-500",

    Completed: "bg-green-500/20 text-green-300 border border-green-500",
  };

  return (
    <div className="group rounded-3xl border border-slate-700 bg-slate-900/80 p-6 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500 hover:shadow-indigo-500/20">
      <div className="mb-5 flex items-center justify-between">
        <h2
          className={`text-xl font-bold ${
            task.status === "Completed"
              ? "line-through text-slate-500"
              : "text-white"
          }`}
        >
          {task.title}
        </h2>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass[task.status]}`}
        >
          {task.status}
        </span>
      </div>

      <p className="mb-6 min-h-20 text-slate-300">
        {task.description || "No description provided."}
      </p>

      <div className="mb-6 text-sm text-slate-500">
        Created:
        <br />
        {new Date(task.createdAt).toLocaleString()}
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => onEdit(task)}
          className="flex-1 cursor-pointer rounded-xl bg-indigo-600 py-2 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task._id)}
          className="flex-1 cursor-pointer rounded-xl bg-red-600 py-2 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-700"
        >
          Delete
        </button>

        <button
          onClick={() => onStatusChange(task._id, task.status)}
          className="flex flex-1 cursor-pointer items-center justify-center rounded-xl bg-emerald-600 py-2 font-semibold text-white transition-all duration-300 hover:bg-emerald-700"
        >
          {task.status === "Completed" ? "↺ Reopen" : "✔ Next Status"}
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
