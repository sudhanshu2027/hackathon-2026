import { useState, useEffect } from 'react';
import api from '../api';
import AdminSidebar from '../components/AdminSidebar';

export default function Admin() {
  const [secret, setSecret] = useState('');
  const [q, setQ] = useState({
    title: '',
    options: ['', '', '', ''],
    answerIndex: 0,
    marks: 10,
    round: 1,
  });
  const [board, setBoard] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [users, setUsers] = useState([]);
  const [msg, setMsg] = useState('');
  const [active, setActive] = useState('add'); // sidebar state

  // ✅ Add Question
  const addQ = async () => {
    setMsg('');
    try {
      const res = await fetch('http://localhost:4000/api/admin/addQuestion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-secret': secret,
        },
        body: JSON.stringify(q),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error');
      setMsg('✅ Added Question ID: ' + data.id);
      setQ({ title: '', options: ['', '', '', ''], answerIndex: 0, marks: 10, round: 1 });
      loadQuestions();
    } catch (e) {
      setMsg('❌ ' + e.message);
    }
  };

  // ✅ Load Leaderboard
  const loadBoard = async () => {
    setMsg('');
    try {
      const res = await fetch('http://localhost:4000/api/admin/leaderboard', {
        headers: { 'x-admin-secret': secret },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error');
      setBoard(data.leaderboard);
    } catch (e) {
      setMsg('❌ ' + e.message);
    }
  };

  // ✅ Load Questions
  const loadQuestions = async () => {
    try {
      const { data } = await api.get('/quiz/getQuestions');
      setQuestions(data.questions);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Delete Question
  const deleteQuestion = async (id) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;
    try {
      await api.delete(`/quiz/deleteQuestion?id=${id}`);
      loadQuestions();
      setMsg('🗑️ Question deleted successfully');
    } catch (err) {
      setMsg('❌ Error deleting question');
    }
  };

  // ✅ Load Users
  const loadUsers = async () => {
    setMsg('');
    try {
      const res = await fetch('http://localhost:4000/api/admin/users', {
        headers: { 'x-admin-secret': secret },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error');
      setUsers(data.users);
    } catch (e) {
      setMsg('❌ ' + e.message);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <AdminSidebar active={active} setActive={setActive} />

      {/* Main Content */}
      <div
        className="flex-grow-1 p-4"
        style={{
          background: '#f8f9fa',
          height: '100vh',
          overflowY: 'auto',
          marginLeft: '250px', // Shift content right of sidebar
        }}
      >
        <h3 className="mb-4 text-center fw-bold">
          Hackathon 2026 - Admin Dashboard
        </h3>

        <input
          className="form-control mb-3 shadow-sm"
          placeholder="Admin Secret"
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
        />

        {/* ✅ Add Question Section */}
        {active === 'add' && (
          <div className="card p-4 shadow-sm border-0">
            <h5 className="mb-3 fw-bold text-primary">Add New Question</h5>
            <input
              className="form-control my-2"
              placeholder="Question Title"
              value={q.title}
              onChange={(e) => setQ({ ...q, title: e.target.value })}
            />
            {[0, 1, 2, 3].map((i) => (
              <input
                key={i}
                className="form-control my-1"
                placeholder={`Option ${i + 1}`}
                value={q.options[i]}
                onChange={(e) => {
                  const opts = [...q.options];
                  opts[i] = e.target.value;
                  setQ({ ...q, options: opts });
                }}
              />
            ))}
            <div className="d-flex gap-2">
              <input
                type="number"
                className="form-control my-2"
                placeholder="Answer Index (0-3)"
                value={q.answerIndex}
                onChange={(e) =>
                  setQ({ ...q, answerIndex: Number(e.target.value) })
                }
              />
              <input
                type="number"
                className="form-control my-2"
                placeholder="Marks"
                value={q.marks}
                onChange={(e) =>
                  setQ({ ...q, marks: Number(e.target.value) })
                }
              />
              <input
                type="number"
                className="form-control my-2"
                placeholder="Round (1 or 2)"
                value={q.round}
                onChange={(e) =>
                  setQ({ ...q, round: Number(e.target.value) })
                }
              />
            </div>
            <button className="btn btn-primary mt-2" onClick={addQ}>
              ➕ Add Question
            </button>
          </div>
        )}

        {/* ✅ Leaderboard Section */}
        {active === 'leaderboard' && (
          <div className="card p-4 shadow-sm border-0">
            <h5 className="mb-3 fw-bold text-warning">Leaderboard</h5>
            <button className="btn btn-secondary mb-3" onClick={loadBoard}>
              🔄 Load Leaderboard
            </button>
            <table className="table table-striped align-middle">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Best</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {board.map((r, idx) => (
                  <tr key={r.userId}>
                    <td>{idx + 1}</td>
                    <td>{r.name}</td>
                    <td>{r.email}</td>
                    <td>{r.best}</td>
                    <td>{r.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ✅ Manage Questions Section */}
        {active === 'questions' && (
          <div className="card p-4 shadow-sm border-0">
            <h5 className="fw-bold text-success mb-3">Manage Questions</h5>
            <ul className="list-group">
              {questions.map((q, i) => (
                <li
                  key={q._id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span>
                    <b>R{q.round}.</b> {i + 1}. {q.title}
                  </span>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteQuestion(q._id)}
                  >
                    🗑 Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ✅ Manage Users Section */}
        {active === 'users' && (
          <div className="card p-4 shadow-sm border-0">
            <h5 className="fw-bold text-info mb-3">Manage Users</h5>
            <button className="btn btn-secondary mb-3" onClick={loadUsers}>
              🔄 Load Users
            </button>
            <table className="table table-bordered align-middle">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Team</th>
                  <th>Code</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={u._id}>
                    <td>{i + 1}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.teamId?.name || '-'}</td>
                    <td>{u.teamId?.code || '-'}</td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {msg && <div className="alert alert-info mt-3">{msg}</div>}
      </div>
    </div>
  );
}
