import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #ecf0f1', paddingBottom: '20px' }}>
        <h2>University Dashboard</h2>
        <div>
          <button onClick={() => navigate('/upload')} style={{ marginRight: '10px', padding: '8px 15px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Upload Note
          </button>
          <button onClick={handleLogout} style={{ padding: '8px 15px', backgroundColor: '#c0392b', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </div>
      <div style={{ marginTop: '30px' }}>
        <h3>Welcome Back!</h3>
        <p style={{ color: '#7f8c8d' }}>Your notes feed and collaborative documents will appear here.</p>
      </div>
    </div>
  );
}