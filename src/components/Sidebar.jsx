import { AiOutlineSearch, AiOutlineQuestionCircle } from "react-icons/ai";
import { BsPencil } from "react-icons/bs";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AiOutlineHome, AiOutlineSetting } from "react-icons/ai";
import { BsBookmark } from "react-icons/bs";
import { BiLogOut } from "react-icons/bi";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { BsBookHalf } from "react-icons/bs";

function Sidebar({ isOpen, closeSidebar, fontSize, setFontSize }) {
  const navigate = useNavigate();
    const handleLogout = async () => {
  try {
    await signOut(auth);
    navigate("/");
  } catch (error) {
    console.error("Logout failed:", error);
  }
};

  return (
  <div
  className={`sidebar ${isOpen ? "sidebar--open" : ""}`}
>
    <div className="sidebar__logo">
      <BsBookHalf className="sidebar__logo--icon" />
      <span>Summarist</span>
    </div>

    <NavLink
  to="/for-you"
  className={({ isActive }) =>
    `sidebar__link ${isActive ? "sidebar__link--active" : ""}`
  }
  onClick={closeSidebar}
>
  <AiOutlineHome /> For You
</NavLink>
<NavLink
  to="/library"
  className={({ isActive }) =>
    `sidebar__link ${isActive ? "sidebar__link--active" : ""}`
  }
  onClick={closeSidebar}
>
  <BsBookmark /> My Library
</NavLink>

      <Link to="/highlights" className="sidebar__link">
  <BsPencil /> Highlights
</Link>

<Link to="/search" className="sidebar__link">
  <AiOutlineSearch /> Search
</Link>
 {setFontSize && (
  <div className="sidebar__font-sizes">
    {[14, 16, 20, 24].map((size) => (
      <button
        key={size}
        style={{ fontSize: `${size}px` }}
        className={fontSize === size ? "font--active" : ""}
        onClick={() => setFontSize(size)}
      >
        Aa
      </button>
    ))}
  </div>
)}
      <div className="sidebar__bottom">
  <NavLink
  to="/settings"
  className={({ isActive }) =>
    `sidebar__link ${isActive ? "sidebar__link--active" : ""}`
  }
  onClick={closeSidebar}
>
  <AiOutlineSetting /> Settings
</NavLink>
<Link to="/help" className="sidebar__link">
  <AiOutlineQuestionCircle /> Help & Support
</Link>
  <button
    type="button"
    className="sidebar__link"
    onClick={handleLogout}
  >
    <BiLogOut /> Logout
  </button>
</div>
</div>
  );
}

export default Sidebar;