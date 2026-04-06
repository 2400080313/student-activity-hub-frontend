import { HiMiniSparkles } from 'react-icons/hi2';
import { LuLogOut } from 'react-icons/lu';

export default function Navbar({ title = 'Activity Hub', subtitle, userName, onLogout }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="brand-logo small">
          <HiMiniSparkles />
        </div>
        <div>
          <div className="topbar-title">{title}</div>
          <div className="topbar-subtitle">{subtitle}</div>
        </div>
      </div>

      <div className="topbar-right">
        <div className="user-info">
          <strong>{userName || 'User'}</strong>
          <span>{subtitle}</span>
        </div>
        <button className="icon-button" onClick={onLogout} title="Logout">
          <LuLogOut />
        </button>
      </div>
    </header>
  );
}
