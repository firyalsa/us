function enterSite() {
  document.querySelector('.opening').style.display = 'none';
  document.getElementById('mainContent').classList.remove('hidden');
}

const randomItems = [
  { type: "text", content: "Jangan suka mendem semuanya sendiri yaa" },
  { type: "text", content: "Jangan terlalu banyak overthinking jugaa" },
  { type: "text", content: "You are the best!!!" },
  { type: "text", content: "Kiha ganteng hehe" },
  { type: "text", content: "Kiha hebat!🤍" },
];

function randomContent() {
  const box = document.getElementById("randomBox");
  box.innerHTML = "";

  const item = randomItems[Math.floor(Math.random() * randomItems.length)];
  box.innerText = item.content;
}

window.onload = function () {
  if (window.location.hash === "#main") {
    document.querySelector('.opening').style.display = 'none';
    document.getElementById('mainContent').classList.remove('hidden');
  }
};
