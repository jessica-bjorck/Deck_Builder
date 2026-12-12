async function getBooks() {
  const response = await fetch("./data/characters.json");
  const books = await response.json();
  console.log(books);
  return books;
}

async function getBooksVariable() {
  const books = await getBooks();

  createBookRadioButtons(books);
}

getBooksVariable();

function createBookRadioButtons(books) {
  const booksTemplate = document.querySelector(".radioTemplate");
  const booksContainer = document.querySelector(".deckBuilderForm");

  books.forEach((book) => {
    const cloneRadioTemplate = booksTemplate.content.cloneNode(true);
    cloneRadioTemplate.querySelector("label").textContent = book.title;
    booksContainer.appendChild(cloneRadioTemplate);
  });
}

//
// <script>
//     const newsData = [
//         { title: "New feature released!", content: "Discover all the latest updates on our platform." },
//         { title: "Special event tomorrow", content: "Don't miss the live-streamed event!" }
//     ];

//     const template = document.getElementById('news-template');
//     const container = document.getElementById('news-container');

//     newsData.forEach(news => {
//         const clone = template.content.cloneNode(true);
//         clone.querySelector('.title').textContent = news.title;
//         clone.querySelector('.content').textContent = news.content;
//         container.appendChild(clone);
//     });
// </script>

// function renderRadioButtons(category, fieldset, groupName) {
//   // Din kod
// }
