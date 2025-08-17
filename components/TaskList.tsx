// "use client";

// import { useEffect, useState } from "react";
// import TaskItem from "./TaskItem";

// interface Task {
//   id: string;
//   task: string;
//   completed: boolean;
//   created_at: string;
//   due_date: string | null;
// }

// interface TaskListProps {
//   refresh: number; // triggers re-fetch when parent updates
// }

// export default function TaskList({ refresh }: TaskListProps) {
//   const [tasks, setTasks] = useState<Task[]>([]);
//   const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
//   const [loading, setLoading] = useState(true);
//   const [loadingTaskId, setLoadingTaskId] = useState<string | null>(null);
//   const [message, setMessage] = useState("");

//   const showMessage = (msg: string) => {
//     setMessage(msg);
//     setTimeout(() => setMessage(""), 3000);
//   };

//   const fetchTasks = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch("/api/todos");
//       const data = await res.json();
//       setTasks(data);
//     } catch (error) {
//       console.error("Failed to fetch tasks:", error);
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchTasks();
//   }, [refresh]);

//   const handleDelete = async (id: string) => {
//     setLoadingTaskId(id);
//     try {
//       const res = await fetch(`/api/todos/delete?id=${id}`, {
//         method: "DELETE",
//       });
//       if (!res.ok) throw new Error("Failed to delete task");
//       await fetchTasks();
//       showMessage("Task deleted successfully!");
//     } catch (error) {
//       console.error(error);
//       showMessage("Failed to delete task");
//     } finally {
//       setLoadingTaskId(null);
//     }
//   };

//   const filteredTasks = tasks.filter((t) =>
//     filter === "all" ? true : filter === "active" ? !t.completed : t.completed
//   );

//   return (
//     <div className="mt-4 flex flex-col gap-4 w-full max-w-md">
//       {/* Filter buttons */}
//       <div className="flex gap-2 justify-center">
//         {["all", "active", "completed"].map((f) => (
//           <button
//             key={f}
//             className={`px-4 py-2 rounded min-w-[80px] text-center ${
//               filter === f
//                 ? "bg-gray-200 font-semibold"
//                 : "bg-gray-100 hover:bg-gray-200"
//             }`}
//             onClick={() => setFilter(f as "all" | "active" | "completed")}
//           >
//             {f.charAt(0).toUpperCase() + f.slice(1)}
//           </button>
//         ))}
//       </div>

//       {/* Success / validation message */}
//       {message && (
//         <p className="text-center text-green-600 text-sm">{message}</p>
//       )}

//       {/* Task list or loading state */}
//       {loading ? (
//         <div className="flex flex-col gap-3">
//           {[1, 2, 3].map((i) => (
//             <div
//               key={i}
//               className="h-16 w-full rounded-lg bg-gray-200 animate-pulse"
//             />
//           ))}
//         </div>
//       ) : filteredTasks.length === 0 ? (
//         <p className="text-center text-gray-500">No tasks found.</p>
//       ) : (
//         filteredTasks.map((task) => (
//           <TaskItem
//             key={task.id}
//             id={task.id}
//             task={task.task}
//             completed={task.completed}
//             created_at={task.created_at}
//             due_date={task.due_date}
//             loading={loadingTaskId === task.id}
//             onDelete={() => handleDelete(task.id)}
//             onUpdated={fetchTasks}
//           />
//         ))
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect, useState, useImperativeHandle, forwardRef } from "react";
import TaskItem from "./TaskItem";

interface Task {
  id: string;
  task: string;
  completed: boolean;
  created_at: string;
  due_date: string | null;
}

interface TaskListProps {
  refresh: number; // triggers re-fetch when parent updates
}

// Using forwardRef to expose refreshTasks to parent if needed
const TaskList = forwardRef(({ refresh }: TaskListProps, ref) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [loading, setLoading] = useState(true);
  const [loadingTaskId, setLoadingTaskId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const showMessage = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  };

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/todos");
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    }
    setLoading(false);
  };

  // Expose a refreshTasks function to parent via ref
  useImperativeHandle(ref, () => ({
    refreshTasks: fetchTasks,
  }));

  useEffect(() => {
    fetchTasks();
  }, [refresh]);

  const handleDelete = async (id: string) => {
    setLoadingTaskId(id);
    try {
      const res = await fetch(`/api/todos/delete?id=${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete task");
      await fetchTasks();
      showMessage("Task deleted successfully!");
    } catch (error) {
      console.error(error);
      showMessage("Failed to delete task");
    } finally {
      setLoadingTaskId(null);
    }
  };

  const filteredTasks = tasks.filter((t) =>
    filter === "all" ? true : filter === "active" ? !t.completed : t.completed
  );

  return (
    <div className="mt-4 flex flex-col gap-4 w-full max-w-md">
      {/* Filter buttons */}
      <div className="flex gap-2 justify-center">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            className={`px-4 py-2 rounded min-w-[80px] text-center ${
              filter === f
                ? "bg-gray-200 font-semibold"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
            onClick={() => setFilter(f as "all" | "active" | "completed")}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Success / validation message */}
      {message && (
        <p className="text-center text-green-600 text-sm">{message}</p>
      )}

      {/* Task list or loading state */}
      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-16 w-full rounded-lg bg-gray-200 animate-pulse"
            />
          ))}
        </div>
      ) : filteredTasks.length === 0 ? (
        <p className="text-center text-gray-500">No tasks found.</p>
      ) : (
        filteredTasks.map((task) => (
          <TaskItem
            key={task.id}
            id={task.id}
            task={task.task}
            completed={task.completed}
            created_at={task.created_at}
            due_date={task.due_date}
            loading={loadingTaskId === task.id}
            onDelete={() => handleDelete(task.id)}
            onUpdated={fetchTasks}
          />
        ))
      )}
    </div>
  );
});

export default TaskList;
