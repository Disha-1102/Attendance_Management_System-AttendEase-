import { useState, useEffect, useCallback, useMemo } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// MASTER DATA — 72 Students, TE AI & DS 2025-26
// ─────────────────────────────────────────────────────────────────────────────
const STUDENTS = [
  { key:"s1",  roll:"43101", name:"Kokane Ishwar Vijaykumar" },
  { key:"s2",  roll:"43102", name:"Nikam Rudresh Yogesh" },
  { key:"s3",  roll:"43103", name:"Barate Shrisant Ramakant" },
  { key:"s4",  roll:"43104", name:"Dipke Sakshi Nilesh" },
  { key:"s5",  roll:"43105", name:"Bhole Nandini Ashok" },
  { key:"s6",  roll:"43106", name:"Gurav Shravani Satish" },
  { key:"s7",  roll:"43107", name:"Biradar Janak Yuvraj" },
  { key:"s8",  roll:"43108", name:"Vaibhav A Kulkarni" },
  { key:"s9",  roll:"43109", name:"Munde Prasad Vishnu" },
  { key:"s10", roll:"43110", name:"Akashe Vaishnavi Sidramappa" },
  { key:"s11", roll:"43111", name:"Bhadane Yashshree Devidas" },
  { key:"s12", roll:"43112", name:"Jagtap Sakshi Shantaram" },
  { key:"s13", roll:"43113", name:"Chaudhari Disha Umesh" },
  { key:"s14", roll:"43114", name:"Pranali Shridhar Dhore" },
  { key:"s15", roll:"43115", name:"Shravani Dabhade" },
  { key:"s16", roll:"43116", name:"Phadtare Aryan Vijay" },
  { key:"s17", roll:"43117", name:"Waykule Yogiraj Dattatray" },
  { key:"s18", roll:"43118", name:"Patil Praful Sunil" },
  { key:"s19", roll:"43119", name:"Kumbhar Aashish Shivaji" },
  { key:"s20", roll:"43120", name:"Koli Prathmesh Muralidhar" },
  { key:"s21", roll:"43121", name:"Singh Manjeet Avtar" },
  { key:"s22", roll:"43122", name:"Shrivastava Nikhil Chanchal" },
  { key:"s23", roll:"43123", name:"Wandre Daksh Mukund" },
  { key:"s24", roll:"43124", name:"Nanaware Manish Hanamant" },
  { key:"s25", roll:"43125", name:"Dahake Sarvesh Atul" },
  { key:"s26", roll:"43126", name:"Pardeshi Eshika Rahulsing" },
  { key:"s27", roll:"43127", name:"Rajput Sneha Deepak" },
  { key:"s28", roll:"43128", name:"Riya Chauhan" },
  { key:"s29", roll:"43129", name:"Ausekar Sakshi Pravin" },
  { key:"s30", roll:"43130", name:"Pawar Tejas Satyawan" },
  { key:"s31", roll:"43131", name:"Upadhye Abhijeet Jayant" },
  { key:"s32", roll:"43132", name:"Bagul Siddharth Vilas" },
  { key:"s33", roll:"43133", name:"Ainesh Suresh" },
  { key:"s34", roll:"43134", name:"Lakare Parth Dilip" },
  { key:"s35", roll:"43135", name:"Dingar Sarthak Devilal" },
  { key:"s36", roll:"43136", name:"Naziya Sayyad" },
  { key:"s37", roll:"43137", name:"Isha Borole" },
  { key:"s38", roll:"43138", name:"Patil Siddhi Shrikant" },
  { key:"s39", roll:"43139", name:"Chawdi Petrina Melissa Francis" },
  { key:"s40", roll:"43140", name:"Bhiste Lavanya Rajkumar" },
  { key:"s41", roll:"43141", name:"Pranali Dhanashing Veer" },
  { key:"s42", roll:"43142", name:"Wanjari Kartiki Maruti" },
  { key:"s43", roll:"43143", name:"Nanaware Kshitija Pandurang" },
  { key:"s44", roll:"43144", name:"Ronit Ravindranath Tayade" },
  { key:"s45", roll:"43145", name:"Singh Nitin Devendra" },
  { key:"s46", roll:"43146", name:"More Sneha Ranjeet" },
  { key:"s47", roll:"43147", name:"Patil Divya Raosaheb" },
  { key:"s48", roll:"43148", name:"Thorat Om Umesh" },
  { key:"s49", roll:"43149", name:"Thakre Ashwini Megharaj" },
  { key:"s50", roll:"43150", name:"Sugave Omkar Santosh" },
  { key:"s51", roll:"43151", name:"Kurwar Ronak Mallikarjun" },
  { key:"s52", roll:"43152", name:"Patil Krushna Sunil" },
  { key:"s53", roll:"43153", name:"Jadhav Bhargavi Baban" },
  { key:"s54", roll:"43154", name:"Jare Shravani Prashant" },
  { key:"s55", roll:"43155", name:"Neha Nirvesh Kumar Sharma" },
  { key:"s56", roll:"43156", name:"Savale Kartikee Rajesh" },
  { key:"s57", roll:"43157", name:"Shlok S Jha" },
  { key:"s58", roll:"43158", name:"Sarthak Sachin Jadhav" },
  { key:"s59", roll:"43159", name:"Bergaad Krushna Subhash" },
  { key:"s60", roll:"43160", name:"Thete Pranav Balaseb" },
  { key:"s61", roll:"43161", name:"Tengle Nikita Sambhaji" },
  { key:"s62", roll:"43162", name:"Samruddhi Girish Patil" },
  { key:"s63", roll:"43163", name:"Wagh Mansi Ram" },
  { key:"s64", roll:"43164", name:"Yawale Samruddhi Sanjay" },
  { key:"s65", roll:"43165", name:"Arya Vijay Sakore" },
  { key:"s66", roll:"43166", name:"Tiwari Shruti Sujeet" },
  { key:"s67", roll:"43167", name:"Gurav Geetanjali Vijaykumar" },
  { key:"s68", roll:"43168", name:"Kate Soham Shailendra" },
  { key:"s69", roll:"43169", name:"Surshetwar Yuvraj Balasaheb" },
  { key:"s70", roll:"43170", name:"Jiinde Sanika Ramesh" },
  { key:"s71", roll:"43171", name:"Shekokar Aniket Sarang" },
  { key:"s72", roll:"43172", name:"Pawar Dipali Vitthal" },
];

const SUBJECTS = [
  "Data Science","Cyber Security","Natural Language Processing",
  "Artificial Neural Networks","SL I","SL II"
];

// ─────────────────────────────────────────────────────────────────────────────
// STORAGE HELPERS
// ─────────────────────────────────────────────────────────────────────────────
const load = (k,def) => { try { const v=localStorage.getItem(k); return v?JSON.parse(v):def; } catch { return def; } };
const save = (k,v)   => { try { localStorage.setItem(k,JSON.stringify(v)); } catch {} };

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  bg:"#0f172a", sidebar:"#0a1628", card:"#1e293b", border:"#1e3a5f",
  blue:"#3b82f6", blueDark:"#1d4ed8", blueLight:"#60a5fa",
  text:"#f1f5f9", muted:"#94a3b8", faint:"#334155",
  green:"#10b981", amber:"#f59e0b", red:"#ef4444", cyan:"#06b6d4",
};

