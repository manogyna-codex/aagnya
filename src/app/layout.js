import "./globals.css";
import { MotionEffects } from "../components/MotionEffects";

export const metadata = {
  title: "AAGNYA Q&PRO LLP | Engineering, Quality & Sourcing",
  description: "Engineering, quality assurance, project management, and sourcing for aerospace ground handling and ground support equipment in Bengaluru, India.",
  icons: { icon: "/logos/aagnya.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}<MotionEffects /></body>
    </html>
  );
}
