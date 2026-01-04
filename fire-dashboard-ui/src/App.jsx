import React, { useState, useEffect } from "react";

// App.jsx
// Single-file React + Tailwind demo application for your
// "Smart Fire Surveillance System" thesis output screens.
//
// How to use:
// 1. Create a React app (Create React App / Vite).
// 2. Install & configure Tailwind CSS (required for styling).
// 3. Replace src/App.jsx with this file and run the dev server.
// 4. All assets are mocked; no backend required. Use for screenshots.

export default function App() {
  const [route, setRoute] = useState("/login");
  const [user, setUser] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [logs, setLogs] = useState([]);
  const [cameras] = useState(["Cam-01 (Warehouse)", "Cam-02 (Storage)", "Cam-03 (Lobby)"]);
  const [selectedCam, setSelectedCam] = useState(cameras[0]);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (user) setRoute("/dashboard");
  }, [user]);
    // 🔹 Auto redirect after login
  useEffect(() => {
    if (user) setRoute("/dashboard");
  }, [user]);

  // 🔹 Fetch detection logs from backend
// Fetch logs (history)
useEffect(() => {
  fetch("http://127.0.0.1:5000/api/logs")
    .then(res => res.json())
    .then(data => {
      setLogs(data.map(item => ({
        id: item.timestamp,
        time: item.timestamp,
        cam: item.camera || "Webcam-01",
        type: item.status,
        conf: item.confidence || "N/A"
      })));
    })
    .catch(err => console.error("Logs error:", err));
}, []);

// Fetch latest alert
useEffect(() => {
  fetch("http://127.0.0.1:5000/api/latest")
    .then(res => res.json())
    .then(data => {
      if (data) {
        setAlerts([{
          id: data.timestamp,
          time: data.timestamp,
          camera: data.camera || "Webcam-01",
          type: data.status,
          confidence: data.confidence || "N/A",
          acknowledged: false
        }]);
      }
    })
    .catch(err => console.error("Latest error:", err));
}, []);



  function login(username, password) {
    // Mock auth: any non-empty username
    if (!username) return false;
    setUser({ name: username, role: username === "admin" ? "admin" : "viewer" });
    return true;
  }

  function logout() {
    setUser(null);
    setRoute("/login");
  }

  function acknowledgeAlert(id) {
    setAlerts((a) => a.map((al) => (al.id === id ? { ...al, acknowledged: true } : al)));
  }

  function simulateFire() {
    const newAlert = {
      id: Date.now(),
      time: new Date().toISOString().slice(0, 19).replace('T', ' '),
      camera: selectedCam,
      type: "Fire",
      confidence: (0.75 + Math.random() * 0.2).toFixed(2),
      image: null,
      acknowledged: false
    };
    setAlerts((a) => [newAlert, ...a]);
    setLogs((l) => [
      { id: newAlert.id, time: newAlert.time, cam: newAlert.camera, type: newAlert.type, conf: newAlert.confidence },
      ...l
    ]);
    setRoute('/detected');
  }

  function clearLogs() { setLogs([]); }

  return (
    <div className={dark ? 'min-h-screen bg-gray-900 text-gray-100' : 'min-h-screen bg-gray-50 text-gray-900'}>
      <Header
        user={user}
        onLogout={logout}
        dark={dark}
        setDark={(v) => setDark(v)}
        route={route}
        setRoute={setRoute}
      />

      <div className="p-6">
        {route === "/login" && (
          <Login onLogin={(u,p)=>login(u,p)} onSuccess={(u)=>{login(u);}} onGotoSignup={()=>{}} />
        )}

        {route === "/dashboard" && (
          <Dashboard
            user={user}
            alerts={alerts}
            onAcknowledge={acknowledgeAlert}
            onSimulate={simulateFire}
            cameras={cameras}
            selectedCam={selectedCam}
            setSelectedCam={setSelectedCam}
            logs={logs}
            setRoute={setRoute}
          />
        )}

        {route === "/detected" && (
          <FireDetected
            alert={alerts[0]}
            onAcknowledge={() => acknowledgeAlert(alerts[0]?.id)}
            onBack={() => setRoute('/dashboard')}
          />
        )}

        {route === "/alerts" && (
          <AlertsScreen alerts={alerts} onAcknowledge={acknowledgeAlert} />
        )}

        {route === "/logs" && (
          <LogsScreen logs={logs} onClear={clearLogs} />
        )}

        {route === "/admin" && (
          <AdminScreen user={user} cameras={cameras} />
        )}
      </div>

      <Footer />
    </div>
  );
}

