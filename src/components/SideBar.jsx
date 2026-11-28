import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

/* Icons */
import { IoMdPeople } from "react-icons/io";
import { MdDashboard, MdInsertChartOutlined } from "react-icons/md";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
import { FaRegCalendarTimes, FaRegCalendarCheck } from "react-icons/fa";
import { FaMoneyBills } from "react-icons/fa6";
import { CiSettings } from "react-icons/ci";
import { HiMenuAlt2, HiX } from "react-icons/hi";
import { FiLogOut } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { usePreferences } from '../context/PreferencesContext';

const SideBar = () => {
    const [isMobileOpen, setIsMobileOpen] = useState(false)
    const [isHovered, setIsHovered] = useState(false)
    const { user, hrProfile, logout } = useAuth()
    const { t } = usePreferences()
    const navigate = useNavigate()
    const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

    const hrName = hrProfile?.fullName || user?.email || "User"
    const hrRole = hrProfile?.role || "Enterprise Admin"
    const avatarUrl = hrProfile?.PhotoUrl

    const pagesNav = [
        { key: 'nav.dashboard', path: '/dashboard', icon: <MdDashboard style={{ color: '#F9F9F8' }} size={18} /> },
        { key: 'nav.employees', path: '/employees', icon: <IoMdPeople style={{ color: '#F9F9F8' }} size={18} /> },
        { key: 'nav.departments', path: '/departments', icon: <HiOutlineBuildingOffice2 style={{ color: '#F9F9F8' }} size={18} /> },
        { key: 'nav.attendance', path: '/attendance', icon: <FaRegCalendarCheck style={{ color: '#F9F9F8' }} size={18} /> },
        { key: 'nav.leave', path: '/leave-request', icon: <FaRegCalendarTimes style={{ color: '#F9F9F8' }} size={18} /> },
        { key: 'nav.payroll', path: '/payroll', icon: <FaMoneyBills style={{ color: '#F9F9F8' }} size={18} /> },
        { key: 'nav.reports', path: '/reports', icon: <MdInsertChartOutlined style={{ color: '#F9F9F8' }} size={18} /> },
        { key: 'nav.settings', path: '/settings', icon: <CiSettings style={{ color: '#F9F9F8' }} size={18} /> },
    ];

const isExpanded = isHovered || isMobileOpen || isTouch

    const handleLogout = async () => {
        await logout()
        navigate("/", { replace: true })
    }

    return (
        <>
            {/* Mobile toggle button */}
            <button
                onClick={() => setIsMobileOpen(true)}
                className="lg:hidden absolute  top-4 left-4 z-[44] bg-[#2C2C2E] p-2 rounded-lg shadow-lg"
            >
                <HiMenuAlt2 style={{ color: '#F9F9F8' }} size={24} />
            </button>

            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsMobileOpen(false)}
                        className="lg:hidden fixed inset-0 bg-black/50 z-[44]"
                    />
                )}
            </AnimatePresence>

            <motion.aside
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                animate={{ width: isExpanded ? 256 : 80 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className={`
        bg-[#2C2C2E] fixed z-[45] h-dvh overflow-y-auto overflow-x-hidden top-0 left-0 p-5 flex flex-col gap-5 shadow-lg shadow-[#2C2C2E]
        w-64 transition-transform duration-300
               ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:!w-auto
    `}
            >
                {/* Mobile close button */}
                <button
                    onClick={() => setIsMobileOpen(false)}
                    className="lg:hidden absolute top-5 right-5 text-[#F9F9F8]"
                >
                    <HiX size={20} />
                </button>

                <div className="flex gap-3 items-center overflow-hidden">
                    <div
                        style={{ backgroundColor: '#639987', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', transition: 'background-color 0.3s ease', width: '3rem', height: '3rem', flexShrink: 0 }}
                    >
                        <IoMdPeople style={{ color: '#F9F9F8' }} size={28} />
                    </div>

                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: "auto" }}
                                exit={{ opacity: 0, width: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden whitespace-nowrap"
                            >
                                <h3 className="text-[#F9F9F8] text-lg font-bold">ElevateHR</h3>
                                <p className="text-gray-500 text-xs">Enterprise Admin</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <nav className="flex flex-col gap-2">
                    {pagesNav.map((page) => (
                        <NavLink
                            to={page.path}
                            key={page.path}
                            onClick={() => setIsMobileOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center gap-3 p-3 rounded-lg transition overflow-hidden ${isActive ? 'bg-[#639987] text-[#F9F9F8]' : 'text-[#F9F9F8] hover:bg-[#A8C3B9] hover:text-[#F9F9F8]'
                                }`
                            }
                        >
                            <span className="flex-shrink-0">{page.icon}</span>
                            <AnimatePresence>
                                {isExpanded && (
                                    <motion.span
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: "auto" }}
                                        exit={{ opacity: 0, width: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="text-sm font-[inter] whitespace-nowrap overflow-hidden"
                                    >
                                        {t(page.key)}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </NavLink>
                    ))}
                </nav>

                {/* Logged-in user */}
                <div className="mt-auto pt-4 border-t border-white/10 flex items-center gap-3 overflow-hidden">
                    {avatarUrl ? (
                        <img
                            src={avatarUrl}
                            alt={hrName}
                            className="w-9 h-9 rounded-full object-cover flex-shrink-0 border-2 border-[#639987]"
                        />
                    ) : (
                        <div className="w-9 h-9 rounded-full bg-[#639987] flex items-center justify-center text-[#F9F9F8] text-sm font-semibold flex-shrink-0">
                            {hrName.charAt(0).toUpperCase()}
                        </div>
                    )}

                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: "auto" }}
                                exit={{ opacity: 0, width: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden whitespace-nowrap"
                            >
                                <p className="text-[#F9F9F8] text-sm font-medium truncate">{hrName}</p>
                                <p className="text-gray-500 text-xs truncate">{hrRole}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AnimatePresence>
                        {isExpanded && (
                            <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                onClick={handleLogout}
                                className="ml-auto text-[#F9F9F8] hover:text-[#A8C3B9] flex-shrink-0"
                                title="Logout"
                            >
                                <FiLogOut size={18} />
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>
            </motion.aside>
        </>
    );
};

export default SideBar;