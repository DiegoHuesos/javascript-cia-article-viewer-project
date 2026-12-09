# Platzi Intelligence Agency

A small static website from a Platzi course. The homepage introduces the project, and the article viewer displays 23 bundled records in expandable Bootstrap cards.

## Preview

### Homepage

![Platzi Intelligence Agency homepage with a link to the article collection](docs/screenshots/homepage.png)

### Article viewer

![Expanded article with its summary and source link, alongside the local HTTP server](docs/screenshots/expanded-article.png)

## Run locally

From the repository root in PowerShell, start a local HTTP server with Python.

~~~powershell
python -m http.server 8000 --bind 127.0.0.1
~~~

Open [the homepage](http://127.0.0.1:8000/) or [the article viewer](http://127.0.0.1:8000/cia/). Use the local server so the browser can fetch the JSON. The article data is bundled with the project. Bootstrap and its browser dependencies load from public CDNs.

## Project structure

- [`index.html`](index.html) is the homepage.
- [`cia/index.html`](cia/index.html) provides the article viewer.
- [`cia/fetchData.js`](cia/fetchData.js) fetches the data and builds the cards.
- [`cia/cia.json`](cia/cia.json) contains the article snapshot.
- [`src/`](src/) holds the stylesheet and images.

[MIT license](LICENSE)
