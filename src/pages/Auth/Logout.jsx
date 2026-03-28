import React from "react";
import { FaTableCells } from "react-icons/fa6";
import { useNavigate } from "react-router";
import { ROUTES } from "../../const";

export const Logout = () => {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate(ROUTES.LOGIN);
  }

  return (
    <div>
      <button
        className="w-full flex items-center gap-4 border-none p-3 bg-red-600 cursor-pointer"
        onClick={handleLogout}
      >
        <FaTableCells/> <span>Sistemdən çıx</span>
      </button>
    </div>
  );
};
