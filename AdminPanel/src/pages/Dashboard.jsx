import React, { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import ProjectDashboard from "../components/ProjectDashboard";
import BlogDashboard from "../components/BlogDashboard";
import Home from "../components/Home";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import InquiryDashboard from "../components/InqueryDashboard";
import GalleryDashboard from "../components/GalleryDashboard";
import {
  FolderOpenDot,
  Images,
  MailQuestion,
  Menu,
  Rss,
  ChevronRight,
  X,
  LogOut,
  ChevronDown,
  BarChart2,
  Cookie,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import CopyRight from "../components/CopyRight";
import CookieDataDashboard from "../components/CookieDataDashboard";
import TeamDashboard from "../components/TeamDashboard";
import aaLogo from "../assets/logo.png";

const MENU_ITEMS = [
  { name: "Dashboard", icon: BarChart2 },
  { name: "Inquiry Data", icon: MailQuestion },
  { name: "Blog", icon: Rss },
  { name: "Gallery", icon: Images },
  { name: "Project", icon: FolderOpenDot },
  { name: "Team", icon: FaUsers },
  { name: "Cookie Data", icon: Cookie },
];

const SidebarItem = ({ name, Icon, active, onClick, collapsed }) => {
  return (
    <button
      type="button"
      title={collapsed ? name : undefined}
      onClick={() => onClick(name)}
      className={`relative w-full flex items-center rounded-lg cursor-pointer transition-all duration-200 mb-1 py-2.5 group ${
        collapsed ? "justify-center px-2" : "px-3.5"
      } ${
        active
          ? "bg-red-600 text-white shadow-[0_6px_18px_-6px_rgba(220,38,38,0.75)]"
          : "text-neutral-300 hover:bg-neutral-800/90 hover:text-white"
      }`}
    >
      <span
        className={`flex items-center justify-center shrink-0 transition-colors ${
          collapsed ? "" : "mr-3"
        } ${active ? "text-white" : "text-neutral-400 group-hover:text-white"}`}
      >
        <Icon size={19} />
      </span>
      {!collapsed && (
        <span className="font-medium text-sm truncate">{name}</span>
      )}
      {!collapsed && active && (
        <ChevronRight className="ml-auto h-4 w-4 shrink-0 opacity-90" />
      )}
    </button>
  );
};

const DashboardContent = ({ section }) => {
  switch (section) {
    case "Dashboard":
      return <Home />;
    case "Project":
      return <ProjectDashboard />;
    case "Blog":
      return <BlogDashboard />;
    case "Gallery":
      return <GalleryDashboard />;
    case "Team":
      return <TeamDashboard />;
    case "Inquiry Data":
      return <InquiryDashboard />;
    case "Cookie Data":
      return <CookieDataDashboard />;
    default:
      return <Home />;
  }
};

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [section, setSection] = useState("Dashboard");
  const [user, setUser] = useState("Admin");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const userMenuRef = React.useRef(null);

  const { adminData } = location?.state || { adminData: null };

  useEffect(() => {
    if (adminData?.user?.email) {
      setUser(adminData.user.email);
    } else {
      try {
        const stored = JSON.parse(localStorage.getItem("admin") || "null");
        setUser(stored?.user?.email || "Admin");
      } catch {
        setUser("Admin");
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [adminData]);

  const logout = () => {
    setUserMenuOpen(false);
    setMobileMenuOpen(false);
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Logout!",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("admin");
        Swal.fire({
          title: "Logged Out",
          text: "You have been logged out successfully!",
          icon: "success",
          confirmButtonText: "OK",
        }).then(() => {
          navigate("/");
        });
      }
    });
  };

  return (
    <div className="flex h-screen bg-neutral-100 overflow-hidden">
      {/* Overlay for mobile menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-[2px] z-20 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Desktop */}
      <aside
        className={`hidden md:flex flex-col bg-neutral-950 border-r border-neutral-800/80 transition-all duration-300 ease-in-out shrink-0 ${
          sidebarCollapsed ? "w-[74px]" : "w-64"
        }`}
      >
        {/* Brand Header - Logo Only */}
        <div
          className={`flex items-center h-16 border-b border-neutral-800/80 px-4 ${
            sidebarCollapsed ? "justify-center" : "justify-between"
          }`}
        >
          {!sidebarCollapsed && (
            <div className="bg-white rounded-md px-2.5 py-1.5 shrink-0 shadow-sm">
              <img
                src={aaLogo}
                alt="Agarwal & Associates"
                className="h-7 w-auto object-contain"
              />
            </div>
          )}
          <button
            type="button"
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            className="p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer shrink-0"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          {!sidebarCollapsed && (
            <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Navigation
            </p>
          )}
          {MENU_ITEMS.map(({ name, icon }) => (
            <SidebarItem
              key={name}
              name={name}
              Icon={icon}
              active={section === name}
              onClick={setSection}
              collapsed={sidebarCollapsed}
            />
          ))}
        </nav>

        {/* Bottom Logout */}
        <div className="p-3 border-t border-neutral-800/80">
          <button
            type="button"
            title={sidebarCollapsed ? "Logout" : undefined}
            onClick={logout}
            className={`w-full flex items-center py-2.5 rounded-lg text-neutral-400 hover:text-white hover:bg-red-600/90 transition-all duration-200 cursor-pointer ${
              sidebarCollapsed ? "justify-center px-2" : "px-3.5"
            }`}
          >
            <LogOut size={18} className={sidebarCollapsed ? "" : "mr-3"} />
            {!sidebarCollapsed && (
              <span className="text-sm font-medium">Logout</span>
            )}
          </button>
        </div>
      </aside>

      {/* Sidebar - Mobile */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-neutral-950 border-r border-neutral-800/80 flex flex-col transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header - Logo Only */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-neutral-800/80">
          <div className="bg-white rounded-md px-2.5 py-1.5 shrink-0 shadow-sm">
            <img
              src={aaLogo}
              alt="Agarwal & Associates"
              className="h-7 w-auto object-contain"
            />
          </div>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
            className="p-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-700 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation (all items synced with desktop) */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Navigation
          </p>
          {MENU_ITEMS.map(({ name, icon }) => (
            <SidebarItem
              key={name}
              name={name}
              Icon={icon}
              active={section === name}
              onClick={(itemName) => {
                setSection(itemName);
                setMobileMenuOpen(false);
              }}
              collapsed={false}
            />
          ))}
        </nav>

        {/* Bottom Logout */}
        <div className="p-3 border-t border-neutral-800/80">
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center px-3.5 py-2.5 text-neutral-300 rounded-lg hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut size={18} className="mr-3" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 relative flex flex-col overflow-hidden min-w-0">
        {/* Top Header - Clean White SaaS Bar */}
        <header className="bg-white border-b border-neutral-200 h-16 shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="h-full flex items-center justify-between md:justify-end px-4 sm:px-6 gap-4">
            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-lg text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 cursor-pointer shrink-0 transition-colors"
            >
              <Menu size={22} />
            </button>

            {/* Right: User Profile Menu */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2.5 pl-1 pr-2.5 py-1 rounded-full hover:bg-neutral-100 border border-neutral-200/80 focus:outline-none cursor-pointer transition-colors group"
                >
                  <span className="w-8 h-8 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center uppercase shrink-0">
                    {(user?.[0] || "A").toUpperCase()}
                  </span>
                  <div className="hidden md:block text-left">
                    <span className="block text-sm font-semibold text-neutral-900 leading-tight max-w-[180px] truncate">
                      {user}
                    </span>
                    <span className="block text-[10px] uppercase tracking-wider text-neutral-500">
                      Administrator
                    </span>
                  </div>
                  <ChevronDown
                    size={15}
                    className={`hidden md:block text-neutral-500 transition-transform duration-200 ${
                      userMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {userMenuOpen && (
                  <div className="absolute z-50 right-0 mt-2.5 w-56 rounded-xl shadow-2xl py-1.5 bg-white border border-neutral-200 overflow-hidden">
                    <div className="px-4 py-2.5 text-xs text-neutral-500 border-b border-neutral-100">
                      Signed in as
                      <span className="block font-semibold text-neutral-900 truncate mt-0.5">
                        {user}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={logout}
                      className="w-full text-left px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 flex items-center transition-colors cursor-pointer"
                    >
                      <LogOut size={15} className="mr-2" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Scroll Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-2 sm:p-4">
            <DashboardContent section={section} />
          </div>
        </main>

        <div className="border-t border-gray-200 w-full shrink-0">
          <CopyRight />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
