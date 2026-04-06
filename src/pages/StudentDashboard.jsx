import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TabButton from '../components/TabButton';
import ActivityCard from '../components/ActivityCard';
import EmptyState from '../components/EmptyState';
import axios from 'axios';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem('activityHubUser') || '{}');

  const [activeTab, setActiveTab] = useState('clubs');
  const [activities, setActivities] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [message, setMessage] = useState('');

  // 🔥 LOAD DATA FROM BACKEND
  const loadData = async () => {
    try {
      const activityRes = await axios.get("http://localhost:9091/api/activities");
      setActivities(activityRes.data);

      if (storedUser.id) {
        const regRes = await axios.get(`http://localhost:9091/api/registrations/user/${storedUser.id}`);
        setRegistrations(regRes.data);
      }
    } catch {
      setMessage('Backend not connected.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // 🔥 FIXED: registration mapping (your backend uses activityId)
  const registeredIds = useMemo(
    () => new Set(registrations.map((item) => item.activityId)),
    [registrations]
  );

  const clubs = activities.filter((item) =>
    (item.category || '').toLowerCase().includes('club') ||
    ['arts', 'academic', 'sports'].includes((item.category || '').toLowerCase())
  );

  const events = activities.filter(
    (item) => !(item.category || '').toLowerCase().includes('club')
  );

  const handleLogout = () => {
    localStorage.removeItem('activityHubUser');
    navigate('/');
  };

  // 🔥 REGISTER FUNCTION (CONNECTED TO BACKEND)
  const handleRegister = async (activityId) => {
    try {
      if (registeredIds.has(activityId)) {
        setMessage('Already registered');
        return;
      }

      await axios.post("http://localhost:9091/api/registrations", {
        userId: storedUser.id,
        activityId: activityId
      });

      setMessage('Registered successfully');
      await loadData();
    } catch {
      setMessage('Registration failed');
    }
  };

  const dataToShow = activeTab === 'clubs' ? clubs : events;

  return (
    <div className="dashboard-shell">
      <Navbar
        title="Activity Hub"
        subtitle="Student Portal"
        userName={storedUser.name}
        onLogout={handleLogout}
      />

      <main className="dashboard-page">
        <div className="page-heading">
          <h1>Welcome back, {storedUser.name || 'Student'}!</h1>
          <p>Explore and join activities</p>
        </div>

        <div className="tabs-row">
          <TabButton active={activeTab === 'clubs'} onClick={() => setActiveTab('clubs')}>
            Clubs
          </TabButton>
          <TabButton active={activeTab === 'events'} onClick={() => setActiveTab('events')}>
            Events
          </TabButton>
        </div>

        {message && <div className="toast-message">{message}</div>}

        <section className="card-grid">
          {dataToShow.length ? dataToShow.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              mode="student"
              isRegistered={registeredIds.has(activity.id)}
              onRegister={handleRegister}
            />
          )) : (
            <EmptyState
              title={`No ${activeTab} available`}
              description={`There are no ${activeTab} right now.`}
            />
          )}
        </section>
      </main>
    </div>
  );
}