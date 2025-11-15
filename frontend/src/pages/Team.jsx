import { useState, useEffect } from 'react';

export default function Team() {
  const [teamName, setTeamName] = useState('');
  const [teamCode, setTeamCode] = useState('');
  const [msg, setMsg] = useState('');
  const [team, setTeam] = useState(null);

  // ✅ Create new team
  const createTeam = async () => {
    setMsg('');
    try {
      const res = await fetch('http://localhost:4000/api/team/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
       body: JSON.stringify({ teamName }),

      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error creating team');
      setMsg(`✅ Team "${data.name}" created! Code: ${data.code}`);
      setTeam(data);
      setTeamName('');
    } catch (err) {
      setMsg(`❌ ${err.message}`);
    }
  };

  // ✅ Join existing team
  const joinTeam = async () => {
    setMsg('');
    try {
      const res = await fetch('http://localhost:4000/api/team/join', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ code: teamCode }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error joining team');
      setMsg(`✅ Joined team "${data.team}" successfully!`);
      loadTeam();
      setTeamCode('');
    } catch (err) {
      setMsg(`❌ ${err.message}`);
    }
  };

  // ✅ Load user’s team
  const loadTeam = async () => {
    try {
      const res = await fetch('http://localhost:4000/api/team/me', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setTeam(data);
      setMsg('');
    } catch (err) {
      setTeam(null);
      setMsg(err.message);
    }
  };

  useEffect(() => {
    loadTeam();
  }, []);

  return (
    <div className="container py-5" style={{ position: 'relative', zIndex: 1 }}>
      {/* Hero Section */}
      <div className="text-center mb-5" style={{ zIndex: 1 }}>
        <h1 className="fw-bold display-5 text-gradient">Team Management</h1>
        <p className="text-muted fs-5">
          Create or join your hackathon team and view all members
        </p>
      </div>

      {/* Team Actions */}
      <div className="row justify-content-center mb-5" style={{ zIndex: 1 }}>
        {/* Create Team Card */}
        <div className="col-md-5 mb-4">
          <div className="card glass-card shadow-lg p-4" style={{ zIndex: 1 }}>
            <h4 className="text-dark mb-3">✨ Create Team</h4>
            <input
              className="form-control form-control-lg mb-3"
              placeholder="Enter Team Name"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
            />
            <button
              className="btn btn-primary w-100 py-2 fw-bold glow-btn"
              onClick={createTeam}
            >
              Create
            </button>
          </div>
        </div>

        {/* Join Team Card */}
        <div className="col-md-5 mb-4">
          <div className="card glass-card shadow-lg p-4" style={{ zIndex: 1 }}>
            <h4 className="text-dark mb-3">🤝 Join Team</h4>
            <input
              className="form-control form-control-lg mb-3"
              placeholder="Enter Team Code"
              value={teamCode}
              onChange={(e) => setTeamCode(e.target.value)}
            />
            <button
              className="btn btn-success w-100 py-2 fw-bold glow-btn"
              onClick={joinTeam}
            >
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Message Box */}
      {msg && (
        <div
          className={`alert mt-3 shadow-sm ${msg.startsWith('✅') ? 'alert-success' : 'alert-info'}`}
          style={{ zIndex: 0 }}
        >
          {msg}
        </div>
      )}

      {/* Team Info */}
      <div className="team-section mt-5" style={{ zIndex: 1 }}>
        <h3 className="mb-4 fw-semibold border-bottom pb-2">👥 My Team</h3>
        {team ? (
          <div
            className="card shadow-lg border-0 rounded-4 p-4 team-card"
            style={{ zIndex: 1 }}
          >
            <div className="d-flex justify-content-between align-items-center">
              <h4 className="fw-bold text-primary">
                {team.name || team.teamName}
              </h4>
              <span className="badge bg-dark fs-6 px-3 py-2">
                Code: {team.code}
              </span>
            </div>
            <hr />
            <h5 className="mt-3 mb-3">Members</h5>
            <ul className="list-group list-group-flush">
              {team.members && team.members.length > 0 ? (
                team.members.map((m) => (
                  <li key={m.id || m._id} className="list-group-item py-2">
                    <strong>{m.name}</strong>
                    <br />
                    <small className="text-muted">{m.email}</small>
                  </li>
                ))
              ) : (
                <li className="list-group-item text-muted">No members yet</li>
              )}
            </ul>
          </div>
        ) : (
          <p className="text-muted mt-3">
            You are not part of any team yet.
          </p>
        )}
      </div>

      {/* Custom CSS */}
      <style jsx>{`
        .text-gradient {
          background: linear-gradient(90deg, #007bff, #6610f2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .glass-card {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.82);
          border: 1px solid rgba(255, 255, 255, 0.3);
          transition: all 0.3s ease-in-out;
          z-index: 1;
        }
        .glass-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
          z-index: 2;
        }
        .glow-btn {
          transition: all 0.3s ease-in-out;
          z-index: 1;
        }
        .glow-btn:hover {
          box-shadow: 0 0 10px rgba(0, 123, 255, 0.3);
        }
        .team-card {
          background: linear-gradient(145deg, #ffffff, #f5f7fa);
          border-radius: 16px;
          z-index: 1;
        }
      `}</style>
    </div>
  );
}
