// 'use client';

// import { SignedIn, SignedOut, SignIn } from '@clerk/nextjs';
// import { useState } from 'react';
// import TaskInput from '@/components/TaskInput';
// import TaskList from '@/components/TaskList';

// export default function Home() {
//   const [refresh, setRefresh] = useState(0);
//   const [loading, setLoading] = useState(false);

//   const handleTaskAdded = async (type: 'manual' | 'ai') => {
//     setLoading(true);

//     // Simulate async operation (e.g., AI parsing or manual add)
//     await new Promise((resolve) => setTimeout(resolve, 500));

//     setRefresh((r) => r + 1);
//     setLoading(false);
//   };

//   return (
//     <>
//       <SignedIn>
//         <main className="flex min-h-screen flex-col items-center p-6 bg-gray-50">
//           <div className="w-full max-w-md space-y-6">
//             <h1 className="text-3xl font-bold text-center">📝 To-Do List</h1>

//             {/* Task Input Section */}
//             <div className="flex flex-col space-y-2">
//               <TaskInput
//                 placeholder="Add your task here..."
//                 onTaskAdded={() => handleTaskAdded('manual')}
//               />

//               <div className="flex justify-between space-x-4">
//                 <button
//                   className="flex-1 py-2 px-4 bg-blue-500 text-white rounded hover:bg-blue-600"
//                   title="Add task manually"
//                   onClick={() => handleTaskAdded('manual')}
//                   disabled={loading}
//                 >
//                   + Manual
//                 </button>
//                 <button
//                   className="flex-1 py-2 px-4 bg-purple-500 text-white rounded hover:bg-purple-600"
//                   title="Add task using AI parsing"
//                   onClick={() => handleTaskAdded('ai')}
//                   disabled={loading}
//                 >
//                   ✨ AI
//                 </button>
//               </div>

//               {loading && (
//                 <div className="text-center text-gray-500">Processing...</div>
//               )}
//             </div>

//             {/* Tabs Section */}
//             <div className="flex justify-between space-x-4">
//               {['All', 'Active', 'Completed'].map((tab) => (
//                 <button
//                   key={tab}
//                   className="flex-1 py-2 rounded bg-gray-200 hover:bg-gray-300"
//                 >
//                   {tab}
//                 </button>
//               ))}
//             </div>

//             {/* Task List Section */}
//             <TaskList refresh={refresh} />
//           </div>
//         </main>
//       </SignedIn>

//       <SignedOut>
//         <SignIn routing="hash" afterSignInUrl="/" />
//       </SignedOut>
//     </>
//   );
// }

// "use client";

// import { SignedIn, SignedOut, SignIn } from "@clerk/nextjs";
// import { useState } from "react";
// import TaskInput from "@/components/TaskInput";
// import TaskList from "@/components/TaskList";

// export default function Home() {
//   const [refresh, setRefresh] = useState(0);
//   const [loading, setLoading] = useState(false);

//   const handleTaskAdded = async () => {
//     setLoading(true);
//     await new Promise((resolve) => setTimeout(resolve, 500));
//     setRefresh((r) => r + 1);
//     setLoading(false);
//   };

//   return (
//     <>
//       <SignedIn>
//         <main className="flex min-h-screen flex-col items-center p-6 bg-gray-50">
//           <div className="w-full max-w-md space-y-6">
//             <h1 className="text-3xl font-bold text-center">📝 To-Do List</h1>

//             {/* Task Input Section */}
//             <TaskInput
//               placeholder="Add your task here..."
//               onTaskAdded={handleTaskAdded}
//             />

//             {loading && (
//               <div className="text-center text-gray-500">Processing...</div>
//             )}

//             {/* Task List Section */}
//             <TaskList refresh={refresh} />
//           </div>
//         </main>
//       </SignedIn>

//       <SignedOut>
//         <SignIn routing="hash" afterSignInUrl="/" />
//       </SignedOut>
//     </>
//   );
// }

"use client";

import { SignedIn, SignedOut, SignIn } from "@clerk/nextjs";
import { useState, useRef } from "react";
import TaskInput from "@/components/TaskInput";
import TaskList from "@/components/TaskList";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const taskListRef = useRef<any>(null); // Ref to TaskList

  // Called after a task (manual or AI) is added
  const handleTaskAdded = () => {
    setLoading(true);
    taskListRef.current?.refreshTasks(); // Automatically fetch new tasks
    setLoading(false);
  };

  return (
    <>
      <SignedIn>
        <main className="flex min-h-screen flex-col items-center p-6 bg-gray-50">
          <div className="w-full max-w-md space-y-6">
            <h1 className="text-3xl font-bold text-center">📝 To-Do List</h1>

            {/* Task Input Section */}
            <TaskInput
              placeholder="Add your task here..."
              onTaskAdded={handleTaskAdded}
            />

            {loading && (
              <div className="text-center text-gray-500">Processing...</div>
            )}

            {/* Task List Section */}
            <TaskList ref={taskListRef} refresh={0} />
          </div>
        </main>
      </SignedIn>

      <SignedOut>
        <SignIn routing="hash" afterSignInUrl="/" />
      </SignedOut>
    </>
  );
}
