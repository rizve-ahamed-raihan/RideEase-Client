import { NavLink } from "react-router-dom";
import { AuthContext } from "../provider/AuthContext";
import { useContext } from "react";

const NavBar = () => {
  const { user, signOutUser } = useContext(AuthContext);

  const handleLogOut = () => {
    signOutUser()
      .then(() => {
        // optionally toast/redirect
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className="font-roboto text-[18px] font-semibold"
          onClick={() => {
            const drawer = document.getElementById("my-drawer");
            if (drawer && "checked" in drawer) {
              // @ts-ignore - daisyUI drawer checkbox
              drawer.checked = false;
            }
          }}
        >
          Home
        </NavLink>
      </li>

      {user && (
        <li>
          <NavLink to="/dashboard" className="font-roboto text-[18px] font-semibold">
            Dashboard
          </NavLink>
        </li>
      )}

      <li>
        <NavLink to="/about" className="font-roboto text-[18px] font-semibold">
          About
        </NavLink>
      </li>
      <li>
        <NavLink to="/contact" className="font-roboto text-[18px] font-semibold">
          Contact
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
      {/* Left: brand + mobile menu */}
      <div className="navbar-start">
        {/* Mobile dropdown */}
        <details className="dropdown lg:hidden">
          <summary className="btn btn-ghost" aria-label="Open menu">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </summary>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </details>

        <img src="/RideEase.png" className="h-auto w-[200px] rounded-[16px]" alt="RideEase" />
      </div>

      {/* Center: desktop links */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      {/* Right: auth area */}
      <div className="navbar-end">
        {user ? (
          // Avatar-triggered dropdown
          <details className="dropdown dropdown-end">
            <summary className="btn btn-ghost btn-circle avatar p-0" aria-label="Open user menu">
              <div className="w-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img
                  src={user.photoURL || "https://i.pravatar.cc/100"}
                  alt={user.displayName || "User avatar"}
                  referrerPolicy="no-referrer"
                />
              </div>
            </summary>

            <ul className="menu menu-sm dropdown-content mt-3 bg-base-100 rounded-box shadow z-[1] w-52 p-2">
              <li className="menu-title">
                <span>{user.displayName || "Account"}</span>
              </li>
              <li>
                <NavLink to="/dashboard">Dashboard</NavLink>
              </li>
              <li>
                <NavLink to="/profile">Profile</NavLink>
              </li>
              <li>
                <button type="button" onClick={handleLogOut}>
                  Logout
                </button>
              </li>
            </ul>
          </details>
        ) : (
          <NavLink to="/login">
            <button className="btn bg-[#19a69f] text-white font-bold w-[100px] h-[40px] text-[16px]">
              Login
            </button>
          </NavLink>
        )}
      </div>
    </div>
  );
};

export default NavBar;
