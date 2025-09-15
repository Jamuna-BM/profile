<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Article Fetcher</title>
</head>
<body>

  <h1>📖 Random Article Info</h1>

  <div id="articleContainer">
    <p><strong>Author:</strong> <span id="author">—</span></p>
    <p><strong>Title:</strong> <span id="title">—</span></p>
    <p><strong>URL:</strong> <a id="url" href="#" target="_blank">—</a></p>
    <p><strong>Published Date:</strong> <span id="published">—</span></p>
  </div>

  <button id="getArticleBtn">Get Article</button>
  <button id="nextArticleBtn">Next Article</button>

  <script>
    // Fetch article data
    async function getArticle() {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts/" + Math.floor(Math.random() * 100 + 1));
      const data = await response.json();
      return data;
    }

    // Display article info
    async function displayArticle() {
      const article = await getArticle();

      // Fake author mapping
      const authors = ["Alice", "Bob", "Charlie", "David", "Eva"];
      const authorName = authors[article.userId % authors.length];

      document.getElementById("author").innerText = authorName;
      document.getElementById("title").innerText = article.title;
      document.getElementById("url").innerText = "https://jsonplaceholder.typicode.com/posts/" + article.id;
      document.getElementById("url").href = "https://jsonplaceholder.typicode.com/posts/" + article.id;
      document.getElementById("published").innerText = new Date().toLocaleString();
    }

    // Event listeners
    document.getElementById("getArticleBtn").addEventListener("click", displayArticle);
    document.getElementById("nextArticleBtn").addEventListener("click", displayArticle);
  </script>

</body>
</html>