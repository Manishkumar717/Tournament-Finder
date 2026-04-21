function showFixtures() {
  const container = document.getElementById("fixtureList");
  const noFixtures = document.getElementById("noFixtures");

  let fixtures = JSON.parse(localStorage.getItem("fixtures")) || [];

  if (fixtures.length === 0) {
    noFixtures.style.display = "block";
    return;
  }

  noFixtures.style.display = "none";

  fixtures.forEach((match, index) => {
    const fixtureCard = document.createElement("div");
    fixtureCard.className = "fixture-card";
    fixtureCard.style.animationDelay = `${index * 0.1}s`;

    fixtureCard.innerHTML = `
      <div class="fixture-header">
        <div class="match-number">Match ${index + 1}</div>
        <div class="match-type">Tournament Match</div>
      </div>

      <div class="teams-container">
        <div class="team home-team">
          <div class="team-badge">
            <i class="ri-team-line"></i>
          </div>
          <div class="team-name">${match.team1}</div>
        </div>

        <div class="vs-container">
          <div class="vs-badge">VS</div>
          <div class="match-time">
            <i class="ri-time-line"></i>
            ${match.time}
          </div>
        </div>

        <div class="team away-team">
          <div class="team-badge">
            <i class="ri-team-line"></i>
          </div>
          <div class="team-name">${match.team2}</div>
        </div>
      </div>

      <div class="fixture-footer">
        <div class="venue-info">
          <i class="ri-map-pin-line"></i>
          <span>Stadium Ground</span>
        </div>
        <div class="match-status upcoming">Upcoming</div>
      </div>
    `;

    container.appendChild(fixtureCard);
  });
}

function goBack() {
  window.history.back();
}

showFixtures();