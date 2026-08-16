import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>Protected Dashboard</h2>
        <p>This page is only accessible to authenticated users.</p>
        <div className="user-details">
          <p><strong>User ID:</strong> {user?._id}</p>
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;