import { FaPlusCircle, FaTrophy, FaQuestionCircle, FaUsers } from "react-icons/fa";

export default function AdminSidebar({ active, setActive }) {
  const items = [
    { id: 'add', label: 'Add Question', icon: <FaPlusCircle /> },
    { id: 'leaderboard', label: 'Leaderboard', icon: <FaTrophy /> },
    { id: 'questions', label: 'Manage Questions', icon: <FaQuestionCircle /> },
    { id: 'users', label: 'Manage Users', icon: <FaUsers /> },
  ];

  return (
    <div
      className="d-flex flex-column p-3 text-white"
      style={{
        height: '100vh',
        width: '250px',
        position: 'fixed',
        top: 0,
        left: 0,
        background: 'linear-gradient(180deg, #1e1f29, #121318)',
        boxShadow: '3px 0 10px rgba(0, 0, 0, 0.5)',
        zIndex: 10,
      }}
    >
      <div
        className="text-center mb-4 pb-3 border-bottom border-secondary"
        style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '0.5px' }}
      >
        ⚙️ Admin Panel
      </div>

      {items.map((item) => (
        <button
          key={item.id}
          className={`btn text-start mb-2 d-flex align-items-center gap-2 ${
            active === item.id ? 'btn-primary' : 'btn-outline-light'
          }`}
          style={{
            fontWeight: '500',
            borderRadius: '10px',
            borderWidth: '1.5px',
            padding: '10px 12px',
            transition: '0.3s all ease',
            background: active === item.id ? '#007bff' : 'transparent',
          }}
          onClick={() => setActive(item.id)}
          onMouseEnter={(e) => {
            if (active !== item.id) e.currentTarget.style.background = '#343a40';
          }}
          onMouseLeave={(e) => {
            if (active !== item.id) e.currentTarget.style.background = 'transparent';
          }}
        >
          <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}

      <div
        className="mt-auto text-center pt-3 border-top border-secondary"
        style={{ fontSize: '0.85rem', opacity: 0.8 }}
      >
        © 2026 Hackathon Admin
      </div>
    </div>
  );
}
