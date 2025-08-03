const service = {
  async fetchAllMatches() {
    const response = await fetch('/api/matches', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData?.message || 'Failed to fetch matches');
    }

    return response.json();
  }
};

export default service;
