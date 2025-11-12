"use client";
import { useState } from "react";
import Image from "next/image";
import {
  LayoutDashboard,
  PieChart,
  BarChart3,
  Calendar,
  Table,
  User,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import logo from "../../public/assets/upasthiti-logo.png";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getAuth, signOut } from "firebase/auth";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await signOut(getAuth());
      localStorage.clear();
      router.replace("/auth/login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/student/dashboard" },
    {
      icon: PieChart,
      label: "Attendance Overview",
      href: "/student/attendance",
    },
    { icon: BarChart3, label: "Semester Overview", href: "/student/semester" },
    { icon: Calendar, label: "Holidays", href: "/student/holidays" },
    { icon: Table, label: "Time Table", href: "/student/timetable" },
    { icon: User, label: "Account", href: "/student/account" },
    { icon: Settings, label: "Settings", href: "/student/settings" },
  ];

  return (
    <div className="min-h-screen flex bg-gray-50 inter-normal">
      {/* Sidebar */}
      <aside
        className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-72 lg:w-[22%] 
        bg-white border-r border-gray-200 
        flex flex-col justify-between p-4 lg:p-8 
        lg:mx-2 lg:my-2 lg:rounded-3xl shadow-sm
        transform transition-transform duration-300 ease-in-out
        max-h-screen
        ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }
      `}
      >
        <div>
          <button
            className="lg:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex justify-center mb-10">
            <Image src={logo} width={160} alt="logo" />
          </div>

          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium ${
                    pathname === item.href
                      ? "bg-red-500 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2.5 rounded-lg text-red-500 font-medium text-left hover:bg-red-50 cursor-pointer flex items-center gap-3"
        >
          <LogOut className="w-5 h-5" />
          <span>Log Out</span>
        </button>
      </aside>

      {/* Main content area */}
      <main className="flex-1 p-4 lg:p-8 min-h-screen overflow-auto max-h-screen">
        {children}
      </main>
    </div>
  );
}
