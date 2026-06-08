import {
  Home,
  Map,
  Trophy,
  Route,
  User,
} from "lucide-react";

export default function Sidebar({ currentUser, users = [], onUserChange, onCreateUser, onDeleteUser }) {

  const scrollToSection = (id) => {
    const section =
      document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const canDeleteUser = users.length > 1;

  return (
    <div className="sidebar">

      <div className="sidebar-header">
        <h2>🌍 LifeMap</h2>
        <div className="profile-panel">
          <label htmlFor="user-select">Traveler</label>
          <select
            id="user-select"
            value={currentUser}
            onChange={(event) => onUserChange?.(event.target.value)}
          >
            {users.map((user) => (
              <option key={user} value={user}>
                {user}
              </option>
            ))}
          </select>
          <button className="add-user-btn" onClick={onCreateUser}>
            + Add
          </button>
          {canDeleteUser && (
            <button className="delete-user-btn" onClick={() => onDeleteUser?.()}>
              Delete
            </button>
          )}
        </div>
      </div>

      <nav>
        <div className="nav-item" onClick={() => scrollToSection("booking") }>
          <Route size={20} />
          Booking Center
        </div>

        <div className="nav-item" onClick={() => scrollToSection("profile") }>
          <User size={20} />
          Profile
        </div>

        <div className="nav-item" onClick={() => scrollToSection("assistant") }>
          <Map size={20} />
          Ask AI
        </div>
      </nav>

    </div>
  );
}