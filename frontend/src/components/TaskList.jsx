import TaskCard from "./TaskCard";

function TaskList({ tasks, onDelete, onEdit, onStatusChange }) {
  if (tasks.length === 0) {
    return (
      <div className="mt-16 rounded-3xl border border-dashed border-slate-700 p-16 text-center">
        <h2 className="text-3xl font-bold text-white">No Tasks Yet</h2>

        <p className="mt-3 text-slate-400">Add your first task above.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onDelete={onDelete}
          onEdit={onEdit}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}

export default TaskList;
