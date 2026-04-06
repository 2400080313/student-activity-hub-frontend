import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MetricCard from '../components/MetricCard';
import TabButton from '../components/TabButton';
import ActivityCard from '../components/ActivityCard';
import EmptyState from '../components/EmptyState';
import { createActivity, deleteActivity, fetchActivities } from '../services/activityService';
import { fetchAllRegistrations } from '../services/registrationService';

const initialForm = {
  title: '',
  description: '',
  category: 'Club',
  eventDate: '',
  eventTime: '',
  location: ''
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem('activityHubUser') || '{}');
  const [activeTab, setActiveTab] = useState('overview');
  const [activities, setActivities] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    try {
      const [activityData, registrationData] = await Promise.all([
        fetchActivities(),
        fetchAllRegistrations().catch(() => [])
      ]);
      setActivities(activityData);
      setRegistrations(registrationData);
    } catch {
      setMessage('Could not load dashboard data. Make sure backend is running.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const metrics = useMemo(() => {
    const clubs = activities.filter((item) => (item.category || '').toLowerCase().includes('club')).length;
    const events = activities.filter((item) => !(item.category || '').toLowerCase().includes('club')).length;
    const studentIds = new Set(registrations.map((item) => item?.user?.id).filter(Boolean));
    return {
      clubs,
      events,
      students: studentIds.size,
      registrations: registrations.length
    };
  }, [activities, registrations]);

  const handleLogout = () => {
    localStorage.removeItem('activityHubUser');
    navigate('/');
  };

  const handleFormChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage('');

    try {
      await createActivity(formData);
      setMessage('Activity created successfully.');
      setFormData(initialForm);
      setActiveTab(formData.category.toLowerCase().includes('club') ? 'clubs' : 'events');
      await loadData();
    } catch {
      setMessage('Failed to create activity.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteActivity(id);
      setMessage('Activity deleted successfully.');
      await loadData();
    } catch {
      setMessage('Failed to delete activity.');
    }
  };

  const clubs = activities.filter((item) => (item.category || '').toLowerCase().includes('club'));
  const events = activities.filter((item) => !(item.category || '').toLowerCase().includes('club'));

  return (
    <div className="dashboard-shell">
      <Navbar title="Activity Hub" subtitle="Administrator" userName={storedUser.name} onLogout={handleLogout} />

      <main className="dashboard-page">
        <div className="page-heading">
          <h1>Admin Dashboard</h1>
          <p>Manage clubs, events, and track student participation</p>
        </div>

        <div className="tabs-row">
          <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')}>Overview</TabButton>
          <TabButton active={activeTab === 'clubs'} onClick={() => setActiveTab('clubs')}>Clubs</TabButton>
          <TabButton active={activeTab === 'events'} onClick={() => setActiveTab('events')}>Events</TabButton>
          <TabButton active={activeTab === 'students'} onClick={() => setActiveTab('students')}>Students</TabButton>
        </div>

        {message && <div className="toast-message">{message}</div>}

        {activeTab === 'overview' && (
          <>
            <section className="metrics-grid">
              <MetricCard label="Total Clubs" value={metrics.clubs} accent="blue" subLabel="Active clubs" />
              <MetricCard label="Total Events" value={metrics.events} accent="green" subLabel="Scheduled events" />
              <MetricCard label="Students" value={metrics.students} accent="orange" subLabel="Registered students" />
              <MetricCard label="Registrations" value={metrics.registrations} accent="pink" subLabel="Total sign-ups" />
            </section>

            <section className="admin-form-card">
              <div>
                <h2>Create Activity</h2>
                <p>Add a new club or event with date, time, and location.</p>
              </div>

              <form className="activity-form" onSubmit={handleCreate}>
                <input name="title" placeholder="Title" value={formData.title} onChange={handleFormChange} required />
                <select name="category" value={formData.category} onChange={handleFormChange}>
                  <option value="Club">Club</option>
                  <option value="Event">Event</option>
                  <option value="Academic">Academic</option>
                  <option value="Arts">Arts</option>
                  <option value="Sports">Sports</option>
                </select>
                <input name="eventDate" type="date" value={formData.eventDate} onChange={handleFormChange} required />
                <input name="eventTime" type="time" value={formData.eventTime} onChange={handleFormChange} required />
                <input name="location" placeholder="Location" value={formData.location} onChange={handleFormChange} required />
                <textarea name="description" placeholder="Description" value={formData.description} onChange={handleFormChange} rows="4" required />
                <button type="submit" className="primary-button create-button" disabled={submitting}>
                  {submitting ? 'Creating...' : '+ Create Activity'}
                </button>
              </form>
            </section>
          </>
        )}

        {activeTab === 'clubs' && (
          <section className="card-grid">
            {clubs.length ? clubs.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} mode="admin" onDelete={handleDelete} />
            )) : <EmptyState title="No clubs yet" description="Create your first club from the Overview tab." />}
          </section>
        )}

        {activeTab === 'events' && (
          <section className="card-grid">
            {events.length ? events.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} mode="admin" onDelete={handleDelete} />
            )) : <EmptyState title="No events yet" description="Create your first event from the Overview tab." />}
          </section>
        )}

        {activeTab === 'students' && (
          <section className="table-card">
            <div className="table-header">
              <h2>Registered Students</h2>
              <span>{registrations.length} registrations</span>
            </div>

            {registrations.length ? (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Activity</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registrations.map((registration) => (
                      <tr key={registration.id}>
                        <td>{registration?.user?.name || 'Student'}</td>
                        <td>{registration?.user?.email || '-'}</td>
                        <td>{registration?.activity?.title || '-'}</td>
                        <td>{registration?.status || 'REGISTERED'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyState title="No student registrations yet" description="Student registrations will appear here after sign-ups." />
            )}
          </section>
        )}
      </main>
    </div>
  );
}
