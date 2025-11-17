// src/App.jsx
import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
} from "react-router-dom";
import ScreenTimeDashboard from "./Screen";

/* ----------------- auth helpers ----------------- */
const isAuthenticated = () => !!localStorage.getItem("authUser");

function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}


/* ----------------- Login ----------------- */
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      setMsg("Invalid credentials. Try again.");
      return;
    }

    localStorage.setItem("authUser", JSON.stringify(user));
    navigate("/portal");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center">Login</h2>
        <form onSubmit={handleLogin} className="mt-4 space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="w-full py-2 bg-indigo-600 text-white rounded">Login</button>

          {msg && <p className="text-red-500 text-sm text-center">{msg}</p>}

          <p className="text-sm text-center mt-2">
            Don't have an account? <Link to="/signup" className="text-indigo-600">Signup</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

/* ----------------- Signup ----------------- */
function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.find((u) => u.email === email);
    if (exists) {
      setMsg("User already exists");
      return;
    }
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    setMsg("Account created! Redirecting to login...");
    setTimeout(() => navigate("/login"), 1200);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center">Signup</h2>
        <form onSubmit={handleSignup} className="mt-4 space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-2 border rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="w-full py-2 bg-indigo-600 text-white rounded">Create Account</button>

          {msg && <p className="text-green-600 text-sm text-center">{msg}</p>}

          <p className="text-sm text-center mt-2">
            Already have an account? <Link to="/login" className="text-indigo-600">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

