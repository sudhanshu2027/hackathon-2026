import { useEffect, useState } from 'react';
import api from '../api';

export default function Dashboard() {
  const [team, setTeam] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/team/me');
        setTeam(data.team);
      } catch (e) {
        setMsg('Please login first.');
      }
    })();
  }, []);

  return (
    <div>
      <h3>Dashboard</h3>
      {msg && <div className="alert alert-warning">{msg}</div>}
      {team ? (
        <div className="card p-3">
          <h5>Your Team: {team.name} ({team.code})</h5>
          <ul>
            {team.members.map(m => <li key={m._id}>{m.name} - {m.email}</li>)}
          </ul>
        </div>
      ) : (
        <p>No team yet. Create or join one from the Team page.</p>
      )}
    </div>
  )
}
