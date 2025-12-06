import React, { useEffect, useState } from 'react';
import './App.css'

const App = () => {
  const [userData, setUserData] = useState(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setUserData(data);
      })
      .catch(err => {
        console.error('Fetching error:', err);
        setHasError(true);
      });
  }, []);


  let content;

  if (hasError) {
    content = <h4 style={{ color: 'red' }}>An error occurred while loading data.</h4>;
  } else if (userData) {
    content = userData.map(user => (
      <h2 key={user.id}>{user.name}</h2>
    ));
  } else {
    content = <p>Loading user list...</p>;
  }


  return (
    <div>
      <h1>React API Call Example</h1>
      {content}

    </div>
  );
};

export default App;