/* ----------------- Portal (converted HTML -> JSX) ----------------- */
function Portal() {
  // replicate menu and form behaviour in React state
  const [menuOpen, setMenuOpen] = useState(false);
  const [parentEmail, setParentEmail] = useState("");
  const [childUser, setChildUser] = useState("");
  const [formMsg, setFormMsg] = useState("");
  const [lastAction, setLastAction] = useState("No actions yet.");

  const validateEmail = (e) => /^\S+@\S+\.\S+$/.test(e);

  const handleSubmit = (ev) => {
    ev.preventDefault();
    setFormMsg("");
    const email = parentEmail.trim();
    const child = childUser.trim();
    if (!validateEmail(email)) {
      setFormMsg("Please enter a valid parent email.");
      return;
    }

    const time = new Date().toLocaleString();
    setFormMsg(`Verification email sent to ${email}. Parent can now approve linking for ${child}.`);
    setLastAction(`Linked child '${child}' to parent email '${email}' (at ${time}).`);
  };

  const handleReset = () => {
   setTimeout(() => navigate("/LinkAcc"), 1200);
  };

  const navigate = useNavigate ? null : null; // placeholder if needed

  return (
    <div className="antialiased bg-gray-50 text-gray-800 min-h-screen">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-indigo-600 to-pink-500 flex items-center justify-center text-white font-bold">Ali</div>
            <div>
              <h1 className="text-lg font-semibold"></h1>
              <p className="text-xs text-gray-500">Social media addiction & loneliness</p>
            </div>
          </a>

          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#research" className="hover:text-indigo-600">Research</a>
            <a href="#tools" className="hover:text-indigo-600">Tools</a>
            <a href="#parental" className="hover:text-indigo-600">Parental Control</a>
            <a href="#resources" className="hover:text-indigo-600">Resources</a>
          </nav>

          <div className="hidden md:block">
            <button onClick={() => { localStorage.removeItem("authUser"); window.location.href = "/login"; }} className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm">Logout</button>
          </div>

          <button className="md:hidden p-2 rounded bg-gray-100" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-b">
          <div className="px-6 py-4 flex flex-col gap-3">
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#research" className="hover:text-indigo-600">Research</a>
            <a href="#tools" className="hover:text-indigo-600">Tools</a>
            <a href="#parental" className="hover:text-indigo-600">Parental Control</a>
            <a href="#resources" className="hover:text-indigo-600">Resources</a>
            <button onClick={() => { localStorage.removeItem("authUser"); window.location.href = "/login"; }} className="px-4 py-2 bg-indigo-600 text-white rounded-md text-center">Logout</button>
          </div>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-indigo-600 font-semibold"></h2>
            <h3 className="text-3xl font-extrabold mt-2"> Social media addiction and loneliness in children</h3>
            <p className="mt-4 text-gray-600">We combine research-backed strategies, awareness resources and a parental-control workflow that allows parents to link their email to a child's account to enable supervised settings and activity summaries.</p>
            <div className="mt-6 flex gap-3">
              <a href="#parental" className="px-5 py-3 bg-indigo-600 text-white rounded-md">Parental Control</a>
              <a href="#research" className="px-5 py-3 border rounded-md">Read Research</a>
            </div>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop" alt="People on devices" className="rounded-lg shadow-lg w-full object-cover h-64" />
          </div>
        </section>

        <section id="about" className="mt-12 bg-white p-6 rounded-lg shadow">
          <h4 className="text-xl font-semibold">About the project</h4>
          <p className="mt-3 text-gray-600">This project explores how excessive social media use links to feelings of loneliness among children and adolescents. It documents common behavioral patterns, provides intervention strategies, and provides a parental-control workflow using the parent's email for supervision and control of children's accounts.</p>
        </section>

        <section id="research" className="mt-8 grid md:grid-cols-3 gap-6">
          <article className="bg-white p-5 rounded-lg shadow">
            <h5 className="font-semibold">Findings</h5>
            <p className="mt-2 text-sm text-gray-600">Short summaries of the latest studies on social comparison, sleep disruption, and reduced face-to-face interaction.</p>
          </article>
          <article className="bg-white p-5 rounded-lg shadow">
            <h5 className="font-semibold">Policy</h5>
            <p className="mt-2 text-sm text-gray-600">Recommendations for schools and parents on managing screen-time and promoting healthy habits.</p>
          </article>
          <article className="bg-white p-5 rounded-lg shadow">
            <h5 className="font-semibold">Tools</h5>
            <p className="mt-2 text-sm text-gray-600">Simple app patterns and parental supervision workflows that can be implemented quickly.</p>
          </article>
        </section>

        <section id="tools" className="mt-8">
          <div className="bg-gradient-to-r from-indigo-50 to-white p-6 rounded-lg shadow">
            <h4 className="text-lg font-semibold">Intervention Tools</h4>
            <ul className="mt-3 grid md:grid-cols-3 gap-4">
              <li className="p-4 bg-white rounded">Daily screen-time limits</li>
              <li className="p-4 bg-white rounded">Scheduled  family hours</li>
              <li className="p-4 bg-white rounded">Activity monitoring &amp; reports</li>
            </ul>
          </div>
        </section>

        <section id="parental" className="mt-10 bg-white p-6 rounded-lg shadow">
          <h4 className="text-lg font-semibold">Parental Control</h4>
          <p className="mt-2 text-sm text-gray-600">Link a parent's email to a child's account for supervision and activity summaries.</p>

          <div className="mt-4 grid md:grid-cols-2 gap-6">
            <form id="linkForm" onSubmit={handleSubmit} className="space-y-4 bg-gray-50 p-4 rounded">
              <div>
                <label className="text-sm font-medium">Parent's email</label>
                <input id="parentEmail" type="email" placeholder="parent@example.com" required className="mt-1 w-full p-2 border rounded" value={parentEmail} onChange={(e) => setParentEmail(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium">Child's account username</label>
                <input id="childUser" type="text" placeholder="child_username" required className="mt-1 w-full p-2 border rounded" value={childUser} onChange={(e) => setChildUser(e.target.value)} />
              </div>

              <div className="flex gap-3">
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded" onClick={handleReset()}>Link account</button>
                <button type="button"  className="px-4 py-2 border rounded">Reset</button>
              </div>

              <p id="formMsg" className="text-sm text-gray-600">{formMsg}</p>
            </form>

            <div className="p-4 bg-white rounded">
              <h6 className="font-semibold">What linking does</h6>
              <ul className="mt-2 text-sm text-gray-600 list-disc ml-5">
                <li>Creates a supervised connection between parent and child</li>
                <li>Parent receives a summary report link</li>
                <li>Parent can enable screen-time limits or weekly activity emails</li>
              </ul>

              <div className="mt-4 border rounded p-3 bg-gray-50">
                <div className="text-sm text-gray-700"><strong>Last action:</strong></div>
                <div id="lastAction" className="mt-2 text-sm text-gray-500">{lastAction}</div>
              </div>
            </div>
          </div>
        </section>

        <section id="resources" className="mt-8">
          <h4 className="text-lg font-semibold">Resources</h4>
          <ul className="mt-3 text-sm text-gray-600 list-disc ml-5">
            <li>Guide: How parents can talk about social media use</li>
            <li>Fact sheet: Screen time and sleep in adolescents</li>
            <li>Community programs &amp; support groups</li>
          </ul>
        </section>

        <section id="contact" className="mt-8 bg-white p-6 rounded-lg shadow">
          <h4 className="text-lg font-semibold">Contact</h4>
          <p className="mt-2 text-sm text-gray-600">Project lead: ALi@CO-FOUNDER.ORG</p>
        </section>
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div>© 2025  Social Media Addiction &amp; Loneliness</div>
          <div className="mt-3 md:mt-0">All rights reserved</div>
        </div>
      </footer>
    </div>
  );
}

/* ----------------- Home ----------------- */
function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-8 text-center">
      <h1 className="text-4xl font-bold text-indigo-600"></h1>
      <p className="mt-3 text-gray-700 max-w-xl mx-auto">
        A research-based platform focused on reducing social media addiction & strengthening mental well-being.
      </p>

      <div className="mt-6 flex justify-center gap-4">
        <Link to="/login" className="px-5 py-3 bg-indigo-600 text-white rounded">Login</Link>
        <Link to="/signup" className="px-5 py-3 border rounded">Signup</Link>
      </div>
    </div>
  );
}

/* ----------------- App (Router) ----------------- */
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="LinkAcc" element={<ScreenTimeDashboard/>} />

        <Route
          path="/portal"
          element={
            <ProtectedRoute>
              <Portal />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
