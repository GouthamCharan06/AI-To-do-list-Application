// import "./globals.css";
// import { Inter } from "next/font/google";
// import { ClerkProvider, SignedIn, SignedOut, SignIn } from "@clerk/nextjs";
// import Header from "@/components/Header";

// const inter = Inter({ subsets: ["latin"] });

// export const metadata = {
//   title: "AI To-Do List",
//   description: "To-Do List app with Gemini AI task parsing",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <ClerkProvider
//       publishableKey={process.env.NEXT_PUBLIC_CLERK_FRONTEND_API || ""}
//     >
//       <html lang="en">
//         <body
//           className={`${inter.className} flex flex-col min-h-screen bg-gray-50`}
//         >
//           <Header />
//           <main className="flex-grow flex flex-col items-center py-8 px-6">
//             <SignedIn>{children}</SignedIn>
//             <SignedOut>
//               <SignIn routing="hash" afterSignInUrl="/" />
//             </SignedOut>
//           </main>
//           <footer className="bg-white shadow-inner py-4 mt-auto">
//             <div className="max-w-4xl mx-auto text-center text-gray-500 text-sm">
//               &copy; 2025 AI To-Do App. Built with Next.js, Supabase & shadcn/ui
//             </div>
//           </footer>
//         </body>
//       </html>
//     </ClerkProvider>
//   );
// }

// app/layout.tsx
import "./globals.css";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AI To-Do List",
  description: "To-Do List app with Gemini AI task parsing",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider
      publishableKey={process.env.NEXT_PUBLIC_CLERK_FRONTEND_API || ""}
    >
      <html lang="en">
        <body
          className={`${inter.className} flex flex-col min-h-screen bg-gray-50`}
        >
          <Header />
          <main className="flex-grow flex flex-col items-center py-8 px-6">
            {children} {/* children now assumes authenticated access */}
          </main>
          <footer className="bg-white shadow-inner py-4 mt-auto">
            <div className="max-w-4xl mx-auto text-center text-gray-500 text-sm">
              &copy; 2025 AI To-Do App. Built with Next.js, Supabase & shadcn/ui
            </div>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
