
    // Function to fetch joke data
    async function getJoke() {
      const response = await fetch("https://official-joke-api.appspot.com/random_joke");
      const data = await response.json();
      return data;
    }

    // Function to display joke
    async function displayJoke() {
      const joke = await getJoke();
      document.querySelector(".setup").innerText = joke.setup;
      document.querySelector(".punchline").innerText = joke.punchline;
    }

    // Add event listeners
    document.getElementById("getJokeBtn").addEventListener("click", displayJoke);
    document.getElementById("nextJokeBtn").addEventListener("click", displayJoke);
  