// ─────────────────────────────────────────────────────────────────────────────
// GLOBAL STYLES
// ─────────────────────────────────────────────────────────────────────────────
const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Outfit',sans-serif;background:#0f172a;color:#f1f5f9;-webkit-font-smoothing:antialiased}
::-webkit-scrollbar{width:5px;height:5px}
::-webkit-scrollbar-track{background:#0a1628}
::-webkit-scrollbar-thumb{background:#1d4ed8;border-radius:99px}
input,select,textarea{font-family:'Outfit',sans-serif}
@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideIn{from{transform:translateX(120px);opacity:0}to{transform:translateX(0);opacity:1}}
.fade-up{animation:fadeUp .3s ease both}
.nav-btn:hover{background:rgba(59,130,246,.12)!important;color:#93c5fd!important}
.nav-btn.active{background:#1d4ed8!important;color:#fff!important;box-shadow:0 4px 14px rgba(29,78,216,.4)}
.row-hover:hover{background:rgba(59,130,246,.06)!important}
.btn-primary{background:#2563eb;color:#fff;border:none;padding:10px 20px;border-radius:8px;font-family:'Outfit',sans-serif;font-size:14px;font-weight:600;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:6px}
.btn-primary:hover{background:#1d4ed8;transform:translateY(-1px);box-shadow:0 6px 20px rgba(37,99,235,.4)}
.btn-primary:active{transform:none}
.btn-primary:disabled{opacity:.45;cursor:not-allowed;transform:none;box-shadow:none}
.btn-secondary{background:rgba(59,130,246,.1);color:#93c5fd;border:1px solid #1e3a5f;padding:8px 16px;border-radius:8px;font-family:'Outfit',sans-serif;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:6px}
.btn-secondary:hover{background:rgba(59,130,246,.2);border-color:#3b82f6}
.btn-sm{padding:6px 12px!important;font-size:12px!important}
.btn-danger{background:rgba(239,68,68,.12);color:#f87171;border:1px solid rgba(239,68,68,.25);padding:6px 12px;border-radius:7px;font-family:'Outfit',sans-serif;font-size:12px;font-weight:600;cursor:pointer;transition:all .2s}
.btn-danger:hover{background:rgba(239,68,68,.22)}
.btn-success{background:rgba(16,185,129,.12);color:#34d399;border:1px solid rgba(16,185,129,.25);padding:6px 12px;border-radius:7px;font-family:'Outfit',sans-serif;font-size:12px;font-weight:600;cursor:pointer;transition:all .2s}
.btn-success:hover{background:rgba(16,185,129,.22)}
.btn-download{background:rgba(6,182,212,.12);color:#22d3ee;border:1px solid rgba(6,182,212,.25);padding:8px 16px;border-radius:8px;font-family:'Outfit',sans-serif;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:6px}
.btn-download:hover{background:rgba(6,182,212,.22)}
.form-input{width:100%;background:#0f172a;border:1.5px solid #1e3a5f;border-radius:8px;padding:10px 14px;color:#f1f5f9;font-family:'Outfit',sans-serif;font-size:14px;outline:none;transition:all .2s}
.form-input:focus{border-color:#3b82f6;box-shadow:0 0 0 3px rgba(59,130,246,.15)}
.form-input::placeholder{color:#475569}
.form-input:disabled{opacity:.45;cursor:not-allowed}
.chip{display:inline-flex;align-items:center;padding:3px 10px;border-radius:99px;font-size:11px;font-weight:700;text-transform:capitalize}
.chip-pending{background:rgba(245,158,11,.15);color:#fbbf24;border:1px solid rgba(245,158,11,.3)}
.chip-approved{background:rgba(16,185,129,.15);color:#34d399;border:1px solid rgba(16,185,129,.3)}
.chip-rejected{background:rgba(239,68,68,.15);color:#f87171;border:1px solid rgba(239,68,68,.3)}
.chip-regular{background:rgba(16,185,129,.15);color:#34d399;border:1px solid rgba(16,185,129,.3)}
.chip-defaulter{background:rgba(239,68,68,.15);color:#f87171;border:1px solid rgba(239,68,68,.3)}
.toast{padding:13px 18px;border-radius:10px;font-size:13.5px;font-weight:500;color:#fff;max-width:320px;animation:slideIn .3s ease;pointer-events:none}
.search-input{background:rgba(255,255,255,.04);border:1px solid #1e3a5f;border-radius:8px;padding:8px 12px 8px 36px;color:#f1f5f9;font-family:'Outfit',sans-serif;font-size:13px;outline:none;width:100%;transition:all .2s}
.search-input:focus{border-color:#3b82f6;background:rgba(59,130,246,.06)}
table{width:100%;border-collapse:collapse}
thead th{background:rgba(255,255,255,.03);padding:10px 14px;text-align:left;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#64748b;border-bottom:1px solid #1e3a5f}
tbody td{padding:11px 14px;font-size:13px;border-bottom:1px solid rgba(30,58,95,.5);color:#cbd5e1;vertical-align:middle}
tbody tr:last-child td{border-bottom:none}
`;

// ─────────────────────────────────────────────────────────────────────────────
// ATTENDANCE CALCULATION — CLEAN GENERAL SYSTEM
//
//  HOW IT WORKS (same as any college attendance register):
//
//  Lectures:
//    Faculty marks each student Present / Absent per subject per day.
//    Each such marking = 1 slot.
//
//  Events:
//    Faculty marks Present / Absent per student per event.
//    Each event = 1 slot, counted alongside lectures.
//
//  Medical Leave:
//    When faculty APPROVES a leave, they physically write "present" into
//    the attendance data for those date(s). So medical is already baked
//    into the lecture present count — NO separate credit calculation needed.
//
//  FORMULA (identical to a physical register):
//    totalClasses = total lecture slots + total event slots
//    present      = lecture "present" count + event "present" count
//    pct          = totalClasses > 0  ?  round(present / totalClasses × 100)  :  0
//
//  EXAMPLES:
//    0 classes held               → pct = 0%
//    1 lecture, student present   → 1/1  → 100%
//    2 lectures, present for 1    → 1/2  → 50%
//    4 lectures, present for 3    → 3/4  → 75%
//    2 lec absent + leave approved (faculty marks present) → 2/2 → 100%
//    pct is NEVER > 100% because present ≤ totalClasses always.
// ─────────────────────────────────────────────────────────────────────────────
function calcStudentStats(studentKey, attendance, events, medicalLeaves) {

  // ── Step 1: Count lecture slots per subject ─────────────────────────────────
  const subjMap = {};
  SUBJECTS.forEach(s => { subjMap[s] = { total: 0, present: 0, absent: 0 }; });

  let totalLec = 0, presentLec = 0;

  Object.entries(attendance).forEach(([subj, days]) => {
    // Support subjects added dynamically (not in default list)
    if (!subjMap[subj]) subjMap[subj] = { total: 0, present: 0, absent: 0 };

    Object.values(days).forEach(dayRecord => {
      subjMap[subj].total++;
      totalLec++;
      if (dayRecord[studentKey] === "present") {
        subjMap[subj].present++;
        presentLec++;
      } else {
        subjMap[subj].absent++;
      }
    });
  });

  // ── Step 2: Count event slots ───────────────────────────────────────────────
  let totalEv = 0, presentEv = 0;
  Object.values(events).forEach(ev => {
    totalEv++;
    if (ev.attendees?.[studentKey] === "present") presentEv++;
  });

  // ── Step 3: Medical leave info (display only — NO extra credit calculation)
  //    Faculty's approve action already writes "present" into attendance data,
  //    so medical is already reflected in presentLec above.
  const myLeaves = Object.entries(medicalLeaves)
    .filter(([, l]) => l.studentKey === studentKey)
    .map(([id, l]) => ({ id, ...l }));

  const approvedLeaves = myLeaves.filter(l => l.status === "approved");
  let approvedCalendarDays = 0;
  approvedLeaves.forEach(l => {
    const span = Math.round((new Date(l.toDate) - new Date(l.fromDate)) / 86400000) + 1;
    approvedCalendarDays += Math.min(span, 2);
  });

  // ── Step 4: Final numbers ───────────────────────────────────────────────────
  const totalClasses = totalLec + totalEv;          // denominator
  const present      = presentLec + presentEv;       // numerator
  // present can never exceed totalClasses (it comes from the same data)
  // pct = 0 when no classes have been held yet
  const pct = totalClasses > 0 ? Math.round((present / totalClasses) * 100) : 0;

  // hasData = at least one attendance or event session has been held for this student
  const hasData = totalClasses > 0;

  return {
    pct,
    hasData,
    totalLec,   presentLec,   absentLec: totalLec - presentLec,
    totalEv,    presentEv,
    totalClasses, present,
    approvedCalendarDays,
    subjMap, myLeaves, approvedLeaves,
  };
}

function pctColor(p) {
  return p >= 75 ? C.green : p >= 60 ? C.amber : C.red;
}

// ─────────────────────────────────────────────────────────────────────────────
// CSV / TEXT DOWNLOAD HELPER
// ─────────────────────────────────────────────────────────────────────────────
function downloadCSV(filename, headers, rows) {
  const escape = v => `"${String(v).replace(/"/g,'""')}"`;
  const lines = [
    headers.map(escape).join(","),
    ...rows.map(r => r.map(escape).join(","))
  ];
  const blob = new Blob([lines.join("\n")], { type:"text/csv" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

// ─────────────────────────────────────────────────────────────────────────────
// SHARED UI COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
function Ring({ pct, size=100, stroke=8, color="#3b82f6" }) {
  const r    = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const off  = circ - (Math.min(pct,100) / 100) * circ;
  return (
    <div style={{ position:"relative", display:"inline-flex", alignItems:"center", justifyContent:"center", width:size, height:size }}>
      <svg width={size} height={size} style={{ transform:"rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1e3a5f" strokeWidth={stroke}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={circ.toFixed(2)} strokeDashoffset={off.toFixed(2)}
          style={{ transition:"stroke-dashoffset 1.1s cubic-bezier(.4,0,.2,1)" }}/>
      </svg>
      <div style={{ position:"absolute", textAlign:"center" }}>
        <div style={{ fontSize:size>80?18:13, fontWeight:700, color:"#f1f5f9", lineHeight:1 }}>{pct}%</div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color="#3b82f6", bg="rgba(59,130,246,.12)" }) {
  return (
    <div className="fade-up" style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:"18px 20px", display:"flex", alignItems:"center", gap:14, transition:"transform .2s", cursor:"default" }}
      onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
      onMouseLeave={e=>e.currentTarget.style.transform="none"}>
      <div style={{ width:44, height:44, borderRadius:12, background:bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{icon}</div>
      <div>
        <div style={{ fontSize:24, fontWeight:700, color:"#f1f5f9", lineHeight:1 }}>{value}</div>
        <div style={{ fontSize:12, color:C.muted, marginTop:3 }}>{label}</div>
      </div>
    </div>
  );
}

function Card({ title, action, children, style={} }) {
  return (
    <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, overflow:"hidden", ...style }}>
      {title && (
        <div style={{ padding:"16px 20px", borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontWeight:700, fontSize:15, color:"#f1f5f9" }}>{title}</span>
          {action}
        </div>
      )}
      <div style={{ padding:20 }}>{children}</div>
    </div>
  );
}

function Toast({ toasts }) {
  return (
    <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, display:"flex", flexDirection:"column", gap:10 }}>
      {toasts.map(t=>(
        <div key={t.id} className="toast" style={{ background:t.type==="success"?"#059669":t.type==="error"?"#dc2626":t.type==="warning"?"#d97706":"#2563eb" }}>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

function Modal({ title, onClose, children, width=520 }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.7)", backdropFilter:"blur(6px)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:1000, padding:16 }}>
      <div className="fade-up" style={{ background:C.card, borderRadius:20, padding:28, width:"100%", maxWidth:width, maxHeight:"90vh", overflowY:"auto", border:`1px solid ${C.border}`, boxShadow:"0 25px 60px rgba(0,0,0,.5)" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
          <h3 style={{ fontSize:18, fontWeight:700, color:"#f1f5f9" }}>{title}</h3>
          <button onClick={onClose} style={{ background:"none", border:"none", color:C.muted, fontSize:22, cursor:"pointer", padding:4 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function FormGroup({ label, children, hint }) {
  return (
    <div style={{ marginBottom:16 }}>
      <label style={{ display:"block", fontSize:12, fontWeight:700, color:C.muted, marginBottom:6, textTransform:"uppercase", letterSpacing:".04em" }}>{label}</label>
      {children}
      {hint && <div style={{ fontSize:11, color:"#475569", marginTop:4 }}>{hint}</div>}
    </div>
  );
}

function ProgressBar({ pct, color="#3b82f6" }) {
  return (
    <div style={{ height:6, background:"#1e3a5f", borderRadius:99, overflow:"hidden" }}>
      <div style={{ height:"100%", width:`${Math.min(Math.max(pct,0),100)}%`, background:color, borderRadius:99, transition:"width 1s cubic-bezier(.4,0,.2,1)" }}/>
    </div>
  );
}

function Alert({ type="info", children }) {
  const map = {
    info:    { bg:"rgba(59,130,246,.1)",   border:"rgba(59,130,246,.3)",   color:"#93c5fd" },
    success: { bg:"rgba(16,185,129,.1)",   border:"rgba(16,185,129,.3)",   color:"#34d399" },
    warning: { bg:"rgba(245,158,11,.1)",   border:"rgba(245,158,11,.3)",   color:"#fbbf24" },
    danger:  { bg:"rgba(239,68,68,.1)",    border:"rgba(239,68,68,.3)",    color:"#f87171" },
  };
  const s = map[type] || map.info;
  return (
    <div style={{ padding:"13px 16px", borderRadius:10, background:s.bg, border:`1px solid ${s.border}`, color:s.color, fontSize:13, marginBottom:16, lineHeight:1.6 }}>
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [users,             setUsers]             = useState(() => load("ams_users",      {}));
  const [attendance,        setAttendance]        = useState(() => load("ams_attendance", {}));
  const [events,            setEvents]            = useState(() => load("ams_events",     {}));
  const [medicalLeaves,     setMedicalLeaves]     = useState(() => load("ams_medical",    {}));
  // coordinatorEvents: events submitted by coordinators, pending faculty approval
  const [coordinatorEvents, setCoordinatorEvents] = useState(() => load("ams_coord_events", {}));
  const [currentUser,       setCurrentUser]       = useState(null);
  const [authPage,          setAuthPage]          = useState("login");
  const [toasts,            setToasts]            = useState([]);
  const [activeTab,         setActiveTab]         = useState("dashboard");

  useEffect(() => save("ams_users",        users),             [users]);
  useEffect(() => save("ams_attendance",   attendance),        [attendance]);
  useEffect(() => save("ams_events",       events),            [events]);
  useEffect(() => save("ams_medical",      medicalLeaves),     [medicalLeaves]);
  useEffect(() => save("ams_coord_events", coordinatorEvents), [coordinatorEvents]);

  const toast = useCallback((msg, type="info") => {
    const id = Date.now() + Math.random();
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
  }, []);

  function handleLogin(email, password) {
    const uid = Object.keys(users).find(k => users[k].email===email && users[k].password===password);
    if (!uid) { toast("Invalid email or password.", "error"); return; }
    setCurrentUser({ uid, ...users[uid] });
    if (users[uid].role==="faculty") setActiveTab("attendance");
    else if (users[uid].role==="coordinator") setActiveTab("coord-events");
    else setActiveTab("dashboard");
    toast(`Welcome back, ${users[uid].name.split(" ")[0]}! 👋`, "success");
  }

  function handleSignup(data) {
    if (Object.values(users).find(u => u.email===data.email)) { toast("Email already registered.", "error"); return; }
    const uid = "uid_" + Date.now();
    const student = STUDENTS.find(s => s.key===data.studentKey);
    const nu = { name:data.name, email:data.email, password:data.password, role:data.role, studentKey:data.studentKey||null, roll:student?.roll||null };
    setUsers(p => ({ ...p, [uid]:nu }));
    setCurrentUser({ uid, ...nu });
    if (data.role==="faculty") setActiveTab("attendance");
    else if (data.role==="coordinator") setActiveTab("coord-events");
    else setActiveTab("dashboard");
    toast(`Account created! Welcome, ${data.name.split(" ")[0]}!`, "success");
  }

  function handleLogout() { setCurrentUser(null); setAuthPage("login"); setActiveTab("dashboard"); }

  if (!currentUser) return (
    <>
      <style>{STYLE}</style>
      <AuthPage page={authPage} setPage={setAuthPage} onLogin={handleLogin} onSignup={handleSignup}/>
      <Toast toasts={toasts}/>
    </>
  );

  return (
    <>
      <style>{STYLE}</style>
      {currentUser.role==="faculty"
        ? <FacultyApp user={currentUser} attendance={attendance} setAttendance={setAttendance}
            events={events} setEvents={setEvents} medicalLeaves={medicalLeaves}
            setMedicalLeaves={setMedicalLeaves} coordinatorEvents={coordinatorEvents}
            setCoordinatorEvents={setCoordinatorEvents} toast={toast} onLogout={handleLogout}
            activeTab={activeTab} setActiveTab={setActiveTab}/>
        : currentUser.role==="coordinator"
          ? <CoordinatorApp user={currentUser} coordinatorEvents={coordinatorEvents}
              setCoordinatorEvents={setCoordinatorEvents} events={events}
              toast={toast} onLogout={handleLogout} activeTab={activeTab} setActiveTab={setActiveTab}/>
          : <StudentApp user={currentUser} attendance={attendance} events={events}
              medicalLeaves={medicalLeaves} setMedicalLeaves={setMedicalLeaves}
              toast={toast} onLogout={handleLogout} activeTab={activeTab} setActiveTab={setActiveTab}/>
      }
      <Toast toasts={toasts}/>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// AUTH PAGE
// ─────────────────────────────────────────────────────────────────────────────
function AuthPage({ page, setPage, onLogin, onSignup }) {
  const [role,setRole]=[useState("student")].flat();
  const [r,setR]=useState("student");
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [rollKey,setRollKey]=useState("");

  const doLogin  = () => { if (!email||!password) return; onLogin(email,password); };
  const doSignup = () => {
    if (!name||!email||!password) return;
    if (password.length<6) return;
    if (r==="student"&&!rollKey) return;
    onSignup({ name,email,password,role:r,studentKey:rollKey });
  };

  return (
    <div style={{ minHeight:"100vh", display:"grid", gridTemplateColumns:"1fr 1fr", background:C.bg }}>
      <div style={{ background:"linear-gradient(145deg,#0a1628 0%,#1e3a5f 50%,#1d4ed8 100%)", display:"flex", flexDirection:"column", justifyContent:"center", padding:60, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle at 20% 50%,rgba(59,130,246,.08) 0%,transparent 60%)" }}/>
        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ fontSize:30, fontWeight:700, color:"#fff", marginBottom:10 }}>🎓 <span style={{ color:"#60a5fa" }}>AMS</span></div>
          <h1 style={{ fontSize:42, fontWeight:700, color:"#fff", lineHeight:1.15, marginBottom:20, letterSpacing:"-1px" }}>
            Attendance<br/>Management<br/><span style={{ color:"#93c5fd" }}>System</span>
          </h1>
          <p style={{ color:"#bfdbfe", fontSize:15, maxWidth:360, lineHeight:1.7, opacity:.9 }}>
            Track, analyse, and manage academic attendance for TE AI & Data Science — seamlessly.
          </p>
          <div style={{ marginTop:40, background:"rgba(255,255,255,.08)", border:"1px solid rgba(255,255,255,.12)", borderRadius:14, padding:"18px 22px" }}>
            <strong style={{ display:"block", color:"#fff", fontSize:14, marginBottom:4 }}>Indira College of Engineering & Management</strong>
            <span style={{ color:"#93c5fd", fontSize:12 }}>Dept. of AI & Data Science · Batch 2025–26 · 72 Students</span>
          </div>
        </div>
      </div>

      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", padding:"60px 40px", background:"#0f172a" }}>
        <div style={{ width:"100%", maxWidth:420 }}>
          {page==="login" ? (
            <div className="fade-up">
              <h2 style={{ fontSize:26, fontWeight:700, color:"#f1f5f9", marginBottom:6 }}>Welcome back 👋</h2>
              <p style={{ color:C.muted, fontSize:14, marginBottom:28 }}>Sign in to your AMS account</p>
              <FormGroup label="Email Address">
                <input className="form-input" type="email" placeholder="you@icem.edu.in" value={email} onChange={e=>setEmail(e.target.value)}/>
              </FormGroup>
              <FormGroup label="Password">
                <input className="form-input" type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doLogin()}/>
              </FormGroup>
              <button className="btn-primary" style={{ width:"100%", justifyContent:"center", padding:"13px 20px", fontSize:15 }} onClick={doLogin}>Sign In</button>
              <div style={{ textAlign:"center", marginTop:20, fontSize:13, color:C.muted }}>
                No account? <span style={{ color:"#60a5fa", cursor:"pointer", fontWeight:600 }} onClick={()=>setPage("signup")}>Create one</span>
              </div>
            </div>
          ) : (
            <div className="fade-up">
              <h2 style={{ fontSize:26, fontWeight:700, color:"#f1f5f9", marginBottom:6 }}>Create Account</h2>
              <p style={{ color:C.muted, fontSize:14, marginBottom:22 }}>Register to access the AMS portal</p>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:20 }}>
                {[["student","🎓 Student"],["faculty","👨‍🏫 Faculty"],["coordinator","🗂️ Coordinator"]].map(([ro,label])=>(
                  <button key={ro} onClick={()=>setR(ro)} style={{ padding:"10px 4px", borderRadius:10, border:`2px solid ${r===ro?"#3b82f6":"#1e3a5f"}`, background:r===ro?"rgba(59,130,246,.12)":"transparent", color:r===ro?"#60a5fa":"#64748b", fontWeight:700, fontSize:12, cursor:"pointer", transition:"all .2s", fontFamily:"'Outfit',sans-serif" }}>
                    {label}
                  </button>
                ))}
              </div>
              <FormGroup label="Full Name">
                <input className="form-input" placeholder="Your full name" value={name} onChange={e=>setName(e.target.value)}/>
              </FormGroup>
              <FormGroup label="Email Address">
                <input className="form-input" type="email" placeholder="you@icem.edu.in" value={email} onChange={e=>setEmail(e.target.value)}/>
              </FormGroup>
              <FormGroup label="Password" hint="Minimum 6 characters">
                <input className="form-input" type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)}/>
              </FormGroup>
              {r==="student" && (
                <FormGroup label="Your Roll Number">
                  <select className="form-input" value={rollKey} onChange={e=>setRollKey(e.target.value)}>
                    <option value="">— Select roll number —</option>
                    {STUDENTS.map(s=><option key={s.key} value={s.key}>{s.roll} — {s.name}</option>)}
                  </select>
                </FormGroup>
              )}
              <button className="btn-primary" style={{ width:"100%", justifyContent:"center", padding:"13px 20px", fontSize:15 }} onClick={doSignup}>Create Account</button>
              <div style={{ textAlign:"center", marginTop:20, fontSize:13, color:C.muted }}>
                Have an account? <span style={{ color:"#60a5fa", cursor:"pointer", fontWeight:600 }} onClick={()=>setPage("login")}>Sign in</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// APP SHELL
// ─────────────────────────────────────────────────────────────────────────────
function AppShell({ user, navItems, activeTab, setActiveTab, onLogout, onReset, children, topbarTitle }) {
  const [confirmReset, setConfirmReset] = useState(false);

  function doReset() {
    onReset?.();
    setConfirmReset(false);
  }
  return (
    <div style={{ display:"grid", gridTemplateColumns:"230px 1fr", minHeight:"100vh", background:C.bg }}>
      <aside style={{ background:C.sidebar, display:"flex", flexDirection:"column", height:"100vh", position:"sticky", top:0, overflowY:"auto", borderRight:`1px solid ${C.border}` }}>
        <div style={{ padding:"22px 18px 16px", borderBottom:`1px solid ${C.border}` }}>
          <div style={{ fontSize:18, fontWeight:700, color:"#f1f5f9" }}>🎓 <span style={{ color:"#60a5fa" }}>AMS</span></div>
          <div style={{ fontSize:10, color:C.muted, marginTop:2 }}>TE AI & DS · 2025–26</div>
        </div>
        <div style={{ margin:"12px 10px", padding:"12px 14px", background:"rgba(255,255,255,.05)", borderRadius:10, border:`1px solid ${C.border}` }}>
          <div style={{ width:36, height:36, borderRadius:"50%", background:"#1d4ed8", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:14, color:"#fff", marginBottom:8 }}>
            {user.name[0].toUpperCase()}
          </div>
          <div style={{ fontSize:13, fontWeight:600, color:"#f1f5f9", lineHeight:1.3 }}>{user.name}</div>
          <div style={{ fontSize:11, color:C.blueLight, textTransform:"capitalize", marginTop:2 }}>{user.role}{user.roll?` · ${user.roll}`:""}</div>
        </div>
        <nav style={{ flex:1, padding:"6px 8px" }}>
          {navItems.map((item,i) =>
            item==="divider" ? <div key={i} style={{ height:1, background:C.border, margin:"8px 6px" }}/> :
            item.label      ? <div key={i} style={{ fontSize:10, fontWeight:700, letterSpacing:".07em", textTransform:"uppercase", color:"#334155", padding:"14px 8px 4px" }}>{item.label}</div> :
            <button key={item.id} className={`nav-btn ${activeTab===item.id?"active":""}`}
              onClick={()=>setActiveTab(item.id)}
              style={{ display:"flex", alignItems:"center", gap:10, width:"100%", padding:"10px 12px", borderRadius:10, border:"none", color:activeTab===item.id?"#fff":"#64748b", fontWeight:600, fontSize:13, cursor:"pointer", marginBottom:2, transition:"all .2s", textAlign:"left", fontFamily:"'Outfit',sans-serif", background:"transparent" }}>
              <span style={{ fontSize:15, width:20, textAlign:"center" }}>{item.icon}</span>
              {item.name}
            </button>
          )}
        </nav>
        <div style={{ padding:"12px 10px", borderTop:`1px solid ${C.border}` }}>
          {onReset && (
            <button
              onClick={()=>setConfirmReset(true)}
              style={{ width:"100%", marginBottom:8, padding:"9px 14px", borderRadius:8, border:"1px solid rgba(239,68,68,.35)", background:"rgba(239,68,68,.08)", color:"#f87171", fontFamily:"'Outfit',sans-serif", fontSize:13, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:7, transition:"all .2s" }}
              onMouseEnter={e=>{ e.currentTarget.style.background="rgba(239,68,68,.18)"; e.currentTarget.style.borderColor="rgba(239,68,68,.6)"; }}
              onMouseLeave={e=>{ e.currentTarget.style.background="rgba(239,68,68,.08)"; e.currentTarget.style.borderColor="rgba(239,68,68,.35)"; }}>
              🔄 Reset All Data
            </button>
          )}
          <button className="btn-secondary" style={{ width:"100%" }} onClick={onLogout}>🚪 Sign Out</button>
        </div>

        {confirmReset && (
          <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.75)", backdropFilter:"blur(6px)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:2000, padding:16 }}>
            <div style={{ background:"#1e293b", borderRadius:18, padding:28, width:"100%", maxWidth:420, border:"1px solid #1e3a5f", boxShadow:"0 25px 60px rgba(0,0,0,.6)" }}>
              <div style={{ fontSize:36, textAlign:"center", marginBottom:14 }}>⚠️</div>
              <h3 style={{ fontSize:18, fontWeight:700, color:"#f1f5f9", textAlign:"center", marginBottom:10 }}>Reset All Data?</h3>
              <p style={{ fontSize:14, color:"#94a3b8", textAlign:"center", lineHeight:1.6, marginBottom:8 }}>
                This will permanently delete:
              </p>
              <div style={{ background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.2)", borderRadius:10, padding:"12px 16px", marginBottom:20 }}>
                {[["📅","All Attendance Records"],["🎪","All Events & Workshop Records"],["🏥","All Medical Leave Requests"]].map(([icon,label])=>(
                  <div key={label} style={{ display:"flex", alignItems:"center", gap:10, padding:"5px 0", fontSize:13, color:"#f87171" }}>
                    <span style={{ fontSize:16 }}>{icon}</span> {label}
                  </div>
                ))}
              </div>
              <p style={{ fontSize:12, color:"#64748b", textAlign:"center", marginBottom:20 }}>This action cannot be undone. Student accounts will remain.</p>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                <button
                  onClick={()=>setConfirmReset(false)}
                  style={{ padding:"11px 0", borderRadius:9, border:"1px solid #1e3a5f", background:"transparent", color:"#94a3b8", fontFamily:"'Outfit',sans-serif", fontSize:14, fontWeight:600, cursor:"pointer" }}>
                  Cancel
                </button>
                <button
                  onClick={doReset}
                  style={{ padding:"11px 0", borderRadius:9, border:"none", background:"#dc2626", color:"#fff", fontFamily:"'Outfit',sans-serif", fontSize:14, fontWeight:700, cursor:"pointer", transition:"background .2s" }}
                  onMouseEnter={e=>e.currentTarget.style.background="#b91c1c"}
                  onMouseLeave={e=>e.currentTarget.style.background="#dc2626"}>
                  Yes, Reset Everything
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>

      <div style={{ display:"flex", flexDirection:"column", minHeight:"100vh", overflow:"hidden" }}>
        <header style={{ background:C.sidebar, borderBottom:`1px solid ${C.border}`, padding:"15px 28px", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:50 }}>
          <h1 style={{ fontSize:18, fontWeight:700, color:"#f1f5f9" }}>{topbarTitle}</h1>
          <span style={{ fontSize:11, color:C.muted }}>ICEM · TE AI & DS</span>
        </header>
        <main style={{ flex:1, padding:24, overflowY:"auto" }}>{children}</main>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FACULTY APP
// ─────────────────────────────────────────────────────────────────────────────
function FacultyApp({ user, attendance, setAttendance, events, setEvents, medicalLeaves, setMedicalLeaves, coordinatorEvents, setCoordinatorEvents, toast, onLogout, activeTab, setActiveTab }) {
  const pendingCoordEvents = Object.values(coordinatorEvents).filter(e=>e.status==="pending").length;
  const navItems = [
    { label:"Attendance" },
    { id:"attendance",    icon:"✅", name:"Mark Attendance" },
    { id:"events",        icon:"🎪", name:"Events / Workshops" },
    { label:"Coordinator" },
    { id:"coord-approve", icon:"📋", name:`Coordinator Requests${pendingCoordEvents>0?" ("+pendingCoordEvents+")":""}` },
    { label:"Management" },
    { id:"medical",       icon:"🏥", name:"Medical Leaves" },
    { id:"defaulters",    icon:"⚠️", name:"Defaulters" },
    { id:"analytics",     icon:"📊", name:"Analytics" },
  ];
  const tabNames = { attendance:"Mark Attendance", events:"Events / Workshops", "coord-approve":"Coordinator Requests", medical:"Medical Leaves", defaulters:"Defaulter List", analytics:"Analytics Dashboard" };
  const tabs = {
    attendance:    <FacultyAttendance attendance={attendance} setAttendance={setAttendance} toast={toast}/>,
    events:        <FacultyEvents events={events} setEvents={setEvents} toast={toast}/>,
    "coord-approve": <FacultyCoordApproval coordinatorEvents={coordinatorEvents} setCoordinatorEvents={setCoordinatorEvents} events={events} setEvents={setEvents} toast={toast}/>,
    medical:       <FacultyMedical medicalLeaves={medicalLeaves} setMedicalLeaves={setMedicalLeaves} attendance={attendance} setAttendance={setAttendance} toast={toast}/>,
    defaulters:    <Defaulters attendance={attendance} events={events} medicalLeaves={medicalLeaves}/>,
    analytics:     <Analytics  attendance={attendance} events={events} medicalLeaves={medicalLeaves}/>,
  };
  function handleReset() {
    setAttendance({});
    setEvents({});
    setMedicalLeaves({});
    setCoordinatorEvents({});
    setActiveTab("attendance");
  }

  return (
    <AppShell user={user} navItems={navItems} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={onLogout} onReset={handleReset} topbarTitle={`Faculty — ${tabNames[activeTab]||""}`}>
      <div className="fade-up">{tabs[activeTab]}</div>
    </AppShell>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FACULTY: MARK ATTENDANCE
// ─────────────────────────────────────────────────────────────────────────────
function FacultyAttendance({ attendance, setAttendance, toast }) {
  const today = new Date().toISOString().slice(0,10);
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [date,    setDate]    = useState(today);
  const [status,  setStatus]  = useState(() => { const m={}; STUDENTS.forEach(s=>m[s.key]="present"); return m; });
  const [search,  setSearch]  = useState("");
  const [saved,   setSaved]   = useState(false);

  const filtered = STUDENTS.filter(s => !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.roll.includes(search));

  function loadExisting() {
    const data = attendance[subject]?.[date];
    if (!data) { toast("No record for this subject/date.", "warning"); return; }
    setStatus({ ...data });
    toast("Attendance loaded.", "success");
  }

  function saveAtt() {
    setAttendance(p => ({ ...p, [subject]:{ ...(p[subject]||{}), [date]:{ ...status } } }));
    setSaved(true); setTimeout(()=>setSaved(false), 2000);
    toast("Attendance saved ✅", "success");
  }

  function toggleAll(val) { const m={}; STUDENTS.forEach(s=>m[s.key]=val); setStatus(m); }

  const presentCount = Object.values(status).filter(v=>v==="present").length;

  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:22 }}>
        <StatCard icon="👥" label="Total Students" value={STUDENTS.length} bg="rgba(59,130,246,.12)"/>
        <StatCard icon="✅" label="Present" value={presentCount} bg="rgba(16,185,129,.12)" color={C.green}/>
        <StatCard icon="❌" label="Absent"  value={STUDENTS.length-presentCount} bg="rgba(239,68,68,.12)" color={C.red}/>
        <StatCard icon="📚" label="Subjects" value={SUBJECTS.length} bg="rgba(245,158,11,.12)" color={C.amber}/>
      </div>
      <Card title="✅ Mark Attendance">
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:16 }}>
          <FormGroup label="Subject">
            <select className="form-input" value={subject} onChange={e=>setSubject(e.target.value)}>
              {SUBJECTS.map(s=><option key={s} value={s}>{s}</option>)}
            </select>
          </FormGroup>
          <FormGroup label="Date">
            <input className="form-input" type="date" value={date} onChange={e=>setDate(e.target.value)}/>
          </FormGroup>
        </div>
        <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:14, flexWrap:"wrap" }}>
          <div style={{ position:"relative", flex:1, minWidth:200 }}>
            <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", fontSize:14, color:C.muted }}>🔍</span>
            <input className="search-input" placeholder="Search by name or roll…" value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
          <button className="btn-secondary btn-sm" onClick={()=>toggleAll("present")}>✅ All Present</button>
          <button className="btn-secondary btn-sm" onClick={()=>toggleAll("absent")}>❌ All Absent</button>
          <button className="btn-secondary btn-sm" onClick={loadExisting}>🔄 Load Saved</button>
        </div>
        <div style={{ border:`1px solid ${C.border}`, borderRadius:10, maxHeight:460, overflowY:"auto" }}>
          {filtered.map((s,i) => (
            <div key={s.key} className="row-hover" style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 16px", borderBottom:i<filtered.length-1?`1px solid ${C.border}`:"none", transition:"background .15s" }}>
              <span style={{ fontSize:11, color:"#475569", width:46, fontFamily:"'JetBrains Mono',monospace", fontWeight:600 }}>{s.roll}</span>
              <span style={{ flex:1, fontSize:13.5, fontWeight:500, color:"#cbd5e1" }}>{s.name}</span>
              <div style={{ display:"flex", gap:6 }}>
                {["present","absent"].map(st=>(
                  <button key={st} onClick={()=>setStatus(p=>({...p,[s.key]:st}))}
                    style={{ padding:"5px 14px", borderRadius:99, fontSize:11, fontWeight:700, cursor:"pointer", transition:"all .15s", border:"none",
                      background:status[s.key]===st?(st==="present"?"rgba(16,185,129,.2)":"rgba(239,68,68,.2)"):"rgba(255,255,255,.04)",
                      color:status[s.key]===st?(st==="present"?"#34d399":"#f87171"):"#475569",
                      outline:status[s.key]===st?`1.5px solid ${st==="present"?"#10b981":"#ef4444"}`:"1.5px solid transparent",
                    }}>
                    {st==="present"?"Present":"Absent"}
                  </button>
                ))}
              </div>
            </div>
          ))}
          {!filtered.length && <div style={{ textAlign:"center", padding:30, color:C.muted }}>No students match.</div>}
        </div>
        <div style={{ marginTop:16 }}>
          <button className="btn-primary" onClick={saveAtt}>{saved?"✓ Saved!":"💾 Save Attendance"}</button>
        </div>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FACULTY: EVENTS
// ─────────────────────────────────────────────────────────────────────────────
function FacultyEvents({ events, setEvents, toast }) {
  const today = new Date().toISOString().slice(0,10);
  const [name,setName]=useState("");
  const [date,setDate]=useState(today);
  const [activeEv,setActiveEv]=useState(null);
  const [evStatus,setEvStatus]=useState({});
  const [search,setSearch]=useState("");

  function createEvent() {
    if (!name.trim()||!date) { toast("Enter event name and date.","error"); return; }
    const id="ev_"+Date.now();
    setEvents(p=>({...p,[id]:{eventName:name.trim(),date,attendees:{}}}));
    toast("Event created ✅","success");
    openEvent(id,{eventName:name.trim(),date,attendees:{}});
    setName("");
  }

  function openEvent(id,ev) {
    setActiveEv(id);
    const m={}; STUDENTS.forEach(s=>m[s.key]=ev.attendees?.[s.key]||"absent"); setEvStatus(m); setSearch("");
  }

  function saveEventAtt() {
    setEvents(p=>({...p,[activeEv]:{...p[activeEv],attendees:{...evStatus}}}));
    toast("Event attendance saved ✅","success"); setActiveEv(null);
  }

  function toggleAllEv(val) { const m={}; STUDENTS.forEach(s=>m[s.key]=val); setEvStatus(m); }
  const filt = STUDENTS.filter(s=>!search||s.name.toLowerCase().includes(search.toLowerCase())||s.roll.includes(search));

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <Card title="🎪 Create Event / Workshop">
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <FormGroup label="Event Name"><input className="form-input" placeholder="e.g. Guest Lecture on NLP" value={name} onChange={e=>setName(e.target.value)}/></FormGroup>
          <FormGroup label="Date"><input className="form-input" type="date" value={date} onChange={e=>setDate(e.target.value)}/></FormGroup>
        </div>
        <button className="btn-primary" onClick={createEvent}>➕ Create & Mark Attendance</button>
      </Card>

      {activeEv && (
        <Card title={`✏️ Mark: ${events[activeEv]?.eventName} — ${events[activeEv]?.date}`} action={<button className="btn-secondary btn-sm" onClick={()=>setActiveEv(null)}>✕ Close</button>}>
          <div style={{ display:"flex", gap:8, marginBottom:12, flexWrap:"wrap", alignItems:"center" }}>
            <div style={{ position:"relative", flex:1, minWidth:180 }}>
              <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", fontSize:14, color:C.muted }}>🔍</span>
              <input className="search-input" placeholder="Search…" value={search} onChange={e=>setSearch(e.target.value)}/>
            </div>
            <button className="btn-secondary btn-sm" onClick={()=>toggleAllEv("present")}>✅ All Present</button>
            <button className="btn-secondary btn-sm" onClick={()=>toggleAllEv("absent")}>❌ All Absent</button>
          </div>
          <div style={{ border:`1px solid ${C.border}`, borderRadius:10, maxHeight:400, overflowY:"auto" }}>
            {filt.map((s,i)=>(
              <div key={s.key} className="row-hover" style={{ display:"flex", alignItems:"center", gap:12, padding:"9px 16px", borderBottom:i<filt.length-1?`1px solid ${C.border}`:"none" }}>
                <span style={{ fontSize:11, color:"#475569", width:46, fontFamily:"'JetBrains Mono',monospace", fontWeight:600 }}>{s.roll}</span>
                <span style={{ flex:1, fontSize:13, color:"#cbd5e1" }}>{s.name}</span>
                <div style={{ display:"flex", gap:6 }}>
                  {["present","absent"].map(st=>(
                    <button key={st} onClick={()=>setEvStatus(p=>({...p,[s.key]:st}))}
                      style={{ padding:"4px 12px", borderRadius:99, fontSize:11, fontWeight:700, cursor:"pointer", border:"none",
                        background:evStatus[s.key]===st?(st==="present"?"rgba(16,185,129,.2)":"rgba(239,68,68,.2)"):"rgba(255,255,255,.04)",
                        color:evStatus[s.key]===st?(st==="present"?"#34d399":"#f87171"):"#475569",
                        outline:evStatus[s.key]===st?`1.5px solid ${st==="present"?"#10b981":"#ef4444"}`:"1.5px solid transparent",
                      }}>
                      {st==="present"?"Present":"Absent"}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <button className="btn-primary" style={{ marginTop:14 }} onClick={saveEventAtt}>💾 Save Event Attendance</button>
        </Card>
      )}

      <Card title="📋 Past Events">
        {!Object.keys(events).length
          ? <div style={{ textAlign:"center", color:C.muted, padding:24 }}>No events created yet.</div>
          : <div style={{ overflowX:"auto" }}>
              <table>
                <thead><tr><th>Event Name</th><th>Date</th><th>Present / Total</th><th>Actions</th></tr></thead>
                <tbody>
                  {Object.entries(events).map(([id,ev])=>{
                    const cnt = ev.attendees?Object.values(ev.attendees).filter(v=>v==="present").length:0;
                    return (
                      <tr key={id}>
                        <td><strong style={{ color:"#f1f5f9" }}>{ev.eventName}</strong></td>
                        <td>{ev.date}</td>
                        <td><span style={{ color:C.green, fontWeight:700 }}>{cnt}</span> / {STUDENTS.length}</td>
                        <td>
                          <button className="btn-secondary btn-sm" onClick={()=>openEvent(id,ev)}>✏️ Edit</button>
                          <button className="btn-danger btn-sm" style={{ marginLeft:6 }} onClick={()=>{ setEvents(p=>{const n={...p};delete n[id];return n;}); if(activeEv===id)setActiveEv(null); }}>🗑</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
        }
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FACULTY: MEDICAL LEAVES
// ─────────────────────────────────────────────────────────────────────────────
function FacultyMedical({ medicalLeaves, setMedicalLeaves, attendance, setAttendance, toast }) {
  const [proofModal, setProofModal] = useState(null);

  function reviewLeave(id, status) {
    const leave = medicalLeaves[id];
    if (!leave) return;
    setMedicalLeaves(p => ({ ...p, [id]:{ ...p[id], status } }));
    if (status==="approved") {
      // Mark ALL subjects present for each day in the leave range
      let cur = new Date(leave.fromDate);
      const end = new Date(leave.toDate);
      const updated = { ...attendance };
      while (cur <= end) {
        const d = cur.toISOString().slice(0,10);
        SUBJECTS.forEach(subj => {
          if (!updated[subj]) updated[subj] = {};
          if (!updated[subj][d]) updated[subj][d] = {};
          // Only credit if there's a class that day (don't create phantom classes)
          if (updated[subj][d][leave.studentKey] === "absent") {
            updated[subj][d][leave.studentKey] = "present";
          }
        });
        cur.setDate(cur.getDate()+1);
      }
      setAttendance(updated);
      toast("Leave approved & absent slots converted to present ✅", "success");
    } else {
      toast("Leave rejected.", "info");
    }
  }

  const entries = Object.entries(medicalLeaves);
  const pending = entries.filter(([,r])=>r.status==="pending").length;

  return (
    <div>
      {pending>0 && <Alert type="warning">⚠️ {pending} leave request{pending>1?"s":""} pending your review.</Alert>}
      <Card title="🏥 Medical Leave Requests">
        {!entries.length
          ? <div style={{ textAlign:"center", color:C.muted, padding:30 }}>No medical leave requests yet.</div>
          : <div style={{ overflowX:"auto" }}>
              <table>
                <thead><tr><th>Roll</th><th>Name</th><th>From Date</th><th>To Date</th><th>Days</th><th>Reason / Proof</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {entries.map(([id,req])=>{
                    const s = STUDENTS.find(s=>s.key===req.studentKey)||{};
                    const days = Math.round((new Date(req.toDate)-new Date(req.fromDate))/86400000)+1;
                    return (
                      <tr key={id}>
                        <td><span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#60a5fa" }}>{req.studentRoll||s.roll||"—"}</span></td>
                        <td style={{ color:"#f1f5f9", fontWeight:500 }}>{req.studentName||s.name||"—"}</td>
                        <td>{req.fromDate}</td>
                        <td>{req.toDate}</td>
                        <td style={{ textAlign:"center" }}><strong style={{ color:C.amber }}>{days} day{days>1?"s":""}</strong></td>
                        <td>
                          {req.reason && <div style={{ fontSize:12, color:C.muted, marginBottom:4 }}>{req.reason}</div>}
                          {req.proof
                            ? <img src={req.proof} alt="proof" onClick={()=>setProofModal(req.proof)} style={{ width:44, height:44, objectFit:"cover", borderRadius:6, cursor:"pointer", border:`1px solid ${C.border}` }}/>
                            : <span style={{ color:"#475569", fontSize:11 }}>No proof</span>}
                        </td>
                        <td><span className={`chip chip-${req.status}`}>{req.status}</span></td>
                        <td>
                          {req.status==="pending"
                            ? <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                                <button className="btn-success btn-sm" onClick={()=>reviewLeave(id,"approved")}>✓ Approve</button>
                                <button className="btn-danger btn-sm"  onClick={()=>reviewLeave(id,"rejected")}>✗ Reject</button>
                              </div>
                            : <span style={{ color:"#334155", fontSize:12 }}>Done</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
        }
      </Card>
      {proofModal && (
        <Modal title="Medical Proof" onClose={()=>setProofModal(null)}>
          <img src={proofModal} alt="Medical proof" style={{ width:"100%", borderRadius:10 }}/>
        </Modal>
      )}
    </div>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// FACULTY: COORDINATOR EVENT APPROVAL
// Reviews events submitted by coordinators. Faculty can approve (→ moves to
// live events with attendance data) or reject. Only approved events count.
// ─────────────────────────────────────────────────────────────────────────────
function FacultyCoordApproval({ coordinatorEvents, setCoordinatorEvents, events, setEvents, toast }) {
  const [proofModal, setProofModal] = useState(null);
  const [editingId,  setEditingId]  = useState(null); // id being edited before approval
  const [editStatus, setEditStatus] = useState({});   // overridden attendance per student

  const entries = Object.entries(coordinatorEvents).sort((a,b)=>
    (b[1].submittedAt||"").localeCompare(a[1].submittedAt||"")
  );
  const pending  = entries.filter(([,e])=>e.status==="pending");
  const reviewed = entries.filter(([,e])=>e.status!=="pending");

  function openEdit(id, ce) {
    setEditingId(id);
    // Start with coordinator's submitted attendance
    const m = {};
    STUDENTS.forEach(s => m[s.key] = ce.attendees?.[s.key] || "absent");
    setEditStatus(m);
  }

  function approveEvent(id) {
    const ce = coordinatorEvents[id];
    if (!ce) return;
    // Merge into live events with the (possibly edited) attendance
    const attendance = editingId === id ? editStatus : (ce.attendees || {});
    const newEvId = "ev_" + Date.now();
    setEvents(p => ({
      ...p,
      [newEvId]: {
        eventName:   ce.eventName,
        date:        ce.date,
        attendees:   attendance,
        fromCoord:   true,
        coordName:   ce.coordName,
      }
    }));
    setCoordinatorEvents(p => ({
      ...p,
      [id]: { ...p[id], status:"approved", approvedAt: new Date().toISOString(), finalAttendees: attendance }
    }));
    setEditingId(null);
    toast(`Event "${ce.eventName}" approved & published ✅`, "success");
  }

  function rejectEvent(id) {
    setCoordinatorEvents(p => ({
      ...p,
      [id]: { ...p[id], status:"rejected", rejectedAt: new Date().toISOString() }
    }));
    if (editingId===id) setEditingId(null);
    toast("Event rejected.", "info");
  }

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
        <StatCard icon="📋" label="Total Requests"   value={entries.length}                         bg="rgba(59,130,246,.12)"/>
        <StatCard icon="⏳" label="Pending Approval"  value={pending.length}                         bg="rgba(245,158,11,.12)" color={C.amber}/>
        <StatCard icon="✅" label="Approved"          value={entries.filter(([,e])=>e.status==="approved").length} bg="rgba(16,185,129,.12)" color={C.green}/>
        <StatCard icon="❌" label="Rejected"          value={entries.filter(([,e])=>e.status==="rejected").length} bg="rgba(239,68,68,.12)"  color={C.red}/>
      </div>

      {/* Pending */}
      <Card title={`⏳ Pending Requests (${pending.length})`}>
        {!pending.length
          ? <div style={{ textAlign:"center", color:C.muted, padding:24 }}>No pending coordinator requests.</div>
          : pending.map(([id,ce])=>(
            <div key={id} style={{ border:`1px solid ${C.border}`, borderRadius:12, marginBottom:14, overflow:"hidden" }}>
              {/* Header */}
              <div style={{ padding:"14px 18px", background:"rgba(245,158,11,.06)", borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
                <div>
                  <div style={{ fontSize:15, fontWeight:700, color:"#f1f5f9" }}>{ce.eventName}</div>
                  <div style={{ fontSize:12, color:C.muted, marginTop:3 }}>
                    📅 {ce.date} &nbsp;·&nbsp; 🗂️ By: <strong style={{ color:"#93c5fd" }}>{ce.coordName}</strong>
                    &nbsp;·&nbsp; Submitted: {ce.submittedAt?.slice(0,10)||"—"}
                  </div>
                  {ce.description && <div style={{ fontSize:12, color:"#64748b", marginTop:4 }}>📝 {ce.description}</div>}
                </div>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  <button className="btn-secondary btn-sm" onClick={()=>editingId===id?setEditingId(null):openEdit(id,ce)}>
                    {editingId===id?"✕ Cancel Edit":"✏️ Review & Edit"}
                  </button>
                  <button className="btn-success btn-sm" onClick={()=>approveEvent(id)}>✓ Approve</button>
                  <button className="btn-danger btn-sm"  onClick={()=>rejectEvent(id)}>✗ Reject</button>
                </div>
              </div>

              {/* Attendance summary OR editor */}
              {editingId===id ? (
                <div style={{ padding:"14px 18px" }}>
                  <div style={{ fontSize:12, color:C.amber, fontWeight:700, marginBottom:10, textTransform:"uppercase", letterSpacing:".04em" }}>
                    ✏️ Review & modify attendance before approving
                  </div>
                  <div style={{ maxHeight:320, overflowY:"auto", border:`1px solid ${C.border}`, borderRadius:8 }}>
                    {STUDENTS.map((s,i)=>(
                      <div key={s.key} className="row-hover" style={{ display:"flex", alignItems:"center", gap:12, padding:"8px 14px", borderBottom:i<STUDENTS.length-1?`1px solid ${C.border}`:"none" }}>
                        <span style={{ fontSize:11, color:"#475569", width:46, fontFamily:"'JetBrains Mono',monospace", fontWeight:600 }}>{s.roll}</span>
                        <span style={{ flex:1, fontSize:13, color:"#cbd5e1" }}>{s.name}</span>
                        <div style={{ display:"flex", gap:6 }}>
                          {["present","absent"].map(st=>(
                            <button key={st} onClick={()=>setEditStatus(p=>({...p,[s.key]:st}))}
                              style={{ padding:"4px 11px", borderRadius:99, fontSize:11, fontWeight:700, cursor:"pointer", border:"none", transition:"all .15s",
                                background:editStatus[s.key]===st?(st==="present"?"rgba(16,185,129,.2)":"rgba(239,68,68,.2)"):"rgba(255,255,255,.04)",
                                color:editStatus[s.key]===st?(st==="present"?"#34d399":"#f87171"):"#475569",
                                outline:editStatus[s.key]===st?`1.5px solid ${st==="present"?"#10b981":"#ef4444"}`:"1.5px solid transparent",
                              }}>
                              {st==="present"?"P":"A"}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop:12, display:"flex", gap:8 }}>
                    <button className="btn-primary" onClick={()=>approveEvent(id)}>✓ Approve with This Attendance</button>
                    <button className="btn-danger btn-sm" onClick={()=>rejectEvent(id)}>✗ Reject</button>
                  </div>
                </div>
              ) : (
                <div style={{ padding:"12px 18px", display:"flex", gap:20, flexWrap:"wrap" }}>
                  {[
                    ["Present", Object.values(ce.attendees||{}).filter(v=>v==="present").length, C.green],
                    ["Absent",  Object.values(ce.attendees||{}).filter(v=>v==="absent").length,  C.red],
                    ["Total",   STUDENTS.length, C.blue],
                  ].map(([label,val,color])=>(
                    <div key={label} style={{ textAlign:"center" }}>
                      <div style={{ fontSize:20, fontWeight:700, color, fontFamily:"'Outfit',sans-serif" }}>{val}</div>
                      <div style={{ fontSize:11, color:C.muted }}>{label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        }
      </Card>

      {/* Reviewed history */}
      {reviewed.length > 0 && (
        <Card title="📜 Reviewed History">
          <div style={{ overflowX:"auto" }}>
            <table>
              <thead><tr><th>Event</th><th>Date</th><th>Coordinator</th><th>Submitted</th><th>Status</th></tr></thead>
              <tbody>
                {reviewed.map(([id,ce])=>(
                  <tr key={id}>
                    <td><strong style={{ color:"#f1f5f9" }}>{ce.eventName}</strong></td>
                    <td>{ce.date}</td>
                    <td style={{ color:"#93c5fd" }}>{ce.coordName}</td>
                    <td>{ce.submittedAt?.slice(0,10)||"—"}</td>
                    <td><span className={`chip chip-${ce.status}`}>{ce.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {proofModal && (
        <Modal title="Proof" onClose={()=>setProofModal(null)}>
          <img src={proofModal} alt="proof" style={{ width:"100%", borderRadius:10 }}/>
        </Modal>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DEFAULTERS  (with CSV download)
// ─────────────────────────────────────────────────────────────────────────────
function Defaulters({ attendance, events, medicalLeaves }) {
  const [search,   setSearch]   = useState("");
  const [sortDir,  setSortDir]  = useState("asc");
  const [showAll,  setShowAll]  = useState(false);

  const allStats = useMemo(() => STUDENTS.map(s => ({
    ...s, ...calcStudentStats(s.key, attendance, events, medicalLeaves)
  })).sort((a,b) => sortDir==="asc"?a.pct-b.pct:b.pct-a.pct), [attendance, events, medicalLeaves, sortDir]);

  const defaulters = allStats.filter(s => s.hasData && s.pct < 75);
  const regular    = allStats.filter(s => s.hasData && s.pct >= 75);
  const displayList = showAll ? allStats : defaulters;
  const filtered   = displayList.filter(s => !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.roll.includes(search));

  function downloadDefaultersCSV() {
    const rows = defaulters.map((s,i) => [
      i+1, s.roll, s.name,
      s.pct+"%",
      `${s.present}/${s.totalClasses}`,
      s.approvedCalendarDays>0 ? `${s.approvedCalendarDays} days` : "None",
      "Defaulter"
    ]);
    downloadCSV(
      `AMS_Defaulters_${new Date().toISOString().slice(0,10)}.csv`,
      ["#","Roll No","Name","Attendance %","Present/Total","Medical Leave","Status"],
      rows
    );
  }

  function downloadAllCSV() {
    const rows = allStats.map((s,i) => [
      i+1, s.roll, s.name,
      s.pct+"%",
      `${s.present}/${s.totalClasses}`,
      s.approvedCalendarDays>0?`${s.approvedCalendarDays} days`:"None",
      s.pct>=75?"Regular":"Defaulter"
    ]);
    downloadCSV(
      `AMS_AllStudents_${new Date().toISOString().slice(0,10)}.csv`,
      ["#","Roll No","Name","Attendance %","Present/Total","Medical Leave","Status"],
      rows
    );
  }

  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:22 }}>
        <StatCard icon="👥" label="Total Students" value={STUDENTS.length} bg="rgba(59,130,246,.12)"/>
        <StatCard icon="⚠️" label="Defaulters (<75%)" value={defaulters.length} bg="rgba(239,68,68,.12)" color={C.red}/>
        <StatCard icon="✅" label="Regular (≥75%)" value={regular.length} bg="rgba(16,185,129,.12)" color={C.green}/>
        <StatCard icon="📊" label="Default Rate" value={STUDENTS.length>0?Math.round((defaulters.length/STUDENTS.length)*100)+"%":"0%"} bg="rgba(245,158,11,.12)" color={C.amber}/>
      </div>

      <Card
        title={showAll?"📋 All Students — Attendance":"⚠️ Defaulters — Below 75%"}
        action={
          <div style={{ display:"flex", gap:8 }}>
            <button className="btn-secondary btn-sm" onClick={()=>setShowAll(p=>!p)}>
              {showAll?"Show Defaulters Only":"Show All Students"}
            </button>
            <button className="btn-download btn-sm" onClick={downloadDefaultersCSV}>⬇ Defaulters CSV</button>
            <button className="btn-download btn-sm" onClick={downloadAllCSV}>⬇ All CSV</button>
          </div>
        }>

        {defaulters.length===0 && !showAll ? (
          <div style={{ textAlign:"center", padding:40 }}>
            <div style={{ fontSize:40, marginBottom:12 }}>🎉</div>
            <div style={{ color:C.green, fontWeight:700, fontSize:16 }}>No defaulters! All students are above 75%.</div>
            <button className="btn-secondary" style={{ marginTop:16 }} onClick={()=>setShowAll(true)}>View All Students</button>
          </div>
        ) : (
          <>
            <div style={{ display:"flex", gap:10, marginBottom:14, alignItems:"center" }}>
              <div style={{ position:"relative", flex:1 }}>
                <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", fontSize:14, color:C.muted }}>🔍</span>
                <input className="search-input" placeholder="Search by name or roll…" value={search} onChange={e=>setSearch(e.target.value)}/>
              </div>
              <button className="btn-secondary btn-sm" onClick={()=>setSortDir(d=>d==="asc"?"desc":"asc")}>
                Sort by % {sortDir==="asc"?"↑ Low→High":"↓ High→Low"}
              </button>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table>
                <thead>
                  <tr><th>#</th><th>Roll No</th><th>Name</th><th>Overall %</th><th>Present / Total</th><th>Medical Days</th><th>Progress</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {filtered.map((s,i)=>(
                    <tr key={s.key} style={{ background: !s.hasData?"rgba(255,255,255,.02)":s.pct<75?"rgba(239,68,68,.05)":"rgba(16,185,129,.02)" }}>
                      <td style={{ color:"#475569" }}>{i+1}</td>
                      <td><span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#60a5fa" }}>{s.roll}</span></td>
                      <td style={{ color:"#f1f5f9", fontWeight:500 }}>{s.name}</td>
                      <td><strong style={{ color: !s.hasData?"#475569":pctColor(s.pct), fontSize:15 }}>{s.hasData?s.pct+"%":"—"}</strong></td>
                      <td style={{ color:C.muted }}>{s.hasData?`${s.present} / ${s.totalClasses}`:"No data"}</td>
                      <td style={{ textAlign:"center", color:C.amber }}>
                        {s.approvedCalendarDays>0?`${s.approvedCalendarDays}d`:"—"}
                      </td>
                      <td style={{ minWidth:120 }}>{s.hasData?<ProgressBar pct={s.pct} color={pctColor(s.pct)}/>:<span style={{color:"#334155",fontSize:12}}>No classes yet</span>}</td>
                      <td>
                        {!s.hasData
                          ? <span className="chip" style={{background:"rgba(255,255,255,.06)",color:"#475569",border:"1px solid #1e3a5f"}}>No Data</span>
                          : <span className={s.pct>=75?"chip chip-regular":"chip chip-defaulter"}>{s.pct>=75?"Regular":"Defaulter"}</span>}
                      </td>
                    </tr>
                  ))}
                  {!filtered.length && <tr><td colSpan={8} style={{ textAlign:"center", color:C.muted, padding:20 }}>No results found.</td></tr>}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop:14, fontSize:12, color:"#475569" }}>
              Showing {filtered.length} of {displayList.length} students. Formula: min(100%, (Lectures Present + Events Present + Medical Credit) / (Total Lectures + Total Events) × 100)
            </div>
          </>
        )}
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ANALYTICS
// ─────────────────────────────────────────────────────────────────────────────
function Analytics({ attendance, events, medicalLeaves }) {
  const allStats = useMemo(() => STUDENTS.map(s => ({
    ...s, ...calcStudentStats(s.key, attendance, events, medicalLeaves)
  })), [attendance, events, medicalLeaves]);

  const withData     = allStats.filter(s=>s.hasData);
  const defaulters   = withData.filter(s=>s.pct<75).length;
  const regular      = withData.filter(s=>s.pct>=75).length;
  const avgPct       = withData.length ? Math.round(withData.reduce((a,s)=>a+s.pct,0)/withData.length) : 0;


  const subjStats = SUBJECTS.map(subj => {
    let total=0, present=0;
    Object.values(attendance[subj]||{}).forEach(day=>{
      STUDENTS.forEach(s=>{ total++; if(day[s.key]==="present")present++; });
    });
    return { subj, pct:total>0?Math.round((present/total)*100):0 };
  });

  const pctBands = [
    { label:"90–100%", count:allStats.filter(s=>s.hasData&&s.pct>=90).length,              color:"#10b981" },
    { label:"75–89%",  count:allStats.filter(s=>s.hasData&&s.pct>=75&&s.pct<90).length,   color:"#3b82f6" },
    { label:"60–74%",  count:allStats.filter(s=>s.hasData&&s.pct>=60&&s.pct<75).length,   color:"#f59e0b" },
    { label:"<60%",    count:allStats.filter(s=>s.hasData&&s.pct<60).length,               color:"#ef4444" },
  ];

  function PieChart({ data, centerLabel, centerSub }) {
    const total = data.reduce((a,d)=>a+d.v,0)||1;
    let angle = -90;
    return (
      <svg width={160} height={160} viewBox="0 0 160 160">
        {data.map((d,i)=>{
          const sweep = (d.v/total)*360;
          const r1=angle*(Math.PI/180), r2=(angle+sweep)*(Math.PI/180);
          const x1=80+72*Math.cos(r1), y1=80+72*Math.sin(r1);
          const x2=80+72*Math.cos(r2), y2=80+72*Math.sin(r2);
          const large=sweep>180?1:0;
          const path=`M80,80 L${x1.toFixed(2)},${y1.toFixed(2)} A72,72,0,${large},1,${x2.toFixed(2)},${y2.toFixed(2)}Z`;
          angle+=sweep;
          return <path key={i} d={path} fill={d.c} opacity={.9}/>;
        })}
        <circle cx={80} cy={80} r={42} fill={C.card}/>
        <text x={80} y={76} textAnchor="middle" fill="#f1f5f9" fontSize={18} fontWeight={700} fontFamily="Outfit">{centerLabel}</text>
        <text x={80} y={92} textAnchor="middle" fill="#64748b" fontSize={10} fontFamily="Outfit">{centerSub}</text>
      </svg>
    );
  }

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
        <StatCard icon="👥" label="Total Students" value={STUDENTS.length} bg="rgba(59,130,246,.12)"/>
        <StatCard icon="📊" label="Avg Attendance" value={avgPct+"%"} bg="rgba(16,185,129,.12)" color={C.green}/>
        <StatCard icon="⚠️" label="Defaulters" value={defaulters} bg="rgba(239,68,68,.12)" color={C.red}/>
        <StatCard icon="✅" label="Regular (≥75%)" value={regular} bg="rgba(6,182,212,.12)" color={C.cyan}/>
      </div>

      <Card title="👥 Defaulters vs Regular">
        <div style={{ display:"flex", gap:20, alignItems:"center", justifyContent:"center", flexWrap:"wrap", padding:"10px 0" }}>
          <PieChart data={[{v:regular,c:"#3b82f6"},{v:defaulters,c:"#ef4444"}]} centerLabel={STUDENTS.length} centerSub="Students"/>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {[{l:"Regular ≥75%",v:regular,c:"#3b82f6"},{l:"Defaulters <75%",v:defaulters,c:"#ef4444"}].map(({l,v,c})=>(
              <div key={l} style={{ display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:12, height:12, borderRadius:3, background:c }}/>
                <span style={{ fontSize:13, color:C.muted }}>{l}</span>
                <strong style={{ color:"#f1f5f9", marginLeft:"auto", paddingLeft:16 }}>{v}</strong>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card title="📊 Attendance Distribution">
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {pctBands.map(({label,count,color})=>(
            <div key={label} style={{ display:"flex", alignItems:"center", gap:14 }}>
              <span style={{ fontSize:13, color:C.muted, width:70, flexShrink:0 }}>{label}</span>
              <div style={{ flex:1 }}><ProgressBar pct={STUDENTS.length>0?(count/STUDENTS.length)*100:0} color={color}/></div>
              <span style={{ fontSize:13, fontWeight:700, color, width:28, textAlign:"right" }}>{count}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card title="📚 Subject-wise Attendance">
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          {subjStats.map(({subj,pct})=>(
            <div key={subj} style={{ display:"flex", alignItems:"center", gap:16 }}>
              <span style={{ fontSize:13, color:"#cbd5e1", minWidth:220, fontWeight:500 }}>{subj}</span>
              <div style={{ flex:1 }}><ProgressBar pct={pct} color={pctColor(pct)}/></div>
              <span style={{ fontSize:14, fontWeight:700, color:pctColor(pct), minWidth:42, textAlign:"right" }}>{pct}%</span>
            </div>
          ))}
          {subjStats.every(s=>s.pct===0) && <div style={{ textAlign:"center", color:C.muted, padding:20 }}>No attendance recorded yet.</div>}
        </div>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STUDENT APP
// ─────────────────────────────────────────────────────────────────────────────
function StudentApp({ user, attendance, events, medicalLeaves, setMedicalLeaves, toast, onLogout, activeTab, setActiveTab }) {
  const navItems = [
    { label:"My Attendance" },
    { id:"dashboard", icon:"🏠", name:"Dashboard" },
    { id:"subjects",  icon:"📚", name:"Subject-wise" },
    { id:"events",    icon:"🎪", name:"Event Attendance" },
    { label:"Support" },
    { id:"medical",   icon:"🏥", name:"Medical Leave" },
  ];
  const tabNames = { dashboard:"Dashboard", subjects:"Subject-wise Attendance", events:"Event Attendance", medical:"Medical Leave" };
  const stats = useMemo(() => calcStudentStats(user.studentKey, attendance, events, medicalLeaves), [user.studentKey, attendance, events, medicalLeaves]);
  const tabs = {
    dashboard: <StudentDashboard user={user} stats={stats}/>,
    subjects:  <StudentSubjects  stats={stats}/>,
    events:    <StudentEvents    user={user} events={events} stats={stats}/>,
    medical:   <StudentMedical   user={user} medicalLeaves={medicalLeaves} setMedicalLeaves={setMedicalLeaves} toast={toast} stats={stats}/>,
  };
  return (
    <AppShell user={user} navItems={navItems} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={onLogout} topbarTitle={`Student — ${tabNames[activeTab]||""}`}>
      <div className="fade-up">{tabs[activeTab]}</div>
    </AppShell>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STUDENT: DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────
function StudentDashboard({ user, stats }) {
  const { pct, totalClasses, present, approvedCalendarDays, totalEv, presentEv, totalLec, presentLec } = stats;
  const absent = totalClasses - present;

  return (
    <div>
      {/* Banner */}
      <div style={{ background:"linear-gradient(135deg,#1d4ed8 0%,#2563eb 50%,#3b82f6 100%)", borderRadius:20, padding:"28px 32px", display:"flex", alignItems:"center", gap:28, marginBottom:22, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-30, top:-30, width:160, height:160, background:"rgba(255,255,255,.06)", borderRadius:"50%" }}/>
        <div style={{ position:"relative", zIndex:1, flexShrink:0 }}>
          <Ring pct={pct} size={110} stroke={10} color={pct>=75?"#34d399":pct>=60?"#fbbf24":"#f87171"}/>
        </div>
        <div style={{ position:"relative", zIndex:1 }}>
          <h2 style={{ fontSize:22, fontWeight:700, color:"#fff", marginBottom:4 }}>Hello, {user.name.split(" ")[0]}! 👋</h2>
          <p style={{ color:"#bfdbfe", fontSize:14, lineHeight:1.6, marginBottom:10 }}>
            {!stats.hasData
              ? "No attendance recorded yet. Classes will appear here once marked."
              : pct>=75
                ? `Attendance is on track at ${pct}%. Keep it up!`
                : `⚠️ Attendance is ${pct}% — below the 75% requirement.`}
          </p>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            <span style={{ background:"rgba(255,255,255,.12)", borderRadius:99, padding:"4px 12px", fontSize:12, color:"#e0f2fe", fontWeight:600 }}>Roll: {user.roll}</span>
            <span style={{ background:pct>=75?"rgba(16,185,129,.2)":"rgba(239,68,68,.2)", borderRadius:99, padding:"4px 12px", fontSize:12, color:pct>=75?"#6ee7b7":"#fca5a5", fontWeight:600, border:`1px solid ${pct>=75?"rgba(16,185,129,.3)":"rgba(239,68,68,.3)"}` }}>
              {pct>=75?"✅ Regular":"⚠️ At Risk"}
            </span>
          </div>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:20 }}>
        <StatCard icon="📅" label="Total Classes"     value={totalClasses}      bg="rgba(59,130,246,.12)"/>
        <StatCard icon="✅" label="Present (Total)"   value={present}           bg="rgba(16,185,129,.12)" color={C.green}/>
        <StatCard icon="❌" label="Absent"             value={absent}            bg="rgba(239,68,68,.12)"  color={C.red}/>
        <StatCard icon="🏥" label="Medical Days"      value={approvedCalendarDays} bg="rgba(245,158,11,.12)" color={C.amber}/>
      </div>

      {/* Breakdown */}
      <Card title="📊 Attendance Breakdown">
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
          {[
            { label:"Lectures", icon:"📚", present:presentLec, total:totalLec, color:"#3b82f6" },
            { label:"Events",   icon:"🎪", present:presentEv,  total:totalEv,  color:"#10b981" },
          ].map(({ label,icon,present,total,color })=>{
            const p = total>0 ? Math.round((present/total)*100) : 0;
            return (
              <div key={label} style={{ textAlign:"center", padding:"20px 16px", background:"rgba(255,255,255,.03)", borderRadius:12, border:`1px solid ${C.border}` }}>
                <div style={{ fontSize:24, marginBottom:10 }}>{icon}</div>
                <Ring pct={p} size={80} stroke={7} color={color}/>
                <div style={{ marginTop:10, fontSize:14, fontWeight:700, color:"#f1f5f9" }}>{label}</div>
                <div style={{ fontSize:13, color:C.muted, marginTop:4 }}>
                  <strong style={{ color:"#f1f5f9" }}>{present}</strong> present / {total} total
                </div>
                <div style={{ marginTop:8 }}><ProgressBar pct={p} color={color}/></div>
              </div>
            );
          })}
        </div>

        {approvedCalendarDays > 0 && (
          <div style={{ padding:"11px 14px", background:"rgba(16,185,129,.08)", border:"1px solid rgba(16,185,129,.2)", borderRadius:10, fontSize:13, color:"#34d399", marginBottom:14 }}>
            🏥 <strong>{approvedCalendarDays} medical leave day(s)</strong> approved — faculty has marked those sessions as Present in the attendance register.
          </div>
        )}

        <div style={{ padding:"12px 14px", background:"rgba(59,130,246,.06)", borderRadius:10, border:`1px solid rgba(59,130,246,.15)`, fontSize:12, color:"#64748b" }}>
          <strong style={{ color:"#60a5fa" }}>Formula:</strong>&nbsp;
          Overall % = Classes Present ÷ Total Classes × 100
          &nbsp;·&nbsp; Total Classes = Lectures + Events
          &nbsp;·&nbsp; 0 classes held = 0%
        </div>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STUDENT: SUBJECT-WISE
// ─────────────────────────────────────────────────────────────────────────────
function StudentSubjects({ stats }) {
  const { subjMap } = stats;
  return (
    <div>
      <h2 style={{ fontSize:18, fontWeight:700, color:"#f1f5f9", marginBottom:18 }}>📚 Subject-wise Attendance</h2>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:16 }}>
        {SUBJECTS.map(subj=>{
          const d   = subjMap[subj]||{present:0,total:0};
          const pct = d.total>0?Math.round((d.present/d.total)*100):0;
          const noData     = d.total === 0;
          const color      = noData?"#475569":pct>=75?C.green:pct>=60?C.amber:C.red;
          const badgeText  = noData?"No Classes":pct>=75?"On Track":pct>=60?"At Risk":"Defaulter";
          const badgeBg    = noData?"rgba(255,255,255,.06)":pct>=75?"rgba(16,185,129,.15)":pct>=60?"rgba(245,158,11,.15)":"rgba(239,68,68,.15)";
          const badgeColor = noData?"#475569":pct>=75?"#34d399":pct>=60?"#fbbf24":"#f87171";
          return (
            <div key={subj} className="fade-up" style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:20, transition:"transform .2s" }}
              onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
              onMouseLeave={e=>e.currentTarget.style.transform="none"}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
                <span style={{ fontWeight:700, fontSize:14, color:"#f1f5f9", lineHeight:1.3, flex:1, marginRight:8 }}>{subj}</span>
                <span style={{ background:badgeBg, color:badgeColor, border:`1px solid ${badgeColor}33`, borderRadius:99, padding:"3px 10px", fontSize:11, fontWeight:700, flexShrink:0 }}>{badgeText}</span>
              </div>
              <div style={{ display:"flex", gap:16, alignItems:"center" }}>
                <Ring pct={pct} size={76} stroke={7} color={color}/>
                <div>
                  <div style={{ fontSize:11, color:C.muted }}>Attended</div>
                  <div style={{ fontSize:22, fontWeight:700, color:"#f1f5f9" }}>{d.present}/{d.total}</div>
                  <div style={{ fontSize:11, color:"#475569", marginTop:4 }}>{d.absent||d.total-d.present} absent</div>
                </div>
              </div>
              <div style={{ marginTop:12 }}><ProgressBar pct={pct} color={color}/></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STUDENT: EVENTS
// ─────────────────────────────────────────────────────────────────────────────
function StudentEvents({ user, events, stats }) {
  const myKey = user.studentKey;
  const rows = Object.entries(events).map(([id,ev])=>({
    id, name:ev.eventName, date:ev.date,
    status:ev.attendees?.[myKey]||"absent"
  }));
  const presentEv = rows.filter(r=>r.status==="present").length;
  const totalEv   = rows.length;
  const evPct     = totalEv>0?Math.round((presentEv/totalEv)*100):0;

  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:22 }}>
        <StatCard icon="🎪" label="Total Events"  value={totalEv}           bg="rgba(59,130,246,.12)"/>
        <StatCard icon="✅" label="Attended"       value={presentEv}         bg="rgba(16,185,129,.12)" color={C.green}/>
        <StatCard icon="❌" label="Missed"         value={totalEv-presentEv} bg="rgba(239,68,68,.12)"  color={C.red}/>
        <StatCard icon="📊" label="Event %"        value={evPct+"%"}         bg="rgba(245,158,11,.12)" color={C.amber}/>
      </div>
      <Card title="🎪 Event Attendance History">
        {!rows.length
          ? <div style={{ textAlign:"center", color:C.muted, padding:30 }}>No events recorded yet.</div>
          : <table>
              <thead><tr><th>Event Name</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                {rows.map(r=>(
                  <tr key={r.id}>
                    <td><strong style={{ color:"#f1f5f9" }}>{r.name}</strong></td>
                    <td>{r.date}</td>
                    <td><span className={`chip chip-${r.status==="present"?"approved":"rejected"}`}>{r.status==="present"?"Present":"Absent"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
        }
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STUDENT: MEDICAL LEAVE
// DATE-BASED (not subject-based) — max 2 applications, max 2 days each
// ─────────────────────────────────────────────────────────────────────────────
function StudentMedical({ user, medicalLeaves, setMedicalLeaves, toast, stats }) {
  const myKey = user.studentKey;

  // All my leaves (any status)
  const myLeaves = useMemo(() =>
    Object.entries(medicalLeaves)
      .filter(([,l])=>l.studentKey===myKey)
      .map(([id,l])=>({id,...l}))
      .sort((a,b)=>new Date(b.submittedAt||0)-new Date(a.submittedAt||0)),
    [medicalLeaves, myKey]
  );

  const totalApplications = myLeaves.length;          // all submissions (any status)
  const approvedCount     = myLeaves.filter(l=>l.status==="approved").length;
  const remaining         = 2 - totalApplications;    // applications left

  const [fromDate,  setFromDate]  = useState("");
  const [toDate,    setToDate]    = useState("");
  const [reason,    setReason]    = useState("");
  const [proof,     setProof]     = useState(null);
  const [submitting,setSub]       = useState(false);

  function handleFromChange(val) {
    setFromDate(val);
    if (!val) { setToDate(""); return; }
    // Auto-set toDate to same day (1-day leave default)
    if (!toDate || toDate < val) setToDate(val);
    // Clamp to max
    const max = new Date(val); max.setDate(max.getDate()+1);
    const maxStr = max.toISOString().slice(0,10);
    if (toDate > maxStr) setToDate(maxStr);
  }

  const getMaxTo = () => {
    if (!fromDate) return "";
    const d = new Date(fromDate); d.setDate(d.getDate()+1);
    return d.toISOString().slice(0,10);
  };

  function handleProof(e) {
    const file = e.target.files[0];
    if (!file) { setProof(null); return; }
    const r = new FileReader();
    r.onload = ()=>setProof(r.result);
    r.readAsDataURL(file);
  }

  async function submitLeave() {
    if (!fromDate || !toDate) { toast("Select both From and To dates.", "error"); return; }
    const from = new Date(fromDate), to = new Date(toDate);
    if (to < from) { toast("To date cannot be before From date.", "error"); return; }

    const daysDiff = Math.round((to-from)/86400000);
    if (daysDiff > 1) { toast("Maximum 2 consecutive days per application.", "error"); return; }
    if (totalApplications >= 2) { toast(`All 2 applications used (${approvedCount} approved). No more allowed.`, "error"); return; }
    if (!proof) { toast("Please upload a medical proof image.", "error"); return; }

    setSub(true);
    try {
      const id = "ml_"+Date.now();
      setMedicalLeaves(p => ({ ...p, [id]:{
        studentKey:  myKey,
        studentRoll: user.roll||"",
        studentName: user.name||"",
        fromDate, toDate,
        daysApplied: daysDiff+1,
        reason:      reason.trim(),
        proof,
        status:      "pending",
        submittedAt: new Date().toISOString()
      }}));
      toast(`Leave applied for ${daysDiff+1} day(s): ${fromDate}${daysDiff>0?" → "+toDate:""} ✅`, "success");
      setFromDate(""); setToDate(""); setReason(""); setProof(null);
      const fi = document.getElementById("med-proof-input");
      if (fi) fi.value="";
    } finally { setSub(false); }
  }

  // Quota alert
  const QuotaAlert = () => {
    if (remaining<=0) return <Alert type="danger">🚫 <strong>No applications remaining.</strong> You have used all 2 medical leave applications ({approvedCount} approved). No further submissions allowed.</Alert>;
    if (remaining===1) return <Alert type="warning">⚠️ <strong>1 application remaining</strong> ({totalApplications}/2 used, {approvedCount} approved). Max <strong>2 consecutive days</strong> per application. Proof required.</Alert>;
    return <Alert type="info">ℹ️ <strong>{remaining} applications remaining.</strong> You may submit up to <strong>2 applications</strong> total, each covering max <strong>2 consecutive days</strong>. Medical leave is <strong>date-based</strong> — it covers all missed classes on those days.</Alert>;
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <Card title="➕ Apply for Medical Leave">
        <QuotaAlert/>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <FormGroup label="From Date (Leave Start)">
            <input className="form-input" type="date" value={fromDate}
              onChange={e=>handleFromChange(e.target.value)} disabled={remaining<=0}/>
          </FormGroup>
          <FormGroup label="To Date" hint="Same day = 1-day leave. Next day = 2-day leave (max).">
            <input className="form-input" type="date" value={toDate}
              min={fromDate||undefined} max={getMaxTo()||undefined}
              onChange={e=>setToDate(e.target.value)}
              disabled={remaining<=0||!fromDate}/>
          </FormGroup>
        </div>
        <FormGroup label="Reason (optional)">
          <input className="form-input" placeholder="e.g. Fever, Medical checkup…" value={reason}
            onChange={e=>setReason(e.target.value)} disabled={remaining<=0}/>
        </FormGroup>
        <FormGroup label="Medical Proof *required" hint="Upload doctor's certificate, prescription, etc.">
          <input id="med-proof-input" type="file" accept="image/*" className="form-input"
            style={{ padding:"8px 12px", cursor:"pointer" }} onChange={handleProof} disabled={remaining<=0}/>
        </FormGroup>
        {proof && (
          <div style={{ marginBottom:14, display:"flex", alignItems:"flex-start", gap:12 }}>
            <img src={proof} alt="preview" style={{ height:80, borderRadius:8, border:`1px solid ${C.border}`, objectFit:"cover" }}/>
            <div>
              <div style={{ fontSize:12, color:C.muted, marginBottom:6 }}>Preview</div>
              <button className="btn-danger btn-sm" onClick={()=>{setProof(null); const fi=document.getElementById("med-proof-input"); if(fi)fi.value="";}}>Remove</button>
            </div>
          </div>
        )}

        {fromDate && toDate && (
          <div style={{ marginBottom:14, padding:"10px 14px", background:"rgba(59,130,246,.08)", borderRadius:8, border:`1px solid rgba(59,130,246,.2)`, fontSize:12, color:"#93c5fd" }}>
            📅 Applying for: <strong>{fromDate}</strong>{toDate!==fromDate?<> → <strong>{toDate}</strong></>:""} &nbsp;({Math.round((new Date(toDate)-new Date(fromDate))/86400000)+1} day{Math.round((new Date(toDate)-new Date(fromDate))/86400000)>0?"s":""})
            <br/>This will cover all absent classes on the selected date(s).
          </div>
        )}

        <button className="btn-primary" onClick={submitLeave} disabled={remaining<=0||submitting}>
          {submitting?"⏳ Submitting…":"📤 Submit Leave Request"}
        </button>
      </Card>

      <Card title={`📋 My Leave History (${totalApplications}/2 applications used)`}>
        {stats.approvedCalendarDays>0 && (
          <Alert type="success">✅ {stats.approvedCalendarDays} approved leave day(s) — faculty has marked those sessions as Present in your attendance record.</Alert>
        )}
        {!myLeaves.length
          ? <div style={{ textAlign:"center", color:C.muted, padding:24 }}>No leave applications submitted yet.</div>
          : <table>
              <thead>
                <tr><th>#</th><th>From Date</th><th>To Date</th><th>Days</th><th>Reason</th><th>Applied On</th><th>Status</th></tr>
              </thead>
              <tbody>
                {myLeaves.map((l,i)=>{
                  const days = Math.round((new Date(l.toDate)-new Date(l.fromDate))/86400000)+1;
                  return (
                    <tr key={l.id}>
                      <td style={{ color:"#475569" }}>{i+1}</td>
                      <td style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12 }}>{l.fromDate}</td>
                      <td style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12 }}>{l.toDate}</td>
                      <td style={{ textAlign:"center" }}><strong style={{ color:C.amber }}>{days} day{days>1?"s":""}</strong></td>
                      <td style={{ color:C.muted, fontSize:12, maxWidth:160 }}>{l.reason||"—"}</td>
                      <td style={{ fontSize:12, color:"#475569" }}>{l.submittedAt?l.submittedAt.slice(0,10):"—"}</td>
                      <td><span className={`chip chip-${l.status}`}>{l.status}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
        }
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// COORDINATOR APP
// ─────────────────────────────────────────────────────────────────────────────
function CoordinatorApp({ user, coordinatorEvents, setCoordinatorEvents, events, toast, onLogout, activeTab, setActiveTab }) {
  const navItems = [
    { label:"Events" },
    { id:"coord-events",  icon:"🎪", name:"Submit Event" },
    { id:"coord-history", icon:"📜", name:"My Submissions" },
  ];
  const tabNames = { "coord-events":"Submit Event", "coord-history":"Submission History" };

  const tabs = {
    "coord-events":  <CoordSubmitEvent user={user} coordinatorEvents={coordinatorEvents} setCoordinatorEvents={setCoordinatorEvents} toast={toast}/>,
    "coord-history": <CoordHistory user={user} coordinatorEvents={coordinatorEvents} events={events}/>,
  };

  return (
    <AppShell user={user} navItems={navItems} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={onLogout} topbarTitle={`Coordinator — ${tabNames[activeTab]||""}`}>
      <div className="fade-up">{tabs[activeTab]}</div>
    </AppShell>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// COORDINATOR: SUBMIT EVENT
// Coordinator creates an event, marks student attendance, then submits to
// faculty for approval. Only after faculty approves does it count in AMS.
// ─────────────────────────────────────────────────────────────────────────────
function CoordSubmitEvent({ user, coordinatorEvents, setCoordinatorEvents, toast }) {
  const today = new Date().toISOString().slice(0,10);
  const [evName,    setEvName]    = useState("");
  const [evDate,    setEvDate]    = useState(today);
  const [evDesc,    setEvDesc]    = useState("");
  const [attendees, setAttendees] = useState(() => { const m={}; STUDENTS.forEach(s=>m[s.key]="absent"); return m; });
  const [search,    setSearch]    = useState("");
  const [phase,     setPhase]     = useState("form"); // "form" | "mark"
  const [submitting,setSub]       = useState(false);

  function startMarking() {
    if (!evName.trim()) { toast("Enter event name.", "error"); return; }
    if (!evDate)        { toast("Select event date.", "error"); return; }
    setPhase("mark");
  }

  async function submitEvent() {
    const presentCount = Object.values(attendees).filter(v=>v==="present").length;
    setSub(true);
    try {
      const id = "ce_" + Date.now();
      setCoordinatorEvents(p => ({
        ...p,
        [id]: {
          eventName:   evName.trim(),
          date:        evDate,
          description: evDesc.trim(),
          attendees:   { ...attendees },
          coordUid:    user.uid,
          coordName:   user.name,
          status:      "pending",
          submittedAt: new Date().toISOString(),
        }
      }));
      toast(`Event submitted for faculty approval ✅ (${presentCount} present)`, "success");
      // Reset form
      setEvName(""); setEvDate(today); setEvDesc("");
      const m={}; STUDENTS.forEach(s=>m[s.key]="absent"); setAttendees(m);
      setPhase("form"); setSearch("");
    } finally { setSub(false); }
  }

  function toggleAll(val) { const m={}; STUDENTS.forEach(s=>m[s.key]=val); setAttendees(m); }
  const filt = STUDENTS.filter(s=>!search||s.name.toLowerCase().includes(search.toLowerCase())||s.roll.includes(search));
  const presentCount = Object.values(attendees).filter(v=>v==="present").length;

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <Alert type="info">
        ℹ️ As coordinator, you create events and mark attendance. Your submission goes to faculty for approval.
        Only <strong>approved</strong> events count in student attendance records.
      </Alert>

      {phase==="form" ? (
        <Card title="🎪 New Event Details">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            <FormGroup label="Event Name">
              <input className="form-input" placeholder="e.g. Industry Expert Talk" value={evName} onChange={e=>setEvName(e.target.value)}/>
            </FormGroup>
            <FormGroup label="Date">
              <input className="form-input" type="date" value={evDate} onChange={e=>setEvDate(e.target.value)}/>
            </FormGroup>
          </div>
          <FormGroup label="Description (optional)">
            <input className="form-input" placeholder="Brief description of the event…" value={evDesc} onChange={e=>setEvDesc(e.target.value)}/>
          </FormGroup>
          <button className="btn-primary" onClick={startMarking}>➡️ Next: Mark Attendance</button>
        </Card>
      ) : (
        <Card
          title={`✅ Mark Attendance — ${evName} (${evDate})`}
          action={<button className="btn-secondary btn-sm" onClick={()=>setPhase("form")}>← Edit Details</button>}>
          <div style={{ display:"flex", gap:8, marginBottom:12, flexWrap:"wrap", alignItems:"center" }}>
            <div style={{ position:"relative", flex:1, minWidth:180 }}>
              <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", fontSize:14, color:C.muted }}>🔍</span>
              <input className="search-input" placeholder="Search by name or roll…" value={search} onChange={e=>setSearch(e.target.value)}/>
            </div>
            <button className="btn-secondary btn-sm" onClick={()=>toggleAll("present")}>✅ All Present</button>
            <button className="btn-secondary btn-sm" onClick={()=>toggleAll("absent")}>❌ All Absent</button>
            <span style={{ fontSize:13, color:C.green, fontWeight:700 }}>{presentCount} present</span>
          </div>

          <div style={{ border:`1px solid ${C.border}`, borderRadius:10, maxHeight:420, overflowY:"auto", marginBottom:16 }}>
            {filt.map((s,i)=>(
              <div key={s.key} className="row-hover" style={{ display:"flex", alignItems:"center", gap:12, padding:"9px 16px", borderBottom:i<filt.length-1?`1px solid ${C.border}`:"none" }}>
                <span style={{ fontSize:11, color:"#475569", width:46, fontFamily:"'JetBrains Mono',monospace", fontWeight:600 }}>{s.roll}</span>
                <span style={{ flex:1, fontSize:13.5, fontWeight:500, color:"#cbd5e1" }}>{s.name}</span>
                <div style={{ display:"flex", gap:6 }}>
                  {["present","absent"].map(st=>(
                    <button key={st} onClick={()=>setAttendees(p=>({...p,[s.key]:st}))}
                      style={{ padding:"5px 14px", borderRadius:99, fontSize:11, fontWeight:700, cursor:"pointer", transition:"all .15s", border:"none",
                        background:attendees[s.key]===st?(st==="present"?"rgba(16,185,129,.2)":"rgba(239,68,68,.2)"):"rgba(255,255,255,.04)",
                        color:attendees[s.key]===st?(st==="present"?"#34d399":"#f87171"):"#475569",
                        outline:attendees[s.key]===st?`1.5px solid ${st==="present"?"#10b981":"#ef4444"}`:"1.5px solid transparent",
                      }}>
                      {st==="present"?"Present":"Absent"}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding:"12px 16px", background:"rgba(245,158,11,.06)", border:"1px solid rgba(245,158,11,.2)", borderRadius:10, fontSize:13, color:C.amber, marginBottom:16 }}>
            ⚠️ Once submitted, this will be sent to faculty for review. Faculty may edit the attendance before approving.
          </div>

          <button className="btn-primary" onClick={submitEvent} disabled={submitting}>
            {submitting?"⏳ Submitting…":"📤 Submit to Faculty for Approval"}
          </button>
        </Card>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// COORDINATOR: SUBMISSION HISTORY
// ─────────────────────────────────────────────────────────────────────────────
function CoordHistory({ user, coordinatorEvents, events }) {
  const mySubmissions = Object.entries(coordinatorEvents)
    .filter(([,e])=>e.coordUid===user.uid)
    .sort((a,b)=>(b[1].submittedAt||"").localeCompare(a[1].submittedAt||""));

  const pending  = mySubmissions.filter(([,e])=>e.status==="pending").length;
  const approved = mySubmissions.filter(([,e])=>e.status==="approved").length;
  const rejected = mySubmissions.filter(([,e])=>e.status==="rejected").length;

  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:22 }}>
        <StatCard icon="📋" label="Total Submitted"  value={mySubmissions.length} bg="rgba(59,130,246,.12)"/>
        <StatCard icon="⏳" label="Pending"           value={pending}              bg="rgba(245,158,11,.12)" color={C.amber}/>
        <StatCard icon="✅" label="Approved"          value={approved}             bg="rgba(16,185,129,.12)" color={C.green}/>
        <StatCard icon="❌" label="Rejected"          value={rejected}             bg="rgba(239,68,68,.12)"  color={C.red}/>
      </div>

      <Card title="📜 My Event Submissions">
        {!mySubmissions.length
          ? <div style={{ textAlign:"center", color:C.muted, padding:30 }}>You haven't submitted any events yet.</div>
          : mySubmissions.map(([id,ce])=>(
            <div key={id} style={{ border:`1px solid ${C.border}`, borderRadius:12, marginBottom:12, overflow:"hidden" }}>
              <div style={{ padding:"13px 18px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:10,
                background: ce.status==="approved"?"rgba(16,185,129,.05)":ce.status==="rejected"?"rgba(239,68,68,.05)":"rgba(245,158,11,.05)" }}>
                <div>
                  <div style={{ fontSize:14, fontWeight:700, color:"#f1f5f9" }}>{ce.eventName}</div>
                  <div style={{ fontSize:12, color:C.muted, marginTop:3 }}>
                    📅 {ce.date} &nbsp;·&nbsp; Submitted: {ce.submittedAt?.slice(0,10)||"—"}
                    {ce.description && <span> &nbsp;·&nbsp; 📝 {ce.description}</span>}
                  </div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:18, fontWeight:700, color:C.green }}>{Object.values(ce.attendees||{}).filter(v=>v==="present").length}</div>
                    <div style={{ fontSize:10, color:C.muted }}>Present</div>
                  </div>
                  <span className={`chip chip-${ce.status}`}>{ce.status}</span>
                </div>
              </div>
              {ce.status==="approved" && (
                <div style={{ padding:"8px 18px", background:"rgba(16,185,129,.04)", fontSize:12, color:"#34d399" }}>
                  ✅ Approved on {ce.approvedAt?.slice(0,10)||"—"} — attendance is now live in student records.
                </div>
              )}
              {ce.status==="rejected" && (
                <div style={{ padding:"8px 18px", background:"rgba(239,68,68,.04)", fontSize:12, color:"#f87171" }}>
                  ❌ Rejected on {ce.rejectedAt?.slice(0,10)||"—"} — this event will not count in attendance.
                </div>
              )}
              {ce.status==="pending" && (
                <div style={{ padding:"8px 18px", background:"rgba(245,158,11,.04)", fontSize:12, color:C.amber }}>
                  ⏳ Awaiting faculty review — attendance not yet counted.
                </div>
              )}
            </div>
          ))
        }
      </Card>
    </div>
  );
}
