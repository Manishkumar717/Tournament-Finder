async function loadTeams() {
  const response = await fetch("http://localhost:3000/api/teams");
  
  
  const teams = await response.json();

  const container = document.getElementById("teamList");
  const summaryContainer = document.getElementById("gameSummary");
  const countText = document.getElementById("count");

  container.innerHTML = "";
  summaryContainer.innerHTML = "";

  const total = Array.isArray(teams) ? teams.length : 0;
  const max = 10;
  const remaining = Math.max(0, max - total);
  countText.innerText = `Total teams: ${total} / ${max} • Seats left: ${remaining}`;

  if (!Array.isArray(teams) || teams.length === 0) {
    container.innerHTML = '<div class="no-teams">No teams have registered yet. Check back soon or add your team to the tournament.</div>';
    return;
  }

  // Group teams by game and render summary cards
  const gameCount = {};
  teams.forEach(team => {
    const game = team.game || "Unknown";
    gameCount[game] = (gameCount[game] || 0) + 1;
  });

  summaryContainer.innerHTML = Object.entries(gameCount)
    .sort((a, b) => b[1] - a[1])
    .map(([game, count]) => {
      const seatsLeft = Math.max(0, max - count);
      return `
        <article class="game-summary-card">
          <h3>${game}</h3>
          <div class="game-summary-meta">${count} registered • ${seatsLeft} seats left</div>
        </article>
      `;
    })
    .join("");

  teams.forEach((team, index) => {
    const card = document.createElement("article");
    card.className = "team-card";
    card.addEventListener("click", () => {
  window.location.href = `teamDetails.html?id=${team._id}`;
});

    const details = [];
    if (team.sport) details.push(team.sport);
    if (team.category) details.push(team.category);
    if (team.captain) details.push(`Captain: ${team.captain}`);
    if (team.players) {
      const players = Array.isArray(team.players) ? `${team.players.length} players` : team.players;
      details.push(players);
    }

    const metaText = details.length ? details.join(" • ") : `Team #${index + 1}`;
    const description = team.description || team.notes || "This team is ready to compete in the upcoming match schedule.";

    card.innerHTML = `
      <h2>${team.teamName || `Team ${index + 1}`}</h2>
      <div class="meta">${metaText}</div>
        <p><b>Game:</b> ${team.game}</p>
       <p><b>Tournament:</b> ${team.tournament || "N/A"}</p>
      <p>${description}</p>
    `;

    container.appendChild(card);
  });
}

function goBack() {
  window.history.back();
}

loadTeams();

