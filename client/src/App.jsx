import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const sections = ['Reading', 'Writing', 'Listening', 'Speaking'];
const syllabusItems = [
  'Understand IELTS format and marking criteria',
  'Reading question types and time management',
  'Writing task 1 charts, maps, process responses',
  'Writing task 2 opinion/discussion essays',
  'Listening predictions and note completion skills',
  'Speaking fluency, coherence, lexical resources',
  'Weekly full mock and progress review'
];

function App() {
  const [dashboard, setDashboard] = useState({ attempts: 0, highestBand: 0, avgBand: 0, timeSpentMinutes: 0 });
  const [attempts, setAttempts] = useState([]);
  const [weakAreas, setWeakAreas] = useState([]);

  useEffect(() => {
    const run = async () => {
      const [dashRes, attemptRes] = await Promise.all([
        axios.get('/api/dashboard/summary'),
        axios.get('/api/tests/attempts')
      ]);
      setDashboard(dashRes.data);
      setAttempts(attemptRes.data);
      setWeakAreas(dashRes.data.weakAreas || []);
    };
    run().catch(() => undefined);
  }, []);

  const fullMocks = useMemo(() => Array.from({ length: 10 }, (_, i) => `Full Mock ${i + 1}`), []);

  return (
    <>
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />

      <header className="hero" id="home">
        <nav className="nav">
          <h2>IELTS Prep Hub</h2>
          <a className="btn btn-outline" href="#dashboard">Dashboard</a>
        </nav>
        <div className="hero-grid">
          <section className="hero-copy glass">
            <p className="tag">React + Node.js + MongoDB</p>
            <h1>What is IELTS, why it is important, scoring, and where to apply.</h1>
            <p>
              IELTS is required for study, work, and migration in many countries. This platform provides guided
              preparation, practice mocks, history tracking, retry comparisons, and progress analytics.
            </p>
            <ul className="hero-points">
              <li>Know exam format and score logic clearly</li>
              <li>Practice full mocks + section mocks</li>
              <li>Get feedback, retry analysis, and growth charting</li>
            </ul>
            <a className="btn btn-primary" href="#journey">Get Started</a>
          </section>

          <section className="hero-card glass floating-card">
            <h3>IELTS Snapshot</h3>
            <div className="stats-grid">
              <article><span>4</span><p>Sections</p></article>
              <article><span>0-9</span><p>Band</p></article>
              <article><span>10</span><p>Full mocks</p></article>
              <article><span>40</span><p>Section mocks</p></article>
            </div>
            <p className="small-note">Backend-ready architecture with saved attempts in MongoDB.</p>
          </section>
        </div>
      </header>

      <main>
        <section id="journey" className="section">
          <h2>Choose Your Journey</h2>
          <div className="card-grid two">
            <article className="glass card">
              <h3>Preparation</h3>
              <p>Checklist syllabus, curated books/websites, and weakness-based YouTube recommendations.</p>
              <a className="btn btn-secondary" href="#preparation">Open Preparation</a>
            </article>
            <article className="glass card">
              <h3>Practice</h3>
              <p>Full mock tests and section-wise tests with previous score history and retry mode.</p>
              <a className="btn btn-secondary" href="#practice">Open Practice</a>
            </article>
          </div>
        </section>

        <section id="practice" className="section">
          <h2>Practice Module</h2>
          <div className="card-grid two">
            <article className="glass card">
              <h3>Full Mock Tests (10)</h3>
              <div className="pill-row">{fullMocks.map((m) => <span className="pill" key={m}>{m}</span>)}</div>
            </article>
            <article className="glass card">
              <h3>Section-wise Tests</h3>
              <div className="pill-row">{sections.map((s) => <span className="pill" key={s}>{s}: 10 tests</span>)}</div>
            </article>
          </div>

          <article className="glass card">
            <h3>Attempt History + Retry Analysis</h3>
            <p>Shows old results, retry option, and score comparison for every attempt.</p>
            <div className="attempt-list">
              {attempts.length === 0 && <p className="small-note">No attempts yet.</p>}
              {attempts.map((attempt) => (
                <div key={attempt._id} className="attempt-item">
                  <strong>{attempt.testName}</strong>
                  <span>Band: {attempt.bandScore.toFixed(1)}</span>
                  {attempt.previousBand != null && <span>Previous: {attempt.previousBand.toFixed(1)}</span>}
                  {attempt.improvement != null && <span>Δ {attempt.improvement >= 0 ? '+' : ''}{attempt.improvement.toFixed(1)}</span>}
                </div>
              ))}
            </div>
          </article>
        </section>

        <section id="preparation" className="section">
          <h2>Preparation Module</h2>
          <div className="card-grid two">
            <article className="glass card">
              <h3>Syllabus Checklist</h3>
              <ul className="checklist">
                {syllabusItems.map((item) => (
                  <li key={item}><input type="checkbox" readOnly /> <label>{item}</label></li>
                ))}
              </ul>
            </article>
            <article className="glass card">
              <h3>Resources</h3>
              <ul className="resource-list">
                <li>Official IELTS (British Council / IDP)</li>
                <li>Cambridge IELTS 1-18 books</li>
                <li>Makkar Speaking and Writing guides</li>
                <li>Youtube: IELTS Liz, E2 IELTS, Fastrack IELTS</li>
              </ul>
              <p className="small-note">AI recommendations can be connected using weak-area analytics.</p>
            </article>
          </div>
        </section>

        <section id="dashboard" className="section">
          <h2>Dashboard</h2>
          <div className="card-grid three">
            <article className="glass card metric"><h4>Total Attempts</h4><p>{dashboard.attempts}</p></article>
            <article className="glass card metric"><h4>Highest Band</h4><p>{dashboard.highestBand.toFixed(1)}</p></article>
            <article className="glass card metric"><h4>Avg Band</h4><p>{dashboard.avgBand.toFixed(1)}</p></article>
          </div>
          <article className="glass card">
            <h3>Weak Areas</h3>
            <div className="pill-row">{weakAreas.map((w) => <span className="pill" key={w}>{w}</span>)}</div>
            <p className="small-note">Time spent: {dashboard.timeSpentMinutes} minutes</p>
          </article>
        </section>
      </main>
    </>
  );
}

export default App;
