import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const activeClass = 'bg-blue-600 text-white px-3 py-2 rounded';

  return (
    <aside className="w-64 bg-gray-100 p-4">
      <nav className="flex flex-col space-y-2">
        <NavLink
          to="/dashboard/files"
          className={({ isActive }) => (isActive ? activeClass : 'px-3 py-2 hover:bg-gray-300 rounded')}
        >
          Files
        </NavLink>
        <NavLink
          to="/dashboard/upload"
          className={({ isActive }) => (isActive ? activeClass : 'px-3 py-2 hover:bg-gray-300 rounded')}
        >
          Upload
        </NavLink>
        <NavLink
          to="/dashboard/charts"
          className={({ isActive }) => (isActive ? activeClass : 'px-3 py-2 hover:bg-gray-300 rounded')}
        >
          Charts
        </NavLink>
        <NavLink
          to="/dashboard/history"
          className={({ isActive }) => (isActive ? activeClass : 'px-3 py-2 hover:bg-gray-300 rounded')}
        >
          History
        </NavLink>
        <NavLink
          to="/dashboard/admin"
          className={({ isActive }) => (isActive ? activeClass : 'px-3 py-2 hover:bg-gray-300 rounded')}
        >
          Admin Panel
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
