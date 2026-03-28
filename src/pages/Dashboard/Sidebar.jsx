import React from "react";
import { NavLink } from "react-router";
import { DASHBOARD_ROUTES } from "../../const";
import { FaTachometerAlt } from "react-icons/fa";
import { FaDesktop } from "react-icons/fa6";
import { Logout } from "../Auth/Logout";
import { BackServer } from "../../components/Back-end/BackEnd";

export const Sidebar = () => {
  return (
    <div className="w-60 bg-dark text-white flex flex-col justify-between ">
      <div>
        <div className="bg-red-600 text-center py-3">
          <h1 className="text-3xl font-bold text-white">Şəxsi kabinet</h1>
        </div>
        <div className="text-center">
          <p className="p-4">
            {BackServer.firstName} {BackServer.lastName}
          </p>
          <img
            className="inline-block pb-4"
            src="https://kabinet.azmiu.edu.az/img/profil_image/default.jpg"
            alt=""
          />
        </div>
        <div>
          <ul className="w-full">
            <li>
              <NavLink
                className={({ isActive }) =>
                  `border-y border-zinc-800 w-full flex items-center gap-4 p-3 ${isActive ? "bg-black" : "hover:bg-gray-800"}`
                }
                to={DASHBOARD_ROUTES.HOMEPAGE}
              >
                <FaTachometerAlt className="text-4xl" />
                <span>Əsas səhifə</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  `border-y border-zinc-800 w-full flex items-center gap-4 p-3 ${isActive ? "bg-black" : "hover:bg-gray-800"}`
                }
                to={DASHBOARD_ROUTES.CLASSSCHEDULE}
              >
                <FaDesktop className="text-4xl" /> <span> Dərs cədvəli </span>
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  `border-y border-zinc-800 w-full flex items-center gap-4 p-3 ${isActive ? "bg-black" : "hover:bg-gray-800"}`
                }
                to={DASHBOARD_ROUTES.CURRICULUM}
              >
                <FaDesktop className="text-4xl" /> <span>Tədris planı</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  `border-y border-zinc-800 w-full flex items-center gap-4 p-3 ${isActive ? "bg-black" : "hover:bg-gray-800"}`
                }
                to={DASHBOARD_ROUTES.ELECTRONICMAGAZINE}
              >
                <FaDesktop className="text-4xl" /> <span>Elektron jurnal</span>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
      <div>
        <Logout />
      </div>
    </div>
  );
};
