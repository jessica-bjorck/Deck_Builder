# Ideas

## TODO

### Start Up

- Markup- check syntax

- Start with research-phase to know how and what data there is to use, before I make more intricate decisions concerning structure, functions, categories to use.

- research possibility to fetch data from templates/infoboxes (containing facts and details about relevant things like character, book, magic system, fabrials) and if its content (which is not stored in an object or other form that lets me fetch key-values directly) is possible to

- RESEARCH STRUCTURE AND SIMILARITIES BETWEEN DIF CHARS IN TEMPLATE:CAHARACTER (when wikitext rendered/changed to html format)

- Add catch() (handle errors)

### Coppermind api

- test if I can filter wich characters to choose from based on chosen book fetching data från text inside infobox "Book"
- Make test if I can pinpoint certain info using JavaScript:
  - <tr class="kv">: a reacurring class in my research
  - relevant info often wrapped in a anchor-element:
    - <th><a>Category</a> (for example: Homeworld)
    - <td><a>Info</a> (for example: Roshar)

### Cosmere tracker api

- Try how to make connections between the three different endpoints:
  - Characters
  - Books
  - Worlds
- Test: if I can, by letting the user pick a world or a book, connect and filter which characters you can choose (Books has a subcategory Characters, so if you choose World – maybe link them through Books-api??)
- test map()/filter() to connect/filter the characters based on book
- make my own data (to have as foundation if there is no time to implement coppermind-api)
- create deck by choosing character based on book or world, then get a custom deck/or randomized deck (basics -> then I can add more choices and more dynamic/interesting features if there is time within this project)
- create my own illustrations for the cards (placeholder-pictures) as plan b, or combine with images from coppermind
- test map() and filter()
- use async function with EventListener

### NASA api

- explore different search-queries and image-categories (to deduct which categories/search words to use)
- create function to randomize card-images in different card-categories
- find backgroundpicture for web page (body)

## MAYBETODO/WISHLIST

- combine coppermind-api with cosmeretracker-api
- dynamic change of api-endpoint
- create different decks you can choose from to create your starter deck with more choices available
- save users choice in local memory? (so it doesn't disappear when reloading page)
- link js-files with export/import instead of in index.html
- make functions dynamic and widely reusable
- fetch book covers:
  > https://openlibrary.org/search.json?author=Brandon+Sanderson
  > https://covers.openlibrary.org/b/id/{cover_i}-L.jpg
- Add error-handling in fetch nasa images - function(s)
- add alt-text to images - dynamically
- animations, especially how the cards are displayed
- more categories
- add cards to radio-buttons (choose cards directly)
- color-style form-field categories in different color? Give each category its own color-code
