import React from 'react';

function JobOpenings({ jobs }) {
  return (
    <div>
      <h2>Job Openings</h2>
      <ul>
        {jobs && jobs.map(job => (
          <li key={job.id}>
            {job.title} - {job.location}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default JobOpenings;
