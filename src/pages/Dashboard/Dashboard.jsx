import React from "react";
import { Outlet, useNavigate } from "react-router";
import { ROUTES } from "../../const";
import { Sidebar } from "./Sidebar";
import { BackServer } from "../../components/Back-end/BackEnd";
import { IoChevronDown } from "react-icons/io5";
import { Logout } from "../Auth/Logout";

export const Dashboard = () => {
  const navigate = useNavigate();

  React.useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate(ROUTES.LOGIN);
    }else{
      navigate(ROUTES.STATISTICS);
    }
  }, []);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 h-screen bg-gray-100">
        <div className="h-full w-full">
          <div className="flex items-center justify-between bg-black text-white opacity-70 text-xs">
            <h1 className=" text-3xl font-bold pl-60">Hələ Adın Qoymamışıq</h1>
            <button className="group duration-200 text-gray-600 hover:text-gray-900 hover:bg-gray-100 p-4 relative">
              <div className="flex items-center pr-3 gap-1">
                <img
                  className="w-7"
                  src="https://kabinet.azmiu.edu.az/img/profil_image/default.jpg"
                  alt=""
                />
                <span className="flex items-center gap-2 font-medium">
                  {BackServer.lastName} <IoChevronDown />
                </span>
              </div>
              <div className="absolute top-15 bg-red-600 pl-5 w-40 right-0 text-white duration-200 hidden group-hover:flex">
                <Logout/>
              </div>
            </button>
          </div>
          <div className=" bg-white h-full m-8 py-4 px-7">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};
