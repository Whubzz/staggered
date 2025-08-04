// 1. Get the form from the page
const form = document.getElementById('staggeredform');
const resultdiv = document.getElementById("homies")
const resetbtn = document.getElementById("resetbtn")

// 2. Add an event listener: when the form is submitted, run this function
form.addEventListener('submit', function(event) {
  // 3. Stop the form from reloading the page (default browser behavior)
  event.preventDefault();

  // 4. Get values of the checkboxes
  const name = document.getElementById('name').value.trim();
  const smoke_yes = document.getElementById('smoke_yes').checked;
  const tequila_yes = document.getElementById('tequila_yes').checked;
  const shroomies_yes = document.getElementById('shroomies_yes').checked;

  // 5. Count how many "yes" boxes were NOT checked (they're staggered!)
  let staggeredPoints = 0;
  if (smoke_yes) staggeredPoints++;
  if (tequila_yes) staggeredPoints++;
  if (shroomies_yes) staggeredPoints++;

  let status = ""
  // 6. Show an alert based on how many things they didn't do
  if (staggeredPoints === 0) {
    status = "They're chillin 😎 No signs of stagger.";
  } else if (staggeredPoints === 1) {
    status = "Hmm... they're mildly staggered. 🫣";
  } else if (staggeredPoints === 2) {
    status = "This nibba is definitely staggered 😵‍💫";
  } else {
    status = "Damn stabbered ahh nibba";
  }

  // Append the result to the scoreboard
  resultdiv.innerHTML += `<p><strong>${name}</strong> ${status}</p>`;

  // Optional: reset the form after submission
  form.reset();

});

//Creating a result clearing button

resetbtn.addEventListener("click", function()
{
    resultdiv.innerHTML = ""
});
