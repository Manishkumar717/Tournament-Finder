const isOwner = true;
let form1 = document.querySelector(".post form");
let newsBtn = document.querySelector("#newsbtn");
let newsPoster = document.querySelector("#newsposter");
let contact = document.querySelector("#contact");
let cn = document.querySelector("#cn");

let stat = document.querySelector("#status");
let register = document.querySelectorAll(".cards .register");
let crosscard = document.querySelector("#card i");
let post = document.querySelector(".post");
let cross = document.querySelector(".post i");
let form = document.querySelector(".post #teamForm");

let selectedTournament = "";
let selectedGame = "";

form.addEventListener("submit", async function (e) {
  if (!selectedTournament || !selectedGame) {
    alert("Tournament ya Game missing ❌");
    return;
  }

  const playerElements = document.querySelectorAll(".player");

  let players = [];

  playerElements.forEach((p) => {
    players.push({
      name: p.querySelector(".pname").value,
      age: p.querySelector(".page").value,
      photo: p.querySelector(".pphoto").value,
    });
  });

  e.preventDefault();
  if (!form) {
    console.warn("Form is null right now, check script load timing");
  } else {
    console.log("Form found, safe to add event listener");
  }

  const teamName = document.getElementById("teamName").value;
  const captainName = document.getElementById("captainName").value;

  const email = document.getElementById("email").value;
  const mobile = document.getElementById("mobile").value;

  const response = await fetch("http://localhost:3000/api/register", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      teamName,
      captainName,

      email,
      mobile,
      tournament: selectedTournament,
      game: selectedGame,
      players,
    }),
  });

  let key = selectedTournament + "_" + selectedGame;

  let count = localStorage.getItem(key) || 0;
  count = parseInt(count) + 1;

  localStorage.setItem(key, count);

  const data = await response.json();

  alert(data.message);
  checkCards();
});

newsBtn.addEventListener("click", () => {
  if (newsPoster.style.display === "none" || newsPoster.style.display === "") {
    newsPoster.style.display = "block";
  } else {
    newsPoster.style.display = "none";
  }
});

cn.addEventListener("click", function (e) {
  e.preventDefault();
  contact.scrollIntoView({
    behavior: "smooth",
  });
});
function registerTeam() {
  post.style.display = "block";
}

cross.addEventListener("click", function () {
  post.style.display = "none";
});

let cancelBtn = document.querySelector(".cancel-btn-top");
cancelBtn.addEventListener("click", function () {
  post.style.display = "none";
});
form1.addEventListener("submit", function (e) {
  e.preventDefault();
});

let con = gsap.to("#card form", {
  y: 1400,
  duration: 1,
});
con.pause();

let loader = document.getElementById("loader");
let website = document.getElementById("website");

window.addEventListener("load", function () {
  setTimeout(() => {
    loader.classList.add("hide");

    setTimeout(() => {
      loader.style.display = "none";
      website.style.display = "block";
    }, 600);
  }, 2000); // 3 seconds
});
const dropdown = document.getElementById("find");
const cards = document.querySelectorAll(".card");