function Header({ user, onLogout, dark, setDark, route, setRoute }) {
  return (
    <header className={"flex items-center justify-between px-6 py-4 shadow-sm " + (dark ? 'bg-gray-800' : 'bg-white') }>
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-red-500 to-orange-400 flex items-center justify-center text-white text-xl font-bold">🔥</div>
        <div>
          <h1 className="font-semibold text-lg">Smart Fire Surveillance</h1>
          <p className="text-sm opacity-80">AI + Cloud Real-time Monitoring</p>
        </div>
      </div>

      <nav className="flex items-center gap-3">
        <button className={`px-3 py-2 rounded ${route==='/dashboard'?'bg-gray-200/50':''}`} onClick={()=>setRoute('/dashboard')}>Dashboard</button>
        <button className={`px-3 py-2 rounded ${route==='/alerts'?'bg-gray-200/50':''}`} onClick={()=>setRoute('/alerts')}>Alerts</button>
        <button className={`px-3 py-2 rounded ${route==='/logs'?'bg-gray-200/50':''}`} onClick={()=>setRoute('/logs')}>Logs</button>
        <button className={`px-3 py-2 rounded ${route==='/admin'?'bg-gray-200/50':''}`} onClick={()=>setRoute('/admin')}>Admin</button>
        <button className="px-3 py-2 rounded bg-white/10" onClick={()=>setDark(!dark)}>{dark? 'Light' : 'Dark'}</button>
        {user ? (
          <div className="flex items-center gap-2 ml-3">
            <div className="text-sm opacity-80">{user.name}</div>
            <button className="px-3 py-1 rounded bg-red-600 text-white text-sm" onClick={onLogout}>Logout</button>
          </div>
        ) : (
          <button className="px-3 py-1 rounded bg-blue-600 text-white text-sm" onClick={()=>setRoute('/login')}>Login</button>
        )}
      </nav>
    </header>
  );
}

function Footer(){
  return (
    <footer className="px-6 py-4 text-sm opacity-80 text-center border-t border-gray-200/10">
      Built with ❤️ • AI Detection • Cloud Storage • AWS-ready
    </footer>
  );
}

