import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/mutual-componenst/Navbar";
import Footer from "@/mutual-componenst/Footer";
import HomeScrollManager from "@/components/HomeScrollManager";
import BlogScrollReset from "@/components/BlogScrollReset";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata = {
  title: "LiftPlan | Personalized Workout Planner",
  description:
    "Build personalized workout plans, track progress and daily activity, and work toward your fitness goals with LiftPlan.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <HomeScrollManager />
        <BlogScrollReset />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
