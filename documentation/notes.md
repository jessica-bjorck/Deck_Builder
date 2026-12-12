# Ideas

## TODO

### CREATE NEW MD-FILE WITH IDEAS AND TODO

### Start Up

- Add catch() (handle errors)

- Markup- check syntax

- Start with research-phase to know how and what data there is to use, before I make more intricate decisions concerning structure, functions, categories to use.

- research possibility to fetch data from templates/infoboxes (containing facts and details about relevant things like character, book, magic system, fabrials) and if its content (which is not stored in an object or other form that lets me fetch key-values directly) is possible to

- RESEARCH STRUCTURE AND SIMILARITIES BETWEEN DIF CHARS IN TEMPLATE:CAHARACTER (when wikitext rendered/changed to html format)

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

## MAYBETODO/WISHLIST

- combine coppermind-api with cosmeretracker-api
- dynamic change of api-endpoint
- create different decks you can choose from to create your starter deck with more choices available
- save users choice in local memory? (so it doesn't disappear when reloading page)
- link js-files with export/import instead of in index.html
- make functions dynamic and widely reusable

## NOTES ON DIFFERENT CONCEPTS

### Evenlisteners and eventhandlers

- Eventlistener: listen for certain event
- Eventhandler: performs event

- No () after function in eventlistener (should only trigger when user interacts)
- You can only put one handler per created element in JS

### apply styles with js

- CSS: handles the design/visuals
- JS: handle logic in relation to change of design

- prepare classes in CSS – toggle in JS
- classlist: light switch
  - element.classList.add("active") – Switch on
  - element.classList.remove("active") – Switch off
  - element.classList.toggle("active") – Toggle

- Inline styling: .style
  - Dynamic calculation:
    - coordinates when moving the cursor
    - size depending on data from API
- CSS-properties: hyphens in property-names --> camelcase in JS

### addElements()

1. GET container (parent) – where you want to put the new element (child)

```JavaScript
const container = document.querySelector(".element");
```

2. CREATE new element and declare its content

```JavaScript
const newElement = document.createElement("p");
newElement.textContent = "Doctor Who is the best!";
```

3. PLACE new element in parent-container

```JavaScript
container.appendChild(nyttElement);
```

#### Create in layers/nested elements

- Get:

  > ```JavaScript
  > const flow = document.querySelector("#newsFlow");
  > ```

- Create card:

```JavaScript
const card = document.createElement("div");
```

- Create header

```JavaScript
const header = document.createElement("h2");
header.textContent = "The latest news!";
```

- Put header in card

```JavaScript
card.appendChild(heading);
```

- Put card in newsFlow

```JavaScript
flow.appendChild(card);
```

### methods to place new element in container

- appenChild() – place last

- prepend() – place first

```JavaScript
container.prepend(newElement);
```

- append() – place last + multiple elements + text

```JavaScript
container.append(heading, text);
```

- insertAdjacentElement() – place right before/after element or first/last inside element

- parent.appendChild(child);

### Style, Listen, Create

1. Get: querySelector
2. Create: createElement
3. Style: textContent, classList.add
4. Listen: addEventListener
5. DOM: appendChild

### connect and filter two api-endpoints

- .map()
- .filter()
- (...object) – spread operator
- .filter(boolean)
- ?./fallback (prohibit the site to crash when inconsistencies in api-data)
- separate logic from fetch: function (that is not async) to filter results from fetch
- with nested arrays: map() and replace id:s in nested array with the objects they references

### Return

- Remember to ask myself what value I return, and how it corresponds to the structural level of the function

### Snippets (for easier overview while testing)

JAVASCRIPT

#### console.groupCollapsed(); – to encapsulate console.logs in drop-down sections with Label

```JavaScript
console.groupCollapsed("worlds");
console.log("Nathalis");
console.log("Roshar");
console.groupEnd();

console.groupCollapsed("characters");
console.log("Kaladin");
console.log("Lift");
console.groupEnd();
```

#### console.table(); – console.log "before" and "after" to compare results while debugging

```JavaScript
console.log("Before: ");
console.table("Hello");

console.log("After: ");
console.table("Farewell");
```
