import { FiCalendar, FiClock, FiMapPin, FiUsers } from 'react-icons/fi';

export default function ActivityCard({ activity, mode = 'student', isRegistered = false, onRegister, onDelete }) {
  const type = (activity.category || 'Activity').toLowerCase();
  const accentClass =
    type.includes('art') ? 'pink' :
    type.includes('academic') ? 'blue' :
    type.includes('sports') ? 'green' :
    type.includes('club') ? 'blue' :
    'sunset';

  return (
    <article className={`activity-card ${accentClass}`}>
      <div className="activity-card-header">
        <span className="activity-type">{activity.category || 'Activity'}</span>
        <h3>{activity.title}</h3>
      </div>

      <div className="activity-card-body">
        <p>{activity.description || 'No description provided yet.'}</p>

        <div className="activity-meta">
          <div><FiCalendar /> {activity.eventDate || '-'}</div>
          <div><FiClock /> {activity.eventTime || '-'}</div>
          <div><FiMapPin /> {activity.location || '-'}</div>
          <div><FiUsers /> 0 participants</div>
        </div>
      </div>

      <div className="activity-card-footer">
        {mode === 'student' ? (
          <button
            className={`primary-button ${isRegistered ? 'success' : ''}`}
            disabled={isRegistered}
            onClick={() => onRegister?.(activity.id)}
          >
            {isRegistered ? 'Registered' : 'Register for Event'}
          </button>
        ) : (
          <button className="danger-button" onClick={() => onDelete?.(activity.id)}>
            Delete
          </button>
        )}
      </div>
    </article>
  );
}
