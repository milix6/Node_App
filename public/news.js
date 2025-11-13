const eventSource = new EventSource('/api/news');

function getLiveContainer() {
  return document.getElementById('live-container');
}

eventSource.onmessage = (event) => {
  const liveContainer = getLiveContainer();
  if (!liveContainer) {
    return;
  }

  try {
    const parsed = JSON.parse(event.data);
    const story = parsed.data || parsed.story || parsed;
    liveContainer.textContent = story;
  } catch (err) {
    // if data is plain text
    liveContainer.textContent = event.data;
  }
};

eventSource.onopen = () => {
};

eventSource.onerror = (e) => {
};
