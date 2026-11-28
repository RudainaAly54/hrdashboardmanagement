import { usePreferences } from "../context/PreferencesContext"
import { FiSearch } from "react-icons/fi";
import { FaRegCalendar } from "react-icons/fa";
import { CiBellOn } from "react-icons/ci";

const Header = ({ search, onSearchChange, placeholder, headerTitle }) => {
    const { t } = usePreferences()
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <header className="flex items-center justify-evenly gap-3 ml-2 px-10 py-4 border-b md:w-full">
      {/* <h2 className="hidden md:block text-2xl  font-bold">{headerTitle ?? t("header.title")}</h2> */}
      <div className="relative w-full z-0">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder ?? t("header.placeholder")}
          className="min-w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-[#A8C3B9]"
        />
      </div>
      <div className="md:flex gap-4 items-center hidden ">
        <CiBellOn size={24} className="text-gray-500 mr-4" />
        <FaRegCalendar size={24} className="text-gray-500" />
        <div className="flex items-center gap-2">
          <div className="border-l border-gray-300 h-8"></div>
          <h4 className="hidden md:block text-md font-[inter]">{formattedDate}</h4>
        </div>
      </div>
    </header>
  );
};
export default Header;