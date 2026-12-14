# List of API-queries

## MediaWiki

main url to wikipedias cosmere results

<https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=Cosmere&format=json&origin=*">

<https://en.wikipedia.org/w/api.php?action=query&prop=extracts&pageids=77559104&format=json>

<https://en.wikipedia.org/w/api.php?action=query&prop=images&titles=The%20Stormlight%20Archive&format=json>

## Coppermind

### CHARACTER

Kaladins character page, stripped-down and with formatversion that is more compatible with json and ultimately easier to work with in JavaScript
<https://coppermind.net/w/api.php?action=parse&page=Kaladin&prop=text&format=json&formatversion=2&disableeditsection=1&disabletoc=1>

Raodens page
https://coppermind.net/w/api.php?action=parse&page=Raoden&format=json&formatversion=2

### PLANETS

https://coppermind.net/w/api.php?action=query&list=search&srsearch=planets&srlimit=20&srsort=relevance&format=json

### PERPENDICULARITIES

https://coppermind.net/w/api.php?action=query&list=search&srprop=snippet&srsearch=Perpendicularities&srlimit=20&srsort=relevance&format=json

https://coppermind.net/w/api.php?action=query&prop=revisions&rvslots=main&pageids=18&rvprop=content&format=json&formatversion=2

action=paraminfo&modules=query+revisions&format=json

# get list of titles embedded in template/infobox

## Character

https://coppermind.net/w/api.php?action=query&list=embeddedin&eititle=Template:Character&eilimit=50&format=jsonformatversion=2

## Item

https://coppermind.net/w/api.php?action=query&list=embeddedin&eititle=Template:Item&eilimit=50&format=json&formatversion=2

### ex på item: gemheart, med iställning på wikitext

https://coppermind.net/w/api.php?action=parse&page=gemheart&prop=wikitext&contentmodel=wikitext&format=json&formatversion=2

## Fabrial

https://coppermind.net/w/api.php?action=query&list=embeddedin&eititle=Template:fabrial&eilimit=50&format=json&formatversion=2

https://coppermind.net/w/api.php?action=query&list=embeddedin&eititle=Template:Character&eilimit=50&format=json

## Book

https://coppermind.net/w/api.php?action=parse&page=Mistborn%20era%201&prop=text&format=json&redirects=1&formatversion=2&disableeditsection=1&disabletoc=1

# List of parameters

## redirect to the right page

- &redirects=1

## formatversion som fungerar bättre med json

- &formatversion=2

## a saved version of the page, can use to get the original revision of a page

-&prop=revision

## Cosmere Tracker

### get API

<https://cosmeretracker.com/api>

### Characters

#### Characters API endpoint

<https://cosmeretracker.com/api/characters>

### Books

#### Books API endpoint

<https://cosmeretracker.com/api/books>

### Worlds

#### Worlds API endpoint

<https://cosmeretracker.com/api/worlds>

## NASA API

### Base api

https://images-api.nasa.gov

### Search for image

> const nasaImageApi = `https://images-api.nasa.gov/search?q=//${encodeURIComponent(search)}&media_type=image&page_size=10`;

### Test function-call to Nasa-api by sewrch-word

> getNasaImageBySearchWord("star cluster");
> getNasaImageBySearchWord("sun flare");
> getNasaImageBySearchWord("saturn");
> getNasaImageBySearchWord("nebula");
> getNasaImageBySearchWord("starburst galaxy");

### Interesting keywords

> getNasaImageBySearchWord("sun sdo");
> getNasaImageBySearchWord("planetary nebula");
> getNasaImageBySearchWord("supernova remnant");
> getNasaImage("pillars of creation");

### abilities/powers

> getNasaImageBySearchWord("dark matter");

### a few interesting worlds

> getNasaImageBySearchWord("sun surface");

### a few interesting worlds

> getNasaImageBySearchWord("exoplanet surface");

### background-image body-element

> https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e002049/GSFC_20171208_Archive_e002049~large.jpg
> https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001549/GSFC_20171208_Archive_e001549~orig.jpg
