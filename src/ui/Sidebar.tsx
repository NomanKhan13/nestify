import clsx from "clsx";
import { SidebarIcon } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";
import { navItems } from "../constants";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  return (
    <aside
      className={clsx(
        "relative border-r border-gray-300 p-4 transition-all duration-300 ease-in-out overflow-hidden",
        isOpen ? "w-60" : "w-14"
      )}
    >
      <button
        aria-label="Toggle sidebaer"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((s) => !s)}
        className={clsx(
          "absolute top-3 transition-all duration-200",
          isOpen ? "left-3" : "left-2"
        )}
      >
        <SidebarIcon className="size-5 text-gray-600" />
      </button>

      <nav
        className={clsx(
          "mt-12 h-full w-full transition-all duration-300 ease-in-out",
          isOpen
            ? "opacity-100 translate-x-0 pointer-events-auto"
            : "opacity-0 -translate-x-2 pointer-events-none"
        )}
        aria-hidden={!isOpen}
      >
        <ul className="space-y-3">
          {navItems.map(({ path, name, icon: Icon }) => (
            <li key={name}>
              <NavLink
                to={path}
                className="flex gap-2 p-2 cursor-pointer rounded hover:bg-gray-50 visited:bg-gray-50"
              >
                <Icon />
                <span>{name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
