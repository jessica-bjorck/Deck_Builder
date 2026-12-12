# NOTES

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

### categories

####Kortkategori: Sökord i NASA API
Worlds: exoplanet, terrestrial planet
Abilities: nebula, cosmic energy, solar flare
Items: crystal, meteorite, mineral
Characters: constellation, star cluster
Card backgrounds: deep space, galaxy, starfield
