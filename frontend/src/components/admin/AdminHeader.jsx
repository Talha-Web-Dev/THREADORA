import { Menu, Bell, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";
import toast from "react-hot-toast";
const AdminHeader = ({ onMenuClick }) => {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully.");
    navigate("/admin/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-black/10 bg-white px-5 sm:px-8">
      <button
        onClick={onMenuClick}
        aria-label="Open admin menu"
        className="text-threadora-dark lg:hidden"
      >
        <Menu size={23} />
      </button>

      <div>
        <p className="text-sm font-medium">Administration</p>
        <p className="mt-1 text-xs text-threadora-stone">
          THREADORA Management Portal
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button aria-label="Notifications" className="text-threadora-stone">
          <Bell size={19} />
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-threadora-sand text-sm font-semibold">
          A
        </div>
        <p className="text-sm font-medium">
          {admin?.full_name || admin?.name || "Administrator"}
        </p>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-threadora-stone hover:text-red-600"
        >
          <LogOut size={17} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;
