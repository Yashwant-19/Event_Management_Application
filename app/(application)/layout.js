import Sidebar from "@/components/sidebar";

export default function ApplicationLayout({ children }) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 w-full p-6">{children}</main>
    </div>
  );
}
