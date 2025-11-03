import React, { useState } from 'react';
import axios from 'axios';

const DataFetcher = () => {
  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:3030/list');
      setData(response.data);
    } catch (error) {
      if (!error.response) {
        // Network error occurred
        console.error('Network error:', error);
      } else {
        // The server responded with a status other than 200 range
        console.error('Error response:', error.response);
      }
    }
  };

  return (
    <div>
      <button onClick={fetchData}>Fetch Data</button>
      {data && <div>{JSON.stringify(data)}</div>}
    </div>
  );
};

export default DataFetcher;