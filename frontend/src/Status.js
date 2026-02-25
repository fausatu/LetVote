import React, { useEffect, useState } from 'react';
import { getStatus } from './api';

function Status() {
  const [status, setStatus] = useState('');

  useEffect(() => {
    getStatus().then(data => setStatus(data.status));
  }, []);

  return <div>Status API : {status}</div>;
}

export default Status;
