"use client";

interface NavbarProps {
  userEmail?: string;
  isAdmin?: boolean;
  onLogout?: () => Promise<void>;
}

export default function Navbar({
  userEmail,
  isAdmin,
  onLogout,
}: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="logo">
          IMR
        </h1>

        <div className="nav-links">
          <a href="#movies">
            Movies
          </a>

          <a href="#about">
            About
          </a>

          {userEmail && (
            <>
              <span className="user-info">
                {isAdmin
                  ? "Admin"
                  : "User"}
              </span>

              <button
                className="logout-button"
                onClick={onLogout}
              >
                Log Out
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
