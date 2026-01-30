import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "EventManager",
  description: "Club Event Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#EEF3FF] text-slate-900">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
