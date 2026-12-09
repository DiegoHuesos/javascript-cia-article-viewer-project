const accordion = document.getElementById("accordion");

async function loadArticles() {
  try {
    const response = await fetch("./cia.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const articles = await response.json();
    const cards = articles.map(createCard);
    accordion.replaceChildren(...cards);
  } catch (error) {
    const message = document.createElement("p");
    message.setAttribute("role", "alert");
    message.textContent = "No se pudieron cargar los artículos. Intenta recargar la página.";
    accordion.replaceChildren(message);
  }
}

function createCard(article, index) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="card-header bg-dark" id="heading${index}">
      <h2 class="mb-0">
        <button class="btn btn-outline-light" type="button" data-toggle="collapse"
          data-target="#collapse${index}" aria-expanded="false" aria-controls="collapse${index}"></button>
      </h2>
    </div>
    <div id="collapse${index}" class="collapse" aria-labelledby="heading${index}" data-parent="#accordion">
      <div class="card-body">
        <p></p>
        <a target="_blank" rel="noopener noreferrer" hidden>Ver más</a>
      </div>
    </div>`;

  card.querySelector("button").textContent = article.title;
  card.querySelector("p").textContent = article.body;

  const link = card.querySelector("a");
  try {
    const url = new URL(article.url);
    if (url.protocol === "https:" || url.protocol === "http:") {
      link.href = url.href;
      link.hidden = false;
    }
  } catch {
    // The article can still be read when its source URL is invalid.
  }

  return card;
}

loadArticles();
