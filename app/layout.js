import "./globals.css";
import Providers from "./providers";
import Sidebar from "app/components/sidebar.js";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="flex">
            <Sidebar />
            <main className="ml-64 p-6 w-full">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
