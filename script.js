alert("Welcome to Cinephile!");

function pickFilm() {
  var mood = prompt("Are you happy or sad today?");
  if (mood == "happy") {
    alert("Watch Paddington 2!");
  } else if (mood == "sad") {
    alert("Watch Spirited Away!");
  } else {
    alert("Watch Parasite!");
  }
}
