import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext.jsx";
import axiosInstance from "../api/axiosInstance";

function Header() {
  const [loading, setLoading] = useState(false);
  const { user, setUser } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const isAuthenticated = !!user;
  const isAdmin = user?.role === "ADMIN";

  const handleNavigate = () => {
    if (location.pathname === "/admin/prompt") {
      navigate("/");
    } else {
      navigate("/admin/prompt");
    }
  };

  const handleLoginClick = () => {
    navigate("/auth/login");
  };

  const handleLogoutClick = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.post("/auth/logout");
      setUser(null);
      toast.success("Logout successful!");
      console.log(response)
      navigate("/auth/login");
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error(error.response?.data?.message || "Logout failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <header className="bg-neutral-50 px-5 w-full h-[60px] flex justify-between items-center">
      {isAuthenticated && (
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      )}

      <div className="w-full flex gap-2 justify-end">
        {isAdmin ? (
          <Button
            onClick={handleNavigate}
            className="bg-black text-white hover:bg-gray-800"
          >
            {location.pathname === "/admin/prompt" ? "Back" : "Edit Prompt"}
          </Button>
        ) : (
          ""
        )}
        
        {isAuthenticated ? (
          <Button className="w-20" onClick={handleLogoutClick}>
            {
              loading ? <Spinner /> : <span> Logout </span>
            }
          </Button>
        ) : (  
          <Button onClick={handleLoginClick}>Login</Button>
        )}
      </div>
    </header>
  );
}

export default Header;
