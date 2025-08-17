"use client"; // must be at the top

import { SignOutButton, useUser } from "@clerk/nextjs";

export default function Header() {
  const { user } = useUser();

  return (
    <header className="bg-white shadow-md py-4">
      <div className="max-w-4xl mx-auto px-6 flex justify-between items-center">
        {/* App title on the left */}
        <h1 className="text-2xl font-bold">AI To-Do List</h1>

        {/* Right side: greeting + logout */}
        {user && (
          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-medium text-sm">
              Hello, {user.firstName || user.username}!
            </span>
            <SignOutButton>
              <button className="px-3 py-1 rounded bg-red-500 text-white text-sm hover:bg-red-600 transition">
                Logout
              </button>
            </SignOutButton>
          </div>
        )}
      </div>
    </header>
  );
}
