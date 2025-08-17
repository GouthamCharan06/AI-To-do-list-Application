// "use client";

// import { useState } from "react";
// import { Checkbox } from "@/components/ui/checkbox";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Trash2, Loader2 } from "lucide-react";
// import ConfirmModal from "./ConfirmModal";

// interface TaskItemProps {
//   id: string;
//   task: string;
//   completed: boolean;
//   created_at: string;
//   due_date: string | null;
//   onUpdated: () => Promise<void>;
//   onDelete?: () => Promise<void>;
//   loading?: boolean;
// }

// export default function TaskItem({
//   id,
//   task,
//   completed,
//   created_at,
//   due_date,
//   onUpdated,
//   onDelete,
//   loading = false,
// }: TaskItemProps) {
//   const [toggling, setToggling] = useState(false);
//   const [deleting, setDeleting] = useState(false);
//   const [modalOpen, setModalOpen] = useState(false);

//   const toggleTask = async (val: boolean) => {
//     setToggling(true);
//     try {
//       await fetch("/api/todos/toggle", {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ id, completed: val }),
//       });
//       await onUpdated();
//     } catch (error) {
//       console.error("Failed to toggle task:", error);
//     } finally {
//       setToggling(false);
//     }
//   };

//   const handleDelete = async () => {
//     if (!onDelete) return;
//     setDeleting(true);
//     try {
//       await onDelete();
//       setModalOpen(false);
//     } catch (error) {
//       console.error("Failed to delete task:", error);
//     } finally {
//       setDeleting(false);
//     }
//   };

//   return (
//     <>
//       <Card className="w-full rounded-lg hover:shadow-md transition-shadow duration-150">
//         <CardContent className="flex items-center justify-between p-4">
//           <div className="flex items-center gap-4">
//             <Checkbox
//               checked={completed}
//               disabled={toggling || loading || deleting}
//               onCheckedChange={(val) => toggleTask(!!val)}
//             />

//             <div>
//               <p
//                 className={`text-lg ${
//                   completed ? "line-through text-gray-400" : ""
//                 }`}
//               >
//                 {task}
//               </p>
//               <small className="text-xs text-gray-500">
//                 Created: {new Date(created_at).toLocaleString("en-GB")}
//                 {due_date && ` | Due: ${due_date}`}
//               </small>
//             </div>
//           </div>

//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={() => setModalOpen(true)}
//             disabled={loading || toggling || deleting}
//           >
//             {deleting ? (
//               <Loader2 className="h-4 w-4 animate-spin" />
//             ) : (
//               <Trash2 className="h-4 w-4" />
//             )}
//           </Button>
//         </CardContent>
//       </Card>

//       {/* Confirm deletion modal */}
//       <ConfirmModal
//         open={modalOpen}
//         title="Delete Task"
//         description="Are you sure you want to delete this task?"
//         onConfirm={handleDelete}
//         onCancel={() => setModalOpen(false)}
//       />
//     </>
//   );
// }

"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Loader2 } from "lucide-react";
import ConfirmModal from "./ConfirmModal";

interface TaskItemProps {
  id: string;
  task: string;
  completed: boolean;
  created_at: string;
  due_date: string | null;
  onUpdated: () => Promise<void>;
  onDelete?: () => Promise<void>;
  loading?: boolean;
}

export default function TaskItem({
  id,
  task,
  completed,
  created_at,
  due_date,
  onUpdated,
  onDelete,
  loading = false,
}: TaskItemProps) {
  const [toggling, setToggling] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const toggleTask = async (val: boolean) => {
    setToggling(true);
    try {
      await fetch("/api/todos/toggle", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, completed: val }),
      });
      await onUpdated();
    } catch (error) {
      console.error("Failed to toggle task:", error);
    } finally {
      setToggling(false);
    }
  };

  const handleDelete = async () => {
    if (!onDelete) return;
    setDeleting(true);
    try {
      await onDelete();
      // Immediately refresh the list after deletion
      await onUpdated();
      setModalOpen(false);
    } catch (error) {
      console.error("Failed to delete task:", error);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <Card className="w-full rounded-lg hover:shadow-md transition-shadow duration-150">
        <CardContent className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <Checkbox
              checked={completed}
              disabled={toggling || loading || deleting}
              onCheckedChange={(val) => toggleTask(!!val)}
            />

            <div>
              <p
                className={`text-lg ${
                  completed ? "line-through text-gray-400" : ""
                }`}
              >
                {task}
              </p>
              <small className="text-xs text-gray-500">
                Created: {new Date(created_at).toLocaleString("en-GB")}
                {due_date && ` | Due: ${due_date}`}
              </small>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setModalOpen(true)}
            disabled={loading || toggling || deleting}
          >
            {deleting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Confirm deletion modal */}
      {modalOpen && (
        <ConfirmModal
          title="Delete Task"
          description="Are you sure you want to delete this task?"
          onConfirm={handleDelete}
          onCancel={() => setModalOpen(false)}
        />
      )}
    </>
  );
}
