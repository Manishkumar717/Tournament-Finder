const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

if (!id) {
  document.getElementById("teamDetails").innerHTML = `
    <div style="text-align: center; padding: 2rem;">
      <h2>No team selected</h2>
      <p>Please go back and select a team.</p>
      <button class="back-btn" onclick="window.history.back()">⬅ Back</button>
    </div>
  `;
} else {
  fetch(`http://localhost:3000/api/teams/${id}`)
    .then(res => {
      if (!res.ok) throw new Error('Team not found');
      return res.json();
    })
    .then(team => {
      const container = document.getElementById("teamDetails");

      let html = `
        <div class="team-header">
          <h1>${team.teamName || 'Unnamed Team'}</h1>
          <p><b>Game:</b> ${team.game || 'Not specified'}</p>
          <p><b>Tournament:</b> ${team.tournament || 'Not specified'}</p>
        </div>

        <div class="players-grid">
      `;

      if (team.players && team.players.length > 0) {
        team.players.forEach(p => {
          html += `
            <div class="player-card">
              <img src="${p.photo || 'https://via.placeholder.com/150'}" alt="${p.name || 'Player'}">
              <h3>${p.name || 'Unknown Player'}</h3>
              <p>Age: ${p.age || 'N/A'}</p>
            </div>
          `;
        });
      } else {
        html += `<div class="no-players">No players found for this team.</div>`;
      }

      html += `</div>`;

      container.innerHTML = html;
    })
    .catch(error => {
      document.getElementById("teamDetails").innerHTML = `
        <div style="text-align: center; padding: 2rem;">
          <h2>Error loading team details</h2>
          <p>${error.message}</p>
          <button class="back-btn" onclick="window.history.back()">⬅ Back</button>
        </div>
      `;
    });
}