// "use client";

// import { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";

// interface TaskToAdd {
//   text: string;
//   source: "manual" | "ai";
// }

// // Extend TaskToAdd to include selection state
// interface TaskWithSelection extends TaskToAdd {
//   selected: boolean;
// }

// interface ConfirmModalProps {
//   tasks: TaskToAdd[];
//   title: string;
//   onConfirm: (selectedTasks: TaskToAdd[]) => Promise<void>;
//   onCancel: () => void;
// }

// export default function ConfirmModal({
//   tasks,
//   onConfirm,
//   onCancel,
// }: ConfirmModalProps) {
//   const [selectedTasks, setSelectedTasks] = useState<TaskWithSelection[]>([]);

//   useEffect(() => {
//     // Initialize all tasks as selected
//     setSelectedTasks(tasks.map((t) => ({ ...t, selected: true })));
//   }, [tasks]);

//   const toggleTaskSelection = (index: number) => {
//     const updated = [...selectedTasks];
//     updated[index].selected = !updated[index].selected;
//     setSelectedTasks(updated);
//   };

//   const handleConfirm = async () => {
//     await onConfirm(selectedTasks.filter((t) => t.selected));
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
//       <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
//         <h2 className="text-xl font-semibold mb-4">Confirm Tasks</h2>
//         <p className="text-sm text-gray-600 mb-4">
//           Please confirm the tasks you want to add:
//         </p>

//         <div className="flex flex-col gap-2 max-h-60 overflow-y-auto mb-4">
//           {selectedTasks.map((task, index) => (
//             <label
//               key={index}
//               className={`flex items-center gap-2 p-2 border rounded cursor-pointer ${
//                 task.selected ? "bg-green-100" : "bg-gray-100"
//               }`}
//             >
//               <input
//                 type="checkbox"
//                 checked={task.selected}
//                 onChange={() => toggleTaskSelection(index)}
//               />
//               <span>
//                 {task.text} {task.source === "ai" && <em>(AI)</em>}
//               </span>
//             </label>
//           ))}
//         </div>

//         <div className="flex justify-end gap-2">
//           <Button variant="ghost" onClick={onCancel}>
//             Cancel
//           </Button>
//           <Button
//             onClick={handleConfirm}
//             disabled={selectedTasks.every((t) => !t.selected)}
//           >
//             Confirm
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export interface TaskToAdd {
  text: string;
  source: "manual" | "ai"; // required for type safety
  selected?: boolean;
}

interface ConfirmModalProps {
  tasks?: TaskToAdd[]; // optional, for multi-task confirmation
  title?: string; // optional, for simple confirm
  description?: string; // optional
  onConfirm: (selectedTasks?: TaskToAdd[]) => Promise<void>;
  onCancel: () => void;
}

export default function ConfirmModal({
  tasks,
  title,
  description,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const [localTasks, setLocalTasks] = useState<TaskToAdd[]>(
    tasks?.map((t) => ({ ...t, selected: true })) || []
  );

  // Update localTasks if tasks prop changes
  useEffect(() => {
    setLocalTasks(tasks?.map((t) => ({ ...t, selected: true })) || []);
  }, [tasks]);

  const toggleSelect = (index: number) => {
    const updated = [...localTasks];
    updated[index].selected = !updated[index].selected;
    setLocalTasks(updated);
  };

  const handleConfirm = async () => {
    if (tasks) {
      const selected = localTasks.filter((t) => t.selected);
      if (selected.length === 0) return; // nothing selected
      await onConfirm(selected);
    } else {
      await onConfirm(); // simple confirm modal without tasks
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-md w-full max-w-md">
        {title && <h2 className="text-lg font-semibold mb-2">{title}</h2>}
        {description && <p className="text-gray-600 mb-4">{description}</p>}

        {tasks && tasks.length > 0 && (
          <div className="flex flex-col gap-2 mb-4 max-h-64 overflow-auto">
            {localTasks.map((t, idx) => (
              <label key={idx} className="flex items-center gap-2">
                <Checkbox
                  checked={t.selected}
                  onCheckedChange={() => toggleSelect(idx)}
                />
                <span>{t.text}</span>
              </label>
            ))}
          </div>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={handleConfirm}>Confirm</Button>
        </div>
      </div>
    </div>
  );
}
