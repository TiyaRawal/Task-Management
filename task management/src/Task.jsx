import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Inter', sans-serif;
    background: #f5f6fa;
    color: #1a1d23;
  }

  /* Layout */
  .app { display: flex; height: 100vh; overflow: hidden; }

  /* Sidebar */
  .sidebar {
    width: 240px; min-width: 240px;
    background: #111827;
    display: flex; flex-direction: column;
    padding: 0;
    color: #fff;
  }
  .sidebar-brand {
    display: flex; align-items: center; gap: 10px;
    padding: 20px 20px 24px;
    border-bottom: 1px solid #1f2937;
  }
  .brand-icon {
    width: 36px; height: 36px; border-radius: 8px;
    background: #2563eb; display: flex; align-items: center; justify-content: center;
    font-weight: 700; font-size: 13px; color: #fff; letter-spacing: 0.5px;
  }
  .brand-text { line-height: 1.2; }
  .brand-name { font-size: 15px; font-weight: 700; color: #fff; }
  .brand-sub { font-size: 11px; color: #6b7280; }

  .sidebar-nav { flex: 1; padding: 16px 12px; display: flex; flex-direction: column; gap: 2px; }
  .nav-item {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 12px; border-radius: 8px;
    font-size: 14px; font-weight: 500; color: #9ca3af;
    cursor: pointer; transition: all 0.15s;
    border: none; background: none; width: 100%; text-align: left;
  }
  .nav-item:hover { background: #1f2937; color: #e5e7eb; }
  .nav-item.active { background: #1f2937; color: #fff; }
  .nav-icon { font-size: 16px; opacity: 0.8; }

  .sidebar-footer { padding: 12px; border-top: 1px solid #1f2937; display: flex; flex-direction: column; gap: 2px; }

  /* Main */
  .main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }

  /* Topbar */
  .topbar {
    background: #fff; border-bottom: 1px solid #e5e7eb;
    padding: 0 28px; height: 64px;
    display: flex; align-items: center; gap: 16px;
  }
  .topbar-title h1 { font-size: 20px; font-weight: 700; color: #111827; }
  .topbar-title p { font-size: 13px; color: #6b7280; }
  .topbar-spacer { flex: 1; }
  .search-box {
    display: flex; align-items: center; gap: 8px;
    background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px;
    padding: 8px 14px; width: 220px;
  }
  .search-box input {
    border: none; background: none; outline: none;
    font-size: 13px; color: #374151; width: 100%;
  }
  .search-icon { color: #9ca3af; font-size: 14px; }

  .btn-primary {
    display: flex; align-items: center; gap: 6px;
    background: #2563eb; color: #fff;
    border: none; border-radius: 8px;
    padding: 9px 16px; font-size: 13px; font-weight: 600;
    cursor: pointer; transition: background 0.15s;
  }
  .btn-primary:hover { background: #1d4ed8; }

  .icon-btn {
    width: 36px; height: 36px; border-radius: 8px;
    border: 1px solid #e5e7eb; background: #fff;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; position: relative; font-size: 16px; color: #374151;
  }
  .badge {
    position: absolute; top: -4px; right: -4px;
    width: 10px; height: 10px; background: #ef4444;
    border-radius: 50%; border: 2px solid #fff;
  }
  .avatar {
    width: 36px; height: 36px; border-radius: 50%;
    background: #2563eb; color: #fff; font-weight: 700; font-size: 13px;
    display: flex; align-items: center; justify-content: center; cursor: pointer;
  }

  /* Content */
  .content { flex: 1; overflow-y: auto; padding: 24px 28px; }

  /* Stats row */
  .stats-row { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-bottom: 24px; }
  .stat-card {
    background: #fff; border-radius: 12px; border: 1px solid #e5e7eb;
    padding: 20px 22px;
  }
  .stat-label { font-size: 12px; color: #6b7280; font-weight: 500; display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
  .stat-value { font-size: 32px; font-weight: 700; color: #111827; }
  .stat-card.todo { background: #f0f7ff; border-color: #bfdbfe; }
  .stat-card.inprog { background: #fff7ed; border-color: #fed7aa; }
  .stat-card.pending { background: #fffbeb; border-color: #fde68a; }
  .stat-card.done { background: #f0fdf4; border-color: #bbf7d0; }

  /* Two-column layout */
  .two-col { display: grid; grid-template-columns: 1fr 320px; gap: 20px; }

  /* Cards */
  .card {
    background: #fff; border-radius: 12px; border: 1px solid #e5e7eb;
    padding: 22px;
  }
  .card-header {
    display: flex; align-items: center; gap: 8px;
    font-size: 15px; font-weight: 700; color: #111827;
    margin-bottom: 18px;
  }
  .card-header-icon { font-size: 16px; color: #6b7280; }

  /* Team workload */
  .member-row {
    display: flex; align-items: center; gap: 14px;
    padding: 12px 0; border-bottom: 1px solid #f3f4f6;
  }
  .member-row:last-child { border-bottom: none; }
  .member-avatar {
    width: 38px; height: 38px; border-radius: 50%;
    background: #2563eb; color: #fff; font-weight: 700; font-size: 12px;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .member-info { flex: 1; min-width: 0; }
  .member-name { font-size: 13px; font-weight: 600; color: #111827; }
  .member-role { font-size: 11px; color: #9ca3af; }
  .member-tasks { font-size: 11px; color: #6b7280; margin-right: 8px; white-space: nowrap; }
  .member-tasks span { font-size: 16px; font-weight: 700; color: #111827; display: block; }
  .progress-wrap { flex: 1; display: flex; align-items: center; gap: 10px; }
  .progress-bar { flex: 1; height: 7px; background: #e5e7eb; border-radius: 4px; overflow: hidden; }
  .progress-fill { height: 100%; background: #22c55e; border-radius: 4px; }
  .progress-count { font-size: 12px; color: #22c55e; font-weight: 600; white-space: nowrap; text-align: right; }
  .progress-sub { font-size: 10px; color: #9ca3af; }

  /* Activity */
  .activity-item {
    padding: 12px; border-radius: 8px; margin-bottom: 8px;
  }
  .activity-item:last-child { margin-bottom: 0; }
  .activity-item.green { background: #f0fdf4; }
  .activity-item.orange { background: #fff7ed; }
  .activity-item.blue { background: #eff6ff; }
  .activity-item.yellow { background: #fffbeb; }
  .act-header { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #111827; margin-bottom: 3px; }
  .act-name { font-weight: 700; }
  .act-icon { font-size: 14px; }
  .act-desc { font-size: 12px; color: #6b7280; margin-bottom: 3px; }
  .act-time { font-size: 11px; color: #9ca3af; }

  /* Tasks page */
  .page-actions { display: flex; gap: 10px; align-items: center; margin-bottom: 20px; }
  .filter-btn {
    padding: 7px 14px; border-radius: 7px; font-size: 13px; font-weight: 500;
    border: 1px solid #e5e7eb; background: #fff; cursor: pointer; color: #374151;
    transition: all 0.15s;
  }
  .filter-btn.active { background: #2563eb; color: #fff; border-color: #2563eb; }
  .filter-btn:hover:not(.active) { background: #f9fafb; }

  .task-list { display: flex; flex-direction: column; gap: 10px; }
  .task-item {
    background: #fff; border: 1px solid #e5e7eb; border-radius: 10px;
    padding: 16px 18px; display: flex; align-items: center; gap: 14px;
    transition: box-shadow 0.15s;
  }
  .task-item:hover { box-shadow: 0 2px 8px rgba(0,0,0,0.07); }
  .task-check {
    width: 18px; height: 18px; border-radius: 50%; border: 2px solid #d1d5db;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; cursor: pointer;
  }
  .task-check.done { background: #22c55e; border-color: #22c55e; color: #fff; font-size: 10px; }
  .task-body { flex: 1; min-width: 0; }
  .task-title { font-size: 14px; font-weight: 600; color: #111827; margin-bottom: 3px; }
  .task-title.done { text-decoration: line-through; color: #9ca3af; }
  .task-meta { display: flex; gap: 12px; font-size: 12px; color: #9ca3af; }
  .task-tag {
    font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 20px;
  }
  .tag-todo { background: #dbeafe; color: #1d4ed8; }
  .tag-inprog { background: #ffedd5; color: #c2410c; }
  .tag-pending { background: #fef3c7; color: #92400e; }
  .tag-done { background: #dcfce7; color: #15803d; }
  .task-assignee {
    width: 28px; height: 28px; border-radius: 50%;
    background: #6366f1; color: #fff; font-size: 10px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
  }
  .task-priority { font-size: 11px; padding: 2px 8px; border-radius: 20px; font-weight: 600; }
  .pri-high { background: #fee2e2; color: #dc2626; }
  .pri-med { background: #fef3c7; color: #d97706; }
  .pri-low { background: #dcfce7; color: #16a34a; }

  /* Modal */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.4);
    display: flex; align-items: center; justify-content: center; z-index: 100;
  }
  .modal {
    background: #fff; border-radius: 14px; padding: 28px;
    width: 480px; max-width: 95vw;
    box-shadow: 0 20px 60px rgba(0,0,0,0.18);
  }
  .modal-title { font-size: 18px; font-weight: 700; color: #111827; margin-bottom: 20px; }
  .form-group { margin-bottom: 16px; }
  .form-label { font-size: 13px; font-weight: 600; color: #374151; margin-bottom: 6px; display: block; }
  .form-input {
    width: 100%; padding: 9px 12px; border: 1px solid #d1d5db; border-radius: 8px;
    font-size: 13px; color: #111827; outline: none; font-family: inherit;
    transition: border-color 0.15s;
  }
  .form-input:focus { border-color: #2563eb; }
  .form-select { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 10px center; }
  .modal-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 24px; }
  .btn-cancel {
    padding: 9px 18px; border-radius: 8px; font-size: 13px; font-weight: 600;
    border: 1px solid #d1d5db; background: #fff; cursor: pointer; color: #374151;
  }
  .btn-cancel:hover { background: #f9fafb; }

  /* Team page */
  .team-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
  .team-card {
    background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;
    padding: 24px; text-align: center;
    transition: box-shadow 0.15s;
  }
  .team-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
  .team-avatar {
    width: 64px; height: 64px; border-radius: 50%;
    background: #2563eb; color: #fff; font-size: 22px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 12px;
  }
  .team-name { font-size: 15px; font-weight: 700; color: #111827; }
  .team-role { font-size: 12px; color: #6b7280; margin: 3px 0 14px; }
  .team-stats { display: flex; justify-content: center; gap: 24px; margin-bottom: 16px; }
  .tstat { text-align: center; }
  .tstat-val { font-size: 18px; font-weight: 700; color: #111827; }
  .tstat-lbl { font-size: 11px; color: #9ca3af; }
  .team-prog-bar { height: 6px; background: #e5e7eb; border-radius: 3px; overflow: hidden; margin-bottom: 6px; }
  .team-prog-fill { height: 100%; background: #22c55e; border-radius: 3px; }
  .team-prog-label { font-size: 11px; color: #6b7280; }
  .btn-outline {
    width: 100%; padding: 8px; border-radius: 7px;
    border: 1px solid #e5e7eb; background: #fff;
    font-size: 13px; font-weight: 600; color: #374151; cursor: pointer;
  }
  .btn-outline:hover { background: #f9fafb; }

  /* Reports */
  .reports-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 20px; }
  .bar-chart { display: flex; align-items: flex-end; gap: 10px; height: 160px; padding-top: 16px; }
  .bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; }
  .bar {
    width: 100%; border-radius: 5px 5px 0 0;
    background: #2563eb; transition: opacity 0.15s;
  }
  .bar:hover { opacity: 0.8; }
  .bar-label { font-size: 11px; color: #9ca3af; }
  .bar-val { font-size: 11px; color: #374151; font-weight: 600; }

  .donut-wrap { display: flex; align-items: center; gap: 24px; }
  .donut-legend { display: flex; flex-direction: column; gap: 10px; }
  .legend-item { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #374151; }
  .legend-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }

  .metric-row { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; margin-bottom: 20px; }
  .metric-card {
    background: #fff; border: 1px solid #e5e7eb; border-radius: 10px;
    padding: 16px; text-align: center;
  }
  .metric-val { font-size: 26px; font-weight: 700; color: #111827; }
  .metric-lbl { font-size: 12px; color: #9ca3af; margin-top: 2px; }
  .metric-change { font-size: 12px; font-weight: 600; margin-top: 4px; }
  .up { color: #16a34a; }
  .down { color: #dc2626; }

  .table { width: 100%; border-collapse: collapse; }
  .table th {
    text-align: left; font-size: 12px; color: #9ca3af; font-weight: 600;
    padding: 0 0 10px; border-bottom: 1px solid #e5e7eb;
  }
  .table td {
    padding: 12px 0; font-size: 13px; color: #374151;
    border-bottom: 1px solid #f3f4f6;
  }
  .table tr:last-child td { border-bottom: none; }

  .scrollbar-thin::-webkit-scrollbar { width: 5px; }
  .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
  .scrollbar-thin::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 3px; }

  /* Responsive */
  @media (max-width: 1024px) {
    .stats-row { grid-template-columns: repeat(2, 1fr); }
    .two-col { grid-template-columns: 1fr; }
    .reports-grid { grid-template-columns: 1fr; }
  }

  @media (max-width: 768px) {
    .app { flex-direction: column; height: auto; min-height: 100vh; }
    .sidebar {
      width: 100%; min-width: 100%;
      padding-bottom: 10px;
    }
    .sidebar-nav { flex-direction: row; overflow-x: auto; }
    .sidebar-footer { display: none; }

    .topbar {
      height: auto;
      padding: 14px;
      flex-wrap: wrap;
    }
    .topbar-spacer { display: none; }
    .search-box { width: 100%; order: 3; }

    .content { padding: 14px; }
    .stats-row { grid-template-columns: 1fr; }
    .metric-row { grid-template-columns: 1fr; }
    .task-item { align-items: flex-start; flex-wrap: wrap; }
  }

  @media (max-width: 480px) {
    .page-actions { flex-wrap: wrap; }
    .filter-btn { flex: 1 1 calc(50% - 8px); text-align: center; }
    .task-meta { flex-direction: column; gap: 4px; }
    .team-grid { grid-template-columns: 1fr; }
  }
`;

// ── Data ──────────────────────────────────────────────────────────────────────

const members = [
  { id: 1, name: "Sarah Anderson", initials: "SA", role: "Product Manager", tasks: 8, done: 6, color: "#2563eb" },
  { id: 2, name: "John Smith",     initials: "JS", role: "Frontend Developer", tasks: 5, done: 4, color: "#7c3aed" },
  { id: 3, name: "Emily Johnson",  initials: "EJ", role: "Backend Developer",  tasks: 7, done: 5, color: "#059669" },
  { id: 4, name: "Michael Chen",   initials: "MC", role: "Designer",           tasks: 6, done: 5, color: "#d97706" },
  { id: 5, name: "Lisa Brown",     initials: "LB", role: "QA Engineer",        tasks: 9, done: 7, color: "#db2777" },
];

const initTasks = [
  { id: 1, title: "Design system component library", status: "done",    priority: "high", assignee: "SA", due: "Jun 20", project: "Design" },
  { id: 2, title: "API endpoint refactoring",        status: "inprog",  priority: "high", assignee: "JS", due: "Jun 28", project: "Backend" },
  { id: 3, title: "Database optimization task",      status: "todo",    priority: "med",  assignee: "EJ", due: "Jul 2",  project: "Backend" },
  { id: 4, title: "Mobile UI review and feedback",   status: "pending", priority: "med",  assignee: "MC", due: "Jun 30", project: "Design" },
  { id: 5, title: "Write onboarding documentation",  status: "todo",    priority: "low",  assignee: "LB", due: "Jul 5",  project: "Docs" },
  { id: 6, title: "Set up CI/CD pipeline",           status: "inprog",  priority: "high", assignee: "JS", due: "Jun 27", project: "DevOps" },
  { id: 7, title: "User acceptance testing",         status: "pending", priority: "med",  assignee: "LB", due: "Jul 8",  project: "QA" },
  { id: 8, title: "Performance benchmarking",        status: "todo",    priority: "low",  assignee: "EJ", due: "Jul 10", project: "Backend" },
];

const activity = [
  { color: "green",  icon: "✓", name: "Sarah Anderson", action: "completed",   desc: "Design system component library", time: "2 hours ago" },
  { color: "orange", icon: "⏱", name: "John Smith",      action: "started",    desc: "API endpoint refactoring",        time: "4 hours ago" },
  { color: "blue",   icon: "+", name: "Emily Johnson",   action: "created",    desc: "Database optimization task",      time: "1 day ago" },
  { color: "yellow", icon: "⚠", name: "Michael Chen",   action: "pending",    desc: "Mobile UI review and feedback",   time: "1 day ago" },
];

// ── Small helpers ─────────────────────────────────────────────────────────────

const statusLabel = { todo: "To Do", inprog: "In Progress", pending: "Pending", done: "Completed" };
const statusTag   = { todo: "tag-todo", inprog: "tag-inprog", pending: "tag-pending", done: "tag-done" };
const priorityCls = { high: "pri-high", med: "pri-med", low: "pri-low" };

// ── Pages ─────────────────────────────────────────────────────────────────────

function Dashboard({ tasks }) {
  const counts = { todo: 0, inprog: 0, pending: 0, done: 0 };
  tasks.forEach(t => counts[t.status]++);

  return (
    <>
      <div className="stats-row">
        <div className="stat-card todo">
          <div className="stat-label">To Do <span>⊞</span></div>
          <div className="stat-value">{counts.todo}</div>
        </div>
        <div className="stat-card inprog">
          <div className="stat-label">In Progress <span>⏱</span></div>
          <div className="stat-value">{counts.inprog}</div>
        </div>
        <div className="stat-card pending">
          <div className="stat-label">Pending <span>⚠</span></div>
          <div className="stat-value">{counts.pending}</div>
        </div>
        <div className="stat-card done">
          <div className="stat-label">Completed <span>✓</span></div>
          <div className="stat-value">{counts.done}</div>
        </div>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-header"><span className="card-header-icon">👥</span> Team Workload</div>
          {members.map(m => (
            <div key={m.id} className="member-row">
              <div className="member-avatar" style={{ background: m.color }}>{m.initials}</div>
              <div className="member-info">
                <div className="member-name">{m.name}</div>
                <div className="member-role">{m.role}</div>
              </div>
              <div className="member-tasks">Tasks<span>{m.tasks}</span></div>
              <div className="progress-wrap">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(m.done/m.tasks)*100}%` }} />
                </div>
                <div>
                  <div className="progress-count">{m.done}</div>
                  <div className="progress-sub">completed</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-header"><span className="card-header-icon">⚡</span> Recent Activity</div>
          {activity.map((a, i) => (
            <div key={i} className={`activity-item ${a.color}`}>
              <div className="act-header">
                <span className="act-icon">{a.icon}</span>
                <span className="act-name">{a.name}</span>
                <span>{a.action}</span>
              </div>
              <div className="act-desc">{a.desc}</div>
              <div className="act-time">{a.time}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function Tasks({ tasks, setTasks }) {
  const [filter, setFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: "", status: "todo", priority: "med", assignee: "SA", due: "", project: "" });

  const filtered = filter === "all" ? tasks : tasks.filter(t => t.status === filter);

  const toggleDone = (id) => setTasks(ts => ts.map(t => t.id === id ? { ...t, status: t.status === "done" ? "todo" : "done" } : t));

  const addTask = () => {
    if (!form.title.trim()) return;
    setTasks(ts => [...ts, { ...form, id: Date.now() }]);
    setShowModal(false);
    setForm({ title: "", status: "todo", priority: "med", assignee: "SA", due: "", project: "" });
  };

  const filters = ["all", "todo", "inprog", "pending", "done"];

  return (
    <>
      <div className="page-actions">
        {filters.map(f => (
          <button key={f} className={`filter-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
            {f === "all" ? "All" : statusLabel[f]}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <button className="btn-primary" onClick={() => setShowModal(true)}>+ New Task</button>
      </div>

      <div className="task-list">
        {filtered.map(t => (
          <div key={t.id} className="task-item">
            <div className={`task-check ${t.status === "done" ? "done" : ""}`} onClick={() => toggleDone(t.id)}>
              {t.status === "done" && "✓"}
            </div>
            <div className="task-body">
              <div className={`task-title ${t.status === "done" ? "done" : ""}`}>{t.title}</div>
              <div className="task-meta">
                <span>📁 {t.project}</span>
                <span>📅 {t.due}</span>
              </div>
            </div>
            <span className={`task-tag ${statusTag[t.status]}`}>{statusLabel[t.status]}</span>
            <span className={`task-priority ${priorityCls[t.priority]}`}>{t.priority.charAt(0).toUpperCase()+t.priority.slice(1)}</span>
            <div className="task-assignee">{t.assignee}</div>
          </div>
        ))}
        {filtered.length === 0 && <div style={{ textAlign: "center", padding: 40, color: "#9ca3af", fontSize: 14 }}>No tasks found.</div>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-title">Create New Task</div>
            <div className="form-group">
              <label className="form-label">Task Title</label>
              <input className="form-input" placeholder="Enter task title..." value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-input form-select" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                  {Object.entries(statusLabel).map(([v,l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select className="form-input form-select" value={form.priority} onChange={e => setForm({...form, priority: e.target.value})}>
                  <option value="high">High</option>
                  <option value="med">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Assignee</label>
                <select className="form-input form-select" value={form.assignee} onChange={e => setForm({...form, assignee: e.target.value})}>
                  {members.map(m => <option key={m.id} value={m.initials}>{m.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Due Date</label>
                <input type="date" className="form-input" value={form.due} onChange={e => setForm({...form, due: e.target.value})} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Project</label>
              <input className="form-input" placeholder="Project name" value={form.project} onChange={e => setForm({...form, project: e.target.value})} />
            </div>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={addTask}>Create Task</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Team() {
  return (
    <>
      <div className="metric-row">
        <div className="metric-card">
          <div className="metric-val">5</div>
          <div className="metric-lbl">Team Members</div>
          <div className="metric-change up">↑ Active</div>
        </div>
        <div className="metric-card">
          <div className="metric-val">35</div>
          <div className="metric-lbl">Total Tasks</div>
          <div className="metric-change up">↑ 12% this week</div>
        </div>
        <div className="metric-card">
          <div className="metric-val">27</div>
          <div className="metric-lbl">Completed</div>
          <div className="metric-change up">↑ 77% rate</div>
        </div>
      </div>
      <div className="team-grid">
        {members.map(m => (
          <div key={m.id} className="team-card">
            <div className="team-avatar" style={{ background: m.color }}>{m.initials}</div>
            <div className="team-name">{m.name}</div>
            <div className="team-role">{m.role}</div>
            <div className="team-stats">
              <div className="tstat"><div className="tstat-val">{m.tasks}</div><div className="tstat-lbl">Tasks</div></div>
              <div className="tstat"><div className="tstat-val">{m.done}</div><div className="tstat-lbl">Done</div></div>
              <div className="tstat"><div className="tstat-val">{Math.round((m.done/m.tasks)*100)}%</div><div className="tstat-lbl">Rate</div></div>
            </div>
            <div className="team-prog-bar">
              <div className="team-prog-fill" style={{ width: `${(m.done/m.tasks)*100}%` }} />
            </div>
            <div className="team-prog-label" style={{ marginBottom: 14 }}>Completion rate</div>
            <button className="btn-outline">View Profile</button>
          </div>
        ))}
      </div>
    </>
  );
}

function Reports({ tasks }) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun"];
  const bars   = [14, 22, 18, 30, 26, 35];
  const maxBar = Math.max(...bars);

  const counts = { todo: 0, inprog: 0, pending: 0, done: 0 };
  tasks.forEach(t => counts[t.status]++);
  const total = tasks.length || 1;

  const donutSlices = [
    { label: "Completed", val: counts.done, color: "#22c55e" },
    { label: "In Progress", val: counts.inprog, color: "#f97316" },
    { label: "To Do", val: counts.todo, color: "#3b82f6" },
    { label: "Pending", val: counts.pending, color: "#eab308" },
  ];

  // Simple SVG donut
  const r = 56, cx = 70, cy = 70;
  const circumference = 2 * Math.PI * r;
  let offset = 0;
  const slices = donutSlices.map(s => {
    const pct = s.val / total;
    const dash = pct * circumference;
    const gap  = circumference - dash;
    const el   = { ...s, dash, gap, offset };
    offset += dash;
    return el;
  });

  return (
    <>
      <div className="metric-row">
        <div className="metric-card">
          <div className="metric-val">{tasks.length}</div>
          <div className="metric-lbl">Total Tasks</div>
          <div className="metric-change up">↑ 18% vs last month</div>
        </div>
        <div className="metric-card">
          <div className="metric-val">{Math.round((counts.done/total)*100)}%</div>
          <div className="metric-lbl">Completion Rate</div>
          <div className="metric-change up">↑ 5% vs last month</div>
        </div>
        <div className="metric-card">
          <div className="metric-val">2.4d</div>
          <div className="metric-lbl">Avg Time to Complete</div>
          <div className="metric-change down">↓ 0.3d faster</div>
        </div>
      </div>

      <div className="reports-grid">
        <div className="card">
          <div className="card-header">📈 Tasks Completed (Monthly)</div>
          <div className="bar-chart">
            {bars.map((v, i) => (
              <div key={i} className="bar-col">
                <div className="bar-val">{v}</div>
                <div className="bar" style={{ height: `${(v/maxBar)*100}%`, background: i === 5 ? "#2563eb" : "#bfdbfe" }} />
                <div className="bar-label">{months[i]}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">🍩 Status Breakdown</div>
          <div className="donut-wrap">
            <svg width="140" height="140" viewBox="0 0 140 140">
              {slices.map((s, i) => (
                <circle key={i} cx={cx} cy={cy} r={r}
                  fill="none" stroke={s.color} strokeWidth="24"
                  strokeDasharray={`${s.dash} ${s.gap}`}
                  strokeDashoffset={-s.offset}
                  transform="rotate(-90, 70, 70)"
                />
              ))}
              <text x={cx} y={cy+5} textAnchor="middle" fontSize="18" fontWeight="700" fill="#111827">{tasks.length}</text>
              <text x={cx} y={cy+18} textAnchor="middle" fontSize="10" fill="#9ca3af">tasks</text>
            </svg>
            <div className="donut-legend">
              {donutSlices.map((s, i) => (
                <div key={i} className="legend-item">
                  <div className="legend-dot" style={{ background: s.color }} />
                  {s.label}: <strong>{s.val}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card" style={{ gridColumn: "1 / -1" }}>
          <div className="card-header">🏆 Team Performance</div>
          <table className="table">
            <thead>
              <tr>
                <th>Member</th><th>Role</th><th>Tasks</th><th>Completed</th><th>Rate</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {members.map(m => (
                <tr key={m.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: m.color, color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{m.initials}</div>
                      {m.name}
                    </div>
                  </td>
                  <td style={{ color: "#6b7280" }}>{m.role}</td>
                  <td><strong>{m.tasks}</strong></td>
                  <td>{m.done}</td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 60, height: 6, background: "#e5e7eb", borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ width: `${(m.done/m.tasks)*100}%`, height: "100%", background: "#22c55e", borderRadius: 3 }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{Math.round((m.done/m.tasks)*100)}%</span>
                    </div>
                  </td>
                  <td><span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: "#dcfce7", color: "#15803d" }}>Active</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

// ── App Shell ─────────────────────────────────────────────────────────────────

const navItems = [
  { id: "dashboard", icon: "⊞", label: "Dashboard" },
  { id: "tasks",     icon: "☑", label: "Tasks" },
  { id: "team",      icon: "👥", label: "Team" },
  { id: "reports",   icon: "📊", label: "Reports" },
];

const pageTitles = {
  dashboard: ["Dashboard", "Welcome back, Manager"],
  tasks:     ["Tasks", "Manage and track your tasks"],
  team:      ["Team", "Your team members and workload"],
  reports:   ["Reports", "Analytics and performance overview"],
};

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [tasks, setTasks] = useState(initTasks);
  const [search, setSearch] = useState("");

  const [title, subtitle] = pageTitles[page];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-brand">
            <div className="brand-icon">TM</div>
            <div className="brand-text">
              <div className="brand-name">TaskFlow</div>
              <div className="brand-sub">Management</div>
            </div>
          </div>
          <nav className="sidebar-nav">
            {navItems.map(n => (
              <button key={n.id} className={`nav-item ${page === n.id ? "active" : ""}`} onClick={() => setPage(n.id)}>
                <span className="nav-icon">{n.icon}</span> {n.label}
              </button>
            ))}
          </nav>
          <div className="sidebar-footer">
            <button className="nav-item"><span className="nav-icon">⚙</span> Settings</button>
            <button className="nav-item"><span className="nav-icon">↪</span> Logout</button>
          </div>
        </aside>

        {/* Main */}
        <div className="main">
          <header className="topbar">
            <div className="topbar-title">
              <h1>{title}</h1>
              <p>{subtitle}</p>
            </div>
            <div className="topbar-spacer" />
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <button className="btn-primary" onClick={() => setPage("tasks")}>+ New Task</button>
            <div className="icon-btn">🔔<div className="badge" /></div>
            <div className="avatar">M</div>
          </header>

          <main className="content scrollbar-thin">
            {page === "dashboard" && <Dashboard tasks={tasks} />}
            {page === "tasks"     && <Tasks tasks={tasks} setTasks={setTasks} />}
            {page === "team"      && <Team />}
            {page === "reports"   && <Reports tasks={tasks} />}
          </main>
        </div>
      </div>
    </>
  );
}
 
