import "./globals.css";
import Sidebar from "./components/sidebar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-[#EAF0FF] via-[#EDF2FF] to-[#DDE7FF]">

        <Sidebar />

        {/* Main Content Area */}
        <div className="ml-64 p-6">
          {children}
        </div>
      </body>
    </html>
  );
}
