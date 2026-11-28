import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./SideBar";
import Header from "./Header";

const Layout = () => {
    const [search, setSearch] = useState("");

    return (
<div className="flex h-full max-w-screen lg:ml-20 [@media(hover:none)]:lg:ml-64 overflow-x-hidden">
            <Sidebar />
            <div className="flex-1 min-w-0 flex flex-col">
                <Header search={search} onSearchChange={setSearch} headerTitle="Employee Management" />
                <div className="flex-1 min-w-0 p-3 sm:p-6">
                    <Outlet context={{ search, setSearch }} />
                </div>
            </div>
        </div>
    );
};

export default Layout;