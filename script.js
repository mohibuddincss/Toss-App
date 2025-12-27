// First we need to assume that toss value like:
// Masjid = 0  Chand = 1

const result = document.querySelector("#result");
const img = document.querySelector("#img");

function toss(selected) {
 console.log("User Selected: ", selected);

 const randomNumber = Math.floor(Math.random() * 2);
 console.log(randomNumber);

 if ((randomNumber === 0 && selected === 'masjid') || (randomNumber === 1 && selected === 'chand')) {
  console.log(" You Win The Toss Hurrah!");
  result.innerHTML = "You Win The Toss Hurrah!";

 }
 else {
  console.log("Ohhh! You  Loss");
  result.innerHTML = "Ohhh! You  Loss";

 }

 if (randomNumber === 0) {
  img.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQQCGS9zDLevohf21tcR8qCRyZuhkYAuFa9NPD38g5ZP8hgPzWLx7hKVw&s";
 }
 else {
  img.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7CgxFYRqtT1wFALciTL7iQD_LwMo5fF97gA&s";
 }
}