function Login({ onLogin }){
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState(null);

  function doLogin(e){
    e.preventDefault();
    if(!username){ setErr('Enter username'); return; }
    onLogin(username,password);
  }

  return (
    <div className="max-w-2xl mx-auto grid grid-cols-2 gap-6 items-center">
      <div className="p-8 rounded-xl shadow bg-white/5">
        <h2 className="text-2xl font-semibold mb-4">Welcome Back</h2>
        <p className="text-sm opacity-80 mb-6">Login to access the Smart Fire Surveillance Dashboard.</p>
        <form onSubmit={doLogin} className="space-y-4">
          <div>
            <label className="text-sm block mb-1">Username</label>
            <input value={username} onChange={e=>setUsername(e.target.value)} className="w-full px-3 py-2 rounded bg-white/5" />
          </div>
          <div>
            <label className="text-sm block mb-1">Password</label>
            <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="w-full px-3 py-2 rounded bg-white/5" />
          </div>
          {err && <div className="text-red-400">{err}</div>}
          <div>
            <button type="submit" className="w-full px-4 py-2 rounded bg-blue-600 text-white">Login</button>
          </div>
        </form>
      </div>

      <div className="p-8 rounded-xl shadow bg-white/5">
        <h3 className="font-semibold mb-2">Quick Preview</h3>
        <p className="text-sm opacity-80 mb-4">Use username <code>admin</code> (role = admin) or any other name for viewer.</p>
        <div className="bg-black/60 rounded h-48 flex items-center justify-center text-white">
          <div className="text-center">
            <div className="text-xl font-semibold">Live Camera Preview</div>
            <div className="text-xs opacity-80">(Placeholder - replace with RTSP/WebRTC stream)</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ user, alerts, onAcknowledge, onSimulate, cameras, selectedCam, setSelectedCam, logs, setRoute }){
  const recent = alerts.slice(0,4);
  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8">
          <div className="rounded-2xl bg-white/5 p-4 shadow">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold">Live Monitoring</h2>
              <div className="flex items-center gap-3">
                <select className="px-2 py-1 rounded bg-white/5" value={selectedCam} onChange={(e)=>setSelectedCam(e.target.value)}>
                  {cameras.map(c=> <option key={c} value={c}>{c}</option>)}
                </select>
                <button className="px-3 py-1 rounded bg-red-600 text-white" onClick={onSimulate}>Simulate Fire</button>
              </div>
            </div>

            <div className="bg-black/70 rounded h-64 flex items-center justify-center text-white mb-3">
              <div className="text-center">
                <div className="font-semibold text-lg">{selectedCam} — Live Stream</div>
                <div className="text-xs opacity-80">AI: Active • FPS: 24</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <StatCard title="Incidents (7d)" value={4} subtitle="2 critical" />
              <StatCard title="Avg Confidence" value={0.82} subtitle="AI detections" />
              <StatCard title="Avg Response" value={'00:02:34'} subtitle={'Acknowledgement'} />
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-white/5 p-4 shadow">
            <h3 className="font-semibold mb-3">Recent Incidents</h3>
            <div className="grid grid-cols-3 gap-4">
              {recent.map(r=> (
                <div key={r.id} className={`p-3 rounded-lg ${r.type==='Fire'?'bg-red-600/20':'bg-yellow-500/10'}`}>
                  <div className="font-semibold">{r.type} detected</div>
                  <div className="text-sm opacity-80">{r.camera} • {r.time}</div>
                  <div className="text-xs mt-2">Confidence: {r.confidence}</div>
                  <div className="mt-2">
                    <button className="px-2 py-1 rounded bg-white/10 text-sm mr-2" onClick={()=>onAcknowledge(r.id)}>Acknowledge</button>
                    <button className="px-2 py-1 rounded bg-white/10 text-sm" onClick={()=>setRoute('/detected')}>View</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="col-span-4 space-y-4">
          <div className="rounded-2xl bg-white/5 p-4 shadow">
            <h3 className="font-semibold mb-3">Alerts</h3>
            <div className="space-y-3 max-h-64 overflow-auto">
              {alerts.map(a=> (
                <div key={a.id} className={`p-3 rounded-lg flex items-start gap-3 ${a.type==='Fire'?'bg-red-600/20':''}`}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10">{a.type==='Fire'?'🔥':'💨'}</div>
                  <div className="flex-1 text-sm">
                    <div className="font-semibold">{a.type} detected</div>
                    <div className="opacity-80 text-xs">{a.camera} • {a.time}</div>
                    <div className="text-xs mt-1">Confidence: {a.confidence}</div>
                  </div>
                  <div className="flex flex-col gap-2">
                    {!a.acknowledged && <button className="px-2 py-1 rounded bg-green-600 text-white text-xs" onClick={()=>onAcknowledge(a.id)}>Ack</button>}
                    <button className="px-2 py-1 rounded bg-white/10 text-xs" onClick={()=>{}}>Details</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white/5 p-4 shadow">
            <h3 className="font-semibold mb-3">System Health</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 rounded bg-white/3">AI Service<br/><span className="font-semibold">Running</span></div>
              <div className="p-3 rounded bg-white/3">API Gateway<br/><span className="font-semibold">OK</span></div>
              <div className="p-3 rounded bg-white/3">DynamoDB<br/><span className="font-semibold">OK</span></div>
              <div className="p-3 rounded bg-white/3">S3 Storage<br/><span className="font-semibold">Healthy</span></div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function FireDetected({ alert, onAcknowledge, onBack }){
  if(!alert) return (
    <div className="max-w-3xl mx-auto p-6 rounded shadow bg-white/5">
      <h2 className="font-semibold">No recent alerts</h2>
      <p className="text-sm opacity-80">Simulate or wait for an event to see the Fire Detected screen.</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-2 gap-6">
      <div className="rounded-2xl bg-white/5 p-4 shadow">
        <h2 className="font-semibold mb-2">Fire Detected</h2>
        <div className="text-sm opacity-80 mb-4">{alert.camera} • {alert.time}</div>
        <div className="bg-black/70 rounded h-64 flex items-center justify-center text-white mb-4">Incident Video / Image</div>
        <div className="text-sm">Type: <span className="font-semibold">{alert.type}</span></div>
        <div className="text-sm">Confidence: <span className="font-semibold">{alert.confidence}</span></div>
        <div className="mt-4 flex gap-3">
          <button className="px-3 py-1 rounded bg-red-600 text-white" onClick={onAcknowledge}>Acknowledge</button>
          <button className="px-3 py-1 rounded bg-white/10" onClick={onBack}>Back to Dashboard</button>
        </div>
      </div>

      <div className="rounded-2xl bg-white/5 p-4 shadow">
        <h3 className="font-semibold mb-3">Suggested Actions</h3>
        <ul className="list-disc pl-5 text-sm opacity-85 space-y-2">
          <li>Verify camera feed and incident image.</li>
          <li>Trigger onsite alarm and notify emergency services.</li>
          <li>Evacuate nearby personnel from affected area.</li>
          <li>Review logs and playback stored video in S3.</li>
        </ul>

        <div className="mt-6">
          <h4 className="font-semibold mb-2">Notifications</h4>
          <div className="text-sm opacity-80">Alerts will be sent via SMS / Email (SNS) to configured subscribers.</div>
        </div>
      </div>
    </div>
  );
}

function AlertsScreen({ alerts, onAcknowledge }){
  return (
    <div className="max-w-4xl mx-auto p-4 rounded-2xl bg-white/5 shadow">
      <h2 className="font-semibold mb-4">Alerts & Notifications</h2>
      <div className="space-y-3">
        {alerts.map(a=> (
          <div key={a.id} className={`p-3 rounded-lg flex items-center justify-between ${a.type==='Fire'?'bg-red-600/20':''}`}>
            <div>
              <div className="font-semibold">{a.type} • {a.camera}</div>
              <div className="text-xs opacity-80">{a.time}</div>
              <div className="text-xs mt-1">Confidence: {a.confidence}</div>
            </div>
            <div className="flex gap-2">
              {!a.acknowledged && <button className="px-3 py-1 rounded bg-green-600 text-white text-sm" onClick={()=>onAcknowledge(a.id)}>Acknowledge</button>}
              <button className="px-3 py-1 rounded bg-white/10 text-sm">Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LogsScreen({ logs, onClear }){
  return (
    <div className="max-w-5xl mx-auto p-4 rounded-2xl bg-white/5 shadow">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold">Detection Logs</h2>
        <div className="flex gap-2">
          <button className="px-3 py-1 rounded bg-white/10">Export CSV</button>
          <button className="px-3 py-1 rounded bg-red-600 text-white" onClick={onClear}>Clear Logs</button>
        </div>
      </div>

      <div className="overflow-auto">
        <table className="w-full text-sm table-auto">
          <thead>
            <tr className="text-left text-xs opacity-80">
              <th className="pb-2">Time</th>
              <th className="pb-2">Camera</th>
              <th className="pb-2">Type</th>
              <th className="pb-2">Confidence</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(l=> (
              <tr key={l.id} className="border-t border-white/5">
                <td className="py-2 text-xs opacity-90">{l.time}</td>
                <td className="py-2">{l.cam}</td>
                <td className="py-2">{l.type}</td>
                <td className="py-2">{l.conf}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminScreen({ user, cameras }){
  return (
    <div className="max-w-4xl mx-auto p-4 rounded-2xl bg-white/5 shadow">
      <h2 className="font-semibold mb-4">System Admin</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded bg-white/3">
          <h3 className="font-semibold mb-2">Cameras</h3>
          <ul className="text-sm space-y-2">
            {cameras.map((c,i)=> <li key={i}>{c} <span className="text-xs opacity-70">(Active)</span></li>)}
          </ul>
        </div>

        <div className="p-4 rounded bg-white/3">
          <h3 className="font-semibold mb-2">Integrations</h3>
          <div className="text-sm opacity-80">Presigned S3 uploads • API Gateway • DynamoDB • SNS</div>
          <div className="mt-3">
            <button className="px-3 py-1 rounded bg-white/10">Manage SNS Subscribers</button>
          </div>
        </div>

        <div className="col-span-2 p-4 rounded bg-white/3">
          <h3 className="font-semibold mb-2">System Settings</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs">Confidence Threshold</label>
              <input className="w-full px-2 py-1 rounded bg-white/5" defaultValue={0.7} />
            </div>
            <div>
              <label className="text-xs">Retention (days)</label>
              <input className="w-full px-2 py-1 rounded bg-white/5" defaultValue={30} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({title, value, subtitle}){
  return (
    <div className="p-4 rounded-xl bg-white/3">
      <div className="text-xs opacity-80">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm opacity-70 mt-2">{subtitle}</div>
    </div>
  );
}

// Sample data generators
function sampleAlerts(){
  return [
    { id: 1, time: '2025-10-27 08:11:23', camera: 'Cam-01 (Warehouse)', type: 'Fire', confidence: '0.93', acknowledged:false },
    { id: 2, time: '2025-10-26 21:40:03', camera: 'Cam-02 (Storage)', type: 'Smoke', confidence: '0.81', acknowledged:false },
    { id: 3, time: '2025-10-25 11:12:44', camera: 'Cam-03 (Lobby)', type: 'False Alarm', confidence: '0.45', acknowledged:true }
  ];
}

function sampleLogs(){
  return [
    { id: 101, time: '2025-10-27 08:11:23', cam: 'Cam-01', type: 'Fire', conf: '0.93' },
    { id: 102, time: '2025-10-26 21:40:03', cam: 'Cam-02', type: 'Smoke', conf: '0.81' },
    { id: 103, time: '2025-10-25 11:12:44', cam: 'Cam-03', type: 'False Alarm', conf: '0.45' }
  ];
}