dropdown.addEventListener("change", function () {
  const value = this.value;
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    if (value === "All sports") {
      card.style.display = "block";
    } else if (card.classList.contains(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

let completedBtn = document.getElementById("completed");

completedBtn.addEventListener("click", function () {
  window.location.href = "page.html";
});
function goBack() {
  window.history.back();
}
let completed1Btn = document.getElementById("completed1");

completed1Btn.addEventListener("click", function () {
  window.location.href = "images.html";
});

document.getElementById("logoutBtn").addEventListener("click", function () {
  window.location.href = "login.html";
});

function openPage() {
  window.location.href = "abouts/cricket.about.html";
}
function football() {
  window.location.href = "abouts/football.about.html";
}
function badminton() {
  window.location.href = "abouts/badminton.about.html";
}
function kabbadi() {
  window.location.href = "abouts/kabbadi.about.html";
}

function openForm() {
  document.getElementById("formPopup").classList.add("active");
}

function closeForm() {
  document.getElementById("formPopup").classList.remove("active");
}

function submitForm() {
  const game = document.getElementById("game").value;
  const title = document.getElementById("title").value;
  const venue = document.getElementById("venue").value;
  const date = document.getElementById("date").value;
  const fees = document.getElementById("fees").value;
  const image = document.getElementById("image").value;

  if (!title || !game) {
    alert("Tournament title aur game required hai ❌");
    return;
  }

  const cardData = {
    game,
    tournament: title,
    venue,
    date,
    fees,
    image,
  };

  let cards = JSON.parse(localStorage.getItem("cards")) || [];
  cards.push(cardData);
  localStorage.setItem("cards", JSON.stringify(cards));

  closeForm();
  location.reload();
}

function addCardToUI(data, index) {
  console.log("Card Data:", data);

  const container = document.getElementById("cardContainer");

  const card = document.createElement("div"); // ✅ pehle create karo

  card.className = `card ${data.game.toLowerCase()}`;
  card.setAttribute("data-index", index);

  const deleteBtn = isOwner
    ? `<button onclick="deleteCard(${index})">Delete</button>`
    : "";

  card.innerHTML = `
    <div>
      <div class="cards">

        <div class="image-box">
          <img src="${data.image}" alt="">
          <div class="overlay">
            <span>See Details</span>
          </div>
        </div>

        <h1>${data.game}</h1>
        <h3>${data.tournament || "Unknown Tournament"}</h3>

        <h4><span>Venue:</span> ${data.venue}</h4>

        <h4 class="deadline" data-date="${data.date}">
          <span>Date & Time:</span> ${data.date}
        </h4>

        <h4><span>Entry fees :</span> ${data.fees}</h4>

        <button 
          class="register" 
          data-tournament="${data.title || "Unknown Tournament"}"
          data-game="${data.game}"
          data-key="${data.title}_${data.game}">
          Register
        </button>

        ${deleteBtn}

      </div>
    </div>
  `;

  container.appendChild(card);
}

window.onload = function () {
  let cards = JSON.parse(localStorage.getItem("cards")) || [];

  cards.forEach((card, index) => {
    addCardToUI(card, index);
  });
  checkCards();
  showFixtures();
};

function deleteCard(index) {
  let cards = JSON.parse(localStorage.getItem("cards")) || [];

  cards.splice(index, 1); // remove
  localStorage.setItem("cards", JSON.stringify(cards));

  location.reload(); // UI refresh
}

async function checkCards() {
  const cards = document.querySelectorAll(".card");

  for (let card of cards) {
    const btn = card.querySelector(".register");
    const deadlineEl = card.querySelector(".deadline");

    if (!btn || !deadlineEl) continue;

    const tournament = btn.dataset.tournament;
    const game = btn.dataset.game;

    // 🔥 yaha filter pass karo
    const res = await fetch(
      `http://localhost:3000/api/teams?tournament=${tournament}&game=${game}`,
    );

    const teams = await res.json();

    let count = teams.length; // ✅ correct count (per card)

    const deadline = new Date(deadlineEl.dataset.date);
    const today = new Date();

    const oldMsg = card.querySelector(".closed-msg");

    if (today > deadline || count >= 10) {
      btn.style.display = "none";

      if (!oldMsg) {
        const msg = document.createElement("p");
        msg.innerText = "Registration Closed";
        msg.classList.add("closed-msg");
        card.appendChild(msg);
      }
    } else {
      btn.style.display = "block";

      if (oldMsg) oldMsg.remove();
    }
  }
}
function createMatch() {
  const team1 = document.getElementById("team1").value;
  const team2 = document.getElementById("team2").value;
  const time = document.getElementById("matchTime").value;

  if (!team1 || !team2 || !time) {
    alert("Please fill all fields");
    return;
  }

  const match = { team1, team2, time };

  let fixtures = JSON.parse(localStorage.getItem("fixtures")) || [];

  fixtures.push(match);

  localStorage.setItem("fixtures", JSON.stringify(fixtures));
  document.getElementById("team1").value = "";
  document.getElementById("team2").value = "";
  document.getElementById("matchTime").value = "";

  showFixtures();
}

function showFixtures() {
  const container = document.getElementById("fixtures");
  if (!container) return;
  container.innerHTML = "";

  let fixtures = JSON.parse(localStorage.getItem("fixtures")) || [];

  fixtures.forEach((match) => {
    const div = document.createElement("div");

    div.innerHTML = `
      <h3>${match.team1} vs ${match.team2}</h3>
      <p>Time: ${match.time}</p>
    `;

    container.appendChild(div);
  });
}

document
  .getElementById("viewFixtureBtn")
  .addEventListener("click", function () {
    window.location.href = "fixture.html";
  });

document.addEventListener("keydown", function (e) {
  if (e.ctrlKey && e.shiftKey && e.key === "A") {
    document.querySelector(".fixture-form").style.display = "block";
  }
});

document.getElementById("viewTeamsBtn").addEventListener("click", function () {
  window.location.href = "teams.html";
});

document.addEventListener("click", function (e) {
  const btn = e.target.closest(".register"); // 🔥 YAHI closest use ho raha hai

  if (btn) {
    e.stopPropagation();

    selectedTournament = btn.dataset.tournament;
    selectedGame = btn.dataset.game;

    console.log("Tournament:", selectedTournament);
    console.log("Game:", selectedGame);

    registerTeam(); // form open
  }
});

function addPlayer() {
  const container = document.getElementById("playersContainer");

  const div = document.createElement("div");
  div.classList.add("player");

  div.innerHTML = `
    <input type="text" placeholder="Player Name" class="pname">
    <input type="number" placeholder="Age" class="page">
    <input type="text" placeholder="Photo URL" class="pphoto">
  `;

  container.appendChild(div);
}
