import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import JobOpenings from './components/JobOpenings';
import CreateJob from './components/CreateJob';

function App() {
  const [jobs, setJobs] = useState([]);
  const [key, setKey] = useState(0); // Used to force re-render of JobOpenings

  const fetchJobs = useCallback(() => {
    fetch('http://localhost:5000/jobs')
      .then(response => response.json())
      .then(data => setJobs(data))
      .catch(error => console.error('Error fetching jobs:', error));
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs, key]);

  const handleJobCreated = () => {
    setKey(prevKey => prevKey + 1); // Trigger re-fetch
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>CV Screening Tool</h1>
      </header>
      <main>
        <CreateJob onJobCreated={handleJobCreated} />
        <JobOpenings jobs={jobs} />
      </main>
    </div>
  );
}

export default App;
