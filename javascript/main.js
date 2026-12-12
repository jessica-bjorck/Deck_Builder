async function getBooks() {
  const response = await fetch("./data/characters.json");
  const books = await response.json();
  console.log(books);
  return books;
}

// async function getBooksVariable() {
//   const books = await getBooks();

//   createBookRadioButtons(books);
// }

// getBooksVariable();

// function createBookRadioButtons(books) {
//   const booksTemplate = document.querySelector(".radioTemplate");
//   const booksContainer = document.querySelector(".deckBuilderForm");

//   books.forEach((book) => {
//     const cloneRadioTemplate = booksTemplate.content.cloneNode(true);
//     cloneRadioTemplate.querySelector("label").textContent = book.title;
//     booksContainer.appendChild(cloneRadioTemplate);
//   });
// }

// create dynamic function to create a fieldset group of radio-buttons

async function getCategoryArray() {
  const books = await getBooks();

  createRadioTemplate(books, document.querySelector(".radioFieldset"));
}

getCategoryArray();

function createRadioTemplate(categoryArray, fieldsetContainer) {
  const className = "booksClass";
  const attribute = "attributeName";

  const radioTemplate = document.querySelector(".radioTemplate");

  categoryArray.forEach((category) => {
    // clone radio-button template
    const cloneRadioTemplate = radioTemplate.content.cloneNode(true);
    cloneRadioTemplate.querySelector("label").textContent = category.title;
    // insert attribute-values
    cloneRadioTemplate.querySelector("input").name = attribute;
    cloneRadioTemplate.querySelector("label").for = attribute;
    cloneRadioTemplate.querySelector("input").class = className;
    // append button to the fieldsetContainer (that will be passed in as an argument)
    fieldsetContainer.appendChild(cloneRadioTemplate);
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
