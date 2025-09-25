<script>
  let keywords = '';
  let location = '';
  let botStatus = 'Stopped'; // To display bot status

  const startBot = async () => {
    try {
      const response = await fetch('http://localhost:3000/start', { method: 'POST' });
      if (response.ok) {
        botStatus = 'Running';
        alert('Seek Bot activated.');
      } else {
        alert('Failed to activate Seek Bot. It might not be running or there was an error.');
      }
    } catch (error) {
      console.error('Error starting bot:', error);
      alert('Error communicating with Seek Bot server. Make sure the server is running.');
    }
  };

  const stopBot = async () => {
    try {
      const response = await fetch('http://localhost:3000/stop', { method: 'POST' });
      if (response.ok) {
        botStatus = 'Stopped';
        alert('Seek Bot deactivated.');
      } else {
        alert('Failed to deactivate Seek Bot. It might not be running or there was an error.');
      }
    } catch (error) {
      console.error('Error stopping bot:', error);
      alert('Error communicating with Seek Bot server. Make sure the server is running.');
    }
  };

  const search = async () => {
    if (botStatus !== 'Running') {
      alert('Please activate the bot first.');
      return;
    }
    try {
      const response = await fetch('http://localhost:3000/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ keywords, location })
      });
      const data = await response.json();
      alert(`Bot response: ${data.message}`);
    } catch (error) {
      console.error('Error running bot:', error);
      alert('Error running bot. Make sure the bot server is running and activated.');
    }
  };
</script>

<main style="padding:2rem">
  <h1>Seek Bot UI</h1>
  <p>Bot Status: {botStatus}</p>
  <button on:click={startBot}>Activate Bot</button>
  <button on:click={stopBot}>Deactivate Bot</button>
  <br><br>
  <input placeholder="Keywords" bind:value={keywords} />
  <input placeholder="Location" bind:value={location} />
  <button on:click={search}>Search</button>
</main>