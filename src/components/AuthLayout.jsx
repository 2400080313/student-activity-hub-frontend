import { HiMiniSparkles } from 'react-icons/hi2';

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="auth-page">
      <section className="auth-brand-panel">
        <div className="brand-top">
          <div className="brand-logo">
            <HiMiniSparkles />
          </div>
          <span>Activity Hub</span>
        </div>

        <div className="brand-copy">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>

        <div className="brand-stats">
          <div className="stat-card">
            <strong>50+</strong>
            <span>Active Clubs</span>
          </div>
          <div className="stat-card">
            <strong>200+</strong>
            <span>Events</span>
          </div>
          <div className="stat-card">
            <strong>1000+</strong>
            <span>Students</span>
          </div>
        </div>
      </section>

      <section className="auth-form-panel">{children}</section>
    </div>
  );
}
