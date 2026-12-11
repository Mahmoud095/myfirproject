
const axios = require('axios');

  const servers = [
  { url: 'http://doesNotExist.bosta.co', priority: 1},
  { url: 'http://bosta.co', priority: 7},
  { url: 'http://offline.bosta.co', priority: 2},
  { url: 'http://google.com', priority: 4}
]; 

async function findServer() {
  try{
  const requests = servers.map((url) => axios.get(url, {timeout: 5000}));

  const results = await Promise.allSettled(requests);

  
  const onlineServers = results.filter((result) => result.status === 'fulfilled').map((result) => result.value);

  if (onlineServers.length === 0) {
    throw new Error('No servers are currently online.');
  }

  
  onlineServers.sort((a, b) => a.priority - b.priority);
  return onlineServers[0];
  
  } catch(error){
      console.error('Http error:', error.message);
  }
}
findServer();




    console.error('HTTP error:', error.message);
  }
}
checkState(); // result is done and return the html page source code +

