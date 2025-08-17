// "use client";

// import { useState } from "react";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Loader2, Sparkles } from "lucide-react";
// import ConfirmModal from "@/components/ConfirmModal";

// interface TaskInputProps {
//   onTaskAdded: () => void;
//   placeholder?: string;
// }

// interface TaskToAdd {
//   text: string;
//   source: "manual" | "ai";
// }

// export default function TaskInput({ onTaskAdded, placeholder }: TaskInputProps) {
//   const [task, setTask] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [modalTasks, setModalTasks] = useState<TaskToAdd[]>([]);
//   const [successMessage, setSuccessMessage] = useState("");

//   const showSuccess = (message: string) => {
//     setSuccessMessage(message);
//     setTimeout(() => setSuccessMessage(""), 3000);
//   };

//   // Open modal for manual task
//   const handleManualAdd = () => {
//     if (!task.trim()) return;
//     setModalTasks([{ text: task, source: "manual" }]);
//   };

//   // Open modal for AI-generated tasks
//   const handleAIAdd = async () => {
//     if (!task.trim()) return;
//     setLoading(true);
//     try {
//       const res = await fetch("/api/ai/parse", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ input: task }),
//       });
//       const data: string[] = await res.json(); // assuming array of task strings
//       if (data.length === 0) {
//         showSuccess("No AI tasks generated");
//         return;
//       }
//       setModalTasks(data.map((t) => ({ text: t, source: "ai" })));
//     } catch (err) {
//       console.error("AI generation failed:", err);
//       showSuccess("Failed to generate AI tasks");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const confirmTasks = async (selectedTasks: TaskToAdd[]) => {
//     setLoading(true);
//     try {
//       for (const t of selectedTasks) {
//         await fetch("/api/todos/add", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ task: t.text, source: t.source }),
//         });
//       }
//       setTask("");
//       onTaskAdded();
//       showSuccess(
//         selectedTasks.some((t) => t.source === "ai")
//           ? "AI tasks added!"
//           : "Task added!"
//       );
//     } catch (err) {
//       console.error("Error adding task:", err);
//       showSuccess("Failed to add tasks");
//     } finally {
//       setModalTasks([]);
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col gap-2 w-full">
//       <Input
//         placeholder={placeholder || "Add a task..."}
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//         onKeyDown={(e) => e.key === "Enter" && handleManualAdd()}
//         disabled={loading}
//         className="px-4 py-3 text-lg rounded-md"
//       />
//       <div className="flex gap-2">
//         <Button
//           onClick={handleManualAdd}
//           disabled={loading}
//           title="Add task manually"
//           className="flex-1 flex items-center justify-center gap-2"
//         >
//           {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add"}
//         </Button>
//         <Button
//           onClick={handleAIAdd}
//           variant="secondary"
//           disabled={loading}
//           title="Add task using AI parsing"
//           className="flex-1 flex items-center justify-center gap-2"
//         >
//           {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-5 w-5" />}
//         </Button>
//       </div>

//       {/* Confirmation modal */}
//       {modalTasks.length > 0 && (
//         <ConfirmModal
//           tasks={modalTasks}
//           onConfirm={confirmTasks}
//           onCancel={() => setModalTasks([])}
//         />
//       )}

//       {/* Success / feedback message */}
//       {successMessage && (
//         <p className="text-green-600 text-sm mt-1 text-center">{successMessage}</p>
//       )}
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles } from "lucide-react";
import ConfirmModal from "@/components/ConfirmModal";
import { TaskToAdd } from "@/types";

interface TaskInputProps {
  onTaskAdded: () => void;
  placeholder?: string;
}

export default function TaskInput({
  onTaskAdded,
  placeholder,
}: TaskInputProps) {
  const [task, setTask] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalTasks, setModalTasks] = useState<TaskToAdd[]>([]);
  const [successMessage, setSuccessMessage] = useState("");

  const showSuccess = (message: string) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  // Open modal for manual task
  const handleManualAdd = () => {
    if (!task.trim()) return;
    setModalTasks([{ text: task, source: "manual" }]);
  };

  // Open modal for AI-generated tasks
  const handleAIAdd = async () => {
    if (!task.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/ai/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: task }),
      });

      const data = await res.json();

      // Safely determine where the tasks array is
      const tasksArray: string[] = Array.isArray(data)
        ? data
        : data && Array.isArray(data.tasks)
        ? data.tasks
        : [];

      if (tasksArray.length === 0) {
        showSuccess(
          "AI tasks generated! Refresh page if you don't see them immediately."
        );
        return;
      }

      // Show the tasks in the confirmation modal
      setModalTasks(tasksArray.map((t) => ({ text: t, source: "ai" })));
    } catch (err) {
      console.error("AI generation failed:", err);
      showSuccess("Failed to generate AI tasks");
    } finally {
      setLoading(false);
    }
  };

  const confirmTasks = async (selectedTasks?: TaskToAdd[]) => {
    if (!selectedTasks || selectedTasks.length === 0) {
      setModalTasks([]);
      return;
    }

    setLoading(true);
    try {
      for (const t of selectedTasks) {
        await fetch("/api/todos/add", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ task: t.text, source: t.source }),
        });
      }

      setTask("");

      // Trigger refresh in page.tsx
      onTaskAdded?.();

      const aiAdded = selectedTasks.some((t) => t.source === "ai");
      showSuccess(aiAdded ? "AI tasks added!" : "Task added!");
    } catch (err) {
      console.error("Error adding task:", err);
      showSuccess("Failed to add tasks");
    } finally {
      setModalTasks([]);
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <Input
        placeholder={placeholder || "Add a task..."}
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleManualAdd()}
        disabled={loading}
        className="px-4 py-3 text-lg rounded-md"
      />

      <div className="flex gap-2">
        <Button
          onClick={handleManualAdd}
          disabled={loading}
          title="Add task manually"
          className="flex-1 flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add"}
        </Button>

        <Button
          onClick={handleAIAdd}
          variant="secondary"
          disabled={loading}
          title="Add task using AI parsing"
          className="flex-1 flex items-center justify-center gap-2"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-5 w-5" />
          )}
        </Button>
      </div>

      {/* Confirmation modal */}
      {modalTasks.length > 0 && (
        <ConfirmModal
          tasks={modalTasks}
          onConfirm={confirmTasks}
          onCancel={() => setModalTasks([])}
        />
      )}

      {/* Success / feedback message */}
      {successMessage && (
        <p className="text-green-600 text-sm mt-1 text-center">
          {successMessage}
        </p>
      )}
    </div>
  );
}
