import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { IoMdGitCompare } from "react-icons/io";
import { AiOutlineMenuUnfold, AiOutlineClose } from "react-icons/ai";

const Header = () => {
  const [menu, setMenu] = useState(false);

  const handleChange = () => {
    setMenu(!menu);
  };

  const closeMenu = () => {
    setMenu(false);
  };

  return (
    <div className="fixed w-full z-10">
      <div className="backdrop-blur-md bg-white/50 shadow-lg">
        <div className="flex justify-between p-5 lg:px-32 px-5">
          <div className="flex items-center cursor-pointer gap-2">
            <IoMdGitCompare size={25} className="text-brightColor" />
            <h1 className="text-xl font-semibold">forange.inc</h1>
          </div>

          <nav className="hidden md:flex items-center text-sm gap-8 text-gray-700 font-medium">
            <ul className="flex gap-8">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `hover:text-brightColor ${isActive ? "text-purple-600 font-semibold" : ""}`
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/services"
                  className={({ isActive }) =>
                    `hover:text-brightColor ${isActive ? "text-purple-600 font-semibold" : ""}`
                  }
                >
                  Services
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/customers"
                  className={({ isActive }) =>
                    `hover:text-brightColor ${isActive ? "text-purple-600 font-semibold" : ""}`
                  }
                >
                  Customers
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/pricing"
                  className={({ isActive }) =>
                    `hover:text-brightColor ${isActive ? "text-purple-600 font-semibold" : ""}`
                  }
                >
                  Pricing
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/projects"
                  className={({ isActive }) =>
                    `hover:text-brightColor ${isActive ? "text-purple-600 font-semibold" : ""}`
                  }
                >
                  Projects
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/get-started"
                  className="py-2 px-4 bg-gray-200 rounded-full border hover:text-purple-500 hover:font-semibold hover:border hover:bg-gray-50"
                >
                  Get Started
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="md:hidden flex items-center">
            {menu ? (
              <AiOutlineClose size={25} onClick={handleChange} />
            ) : (
              <AiOutlineMenuUnfold size={25} onClick={handleChange} />
            )}
          </div>
        </div>

        <div
          className={`${
            menu ? "translate-x-0" : "-translate-x-full"
          } lg:hidden flex flex-col absolute bg-white h-screen text-white left-0 top-16 text-2xl text-center pt-8 pb-4 gap-8 w-full transition-transform duration-300`}
        >
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:text-brightColor transition-all cursor-pointer text-textColor ${isActive ? "text-brightColor" : ""}`
            }
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/services"
            className={({ isActive }) =>
              `hover:text-brightColor transition-all cursor-pointer text-textColor ${isActive ? "text-brightColor" : ""}`
            }
            onClick={closeMenu}
          >
            Services
          </NavLink>

          <NavLink
            to="/customers"
            className={({ isActive }) =>
              `hover:text-brightColor transition-all cursor-pointer text-textColor ${isActive ? "text-brightColor" : ""}`
            }
            onClick={closeMenu}
          >
            Customers
          </NavLink>
          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              `hover:text-brightColor transition-all cursor-pointer text-textColor ${isActive ? "text-brightColor" : ""}`
            }
            onClick={closeMenu}
          >
            Pricing
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Header;
