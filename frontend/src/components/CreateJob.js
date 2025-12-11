import React, { useState } from 'react';

function CreateJob({ onJobCreated }) {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    fetch('http://localhost:5000/jobs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, location }),
    })
    .then(response => response.json())
    .then(data => {
      console.log('Job created:', data);
      alert(`Job "${data.title}" at ${data.location} created!`);
      setTitle('');
      setLocation('');
      if (onJobCreated) {
        onJobCreated();
      }
    })
    .catch(error => {
      console.error('Error creating job:', error);
      alert('Error creating job. See console for details.');
    });
  };

  return (
    <div>
      <h2>Create New Job Opening</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Title:
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Location:
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </label>
        </div>
        <button type="submit">Create</button>
      </form>
    </div>
  );
}

export default CreateJob;
