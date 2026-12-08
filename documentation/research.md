<!-- todo: check Markup -->

# TODO:

- research possibility to fetch data from templates/infoboxes (containing facts and details about relevant things like character, book, magic system, fabrials) and if its content (which is not stored in an object or other form that lets me fetch key-values directly) is possible to

- RESEARCH STRUCTURE AND SIMILARITIES BETWEEN DIF CHARS IN TEMPLATE:CAHARACTER (when wikitext rendered/changed to html format)

---

# Tests to compare patterns in html

## CHARACTERS

#### Raoden

```html
<tr -class="kv">
  <th>Homeworld</th>
  <td>
    <span -class="cm-tag cm-toponym-tag">
      <a href="wikiSel" title="Sel">Sel</a>
    </span>
  </td>
</tr>
```

```html
<tr -class="kv">
  <th>Aliases</th>
  <td>Spirit, Kaloo</td>
</tr>
```

### Kaladin

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>

<body>
    <div -class="mw-parser-output">
        <table -class="infobox side" id="Character">
            <tbody>
                <tr align="center">
                    <th colspan="2" -class="title">Kaladin</th>
                </tr>
                <tr>
                    <td colspan="2" style="text-align: center;">
                        <a href="/wiki/File:The_Next_Ideal.png" -class="image">
                            <img alt="The Next Ideal.png" src="https://uploads.coppermind.netthumbThe_Next_Ideal.png/200px-The_Next_Ideal.png" decoding="async" width="200" height="272" srcset="https://uploads.coppermind.netthumbThe_Next_Ideal.png/300px-The_Next_Ideal.png 1.5x, https://uploads.coppermind.netthumbThe_Next_Ideal.png/400px-The_Next_Ideal.png 2x" data-file-width="1200" data-file-height="1634">
                        </a>
                        <div -class="attribution"> by
                            <a href="/wiki/Coppermind:Artists Antti_Hakosaari" title="Coppermind:Artists Antti Hakosaari"> Antti Hakosaari
                            </a>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colspan="2" style="padding: 0; margin: 0;">
                        <table width="100%">
                            <tbody>
                                <tr>
                                    <th colspan="2" align="center">Family</th>
                                </tr>
                                <tr -class="kv">Parents</th>
                                    <td>
                                        <a href="/wiki/Lirin" title="Lirin">Lirin</a>
                                        <a href="/wiki/Hesina" title="Hesina">Hesina</a>
                                    </td>
                                </tr>
                                <tr -class="kv">Siblings
                                    </th>
                                    <td>
                                        <a href="/wiki/Tien" title="Tien">Tien</a>
                                        <a href="/wiki/Oroden" title="Oroden">Oroden</a>
                                    </td>
                                </tr>
                                <tr -class="kv">Relatives
                                    </th>
                                    <td>
                                        <a href="/wiki/Aesudan" -class="mw-redirect" title="Aesudan">Aesudan</a>
                                        <sup id="cite_ref-Arcanum-10909_1-0" -class="reference">
                                            <a href="#cite_note-Arcanum-10909-1">&#91;1&#93;</a>
                                        </sup>
                                        <a href="/wiki/Gavinor" -class="mw-redirect" title="Gavinor">Gavinor</a>
                                    </td>
                                </tr>
                            </tbody>
                            <table>
                    </td>
                </tr>
                <tr -class="kv">Born
                    </th>
                    <td>Late
                        <span -class="date rosharan-date">1153</span>
                        <sup id="cite_ref-Arcanum-10572_2-0" -class="reference">
                            <a href="#cite_note-Arcanum-10572-2">&#91;2&#93;</a>
                        </sup>
                    </td>
                </tr>
                <tr -class="kv">Abilities
                    </th>
                    <td>
                        <span -class="cm-tag cm-tag+">
                            <a href="/wiki/Order_of_Windrunners" title="Order of Windrunners">Windrunner</a>
                        </span>
                        <span -class="cm-tag cm-tag+">
                            <a href="/wiki/Shardbearer" -class="mw-redirect mw-disambig" title="Shardbearer">Shardbearer</a>
                        </span>,
                        <span -class="cm-tag cm-tag+">
                            <a href="/wiki/Cognitive_Shadow" title="Cognitive Shadow">Cognitive Shadow</a>
                        </span>
                        <sup id="cite_ref-Wind_and_Truth-144-chapter_3-0" -class="reference">
                            <a href="#cite_note-Wind_and_Truth-144-chapter-3">&#91;3&#93;</a>
                        </sup>
                    </td>
                </tr>
                <tr -class="kv">Bonded With
                    </th>
                    <td>
                        <a href="/wiki/Sylphrena" title="Sylphrena">Sylphrena</a>
                    </td>
                </tr>
                <tr -class="kv">Titles
                    </th>
                    <td>
                        <span -class="cm-tag cm-tag+">
                            <a href="/wiki/Herald" title="Herald">Herald</a> of the
                            <a href="/wiki/Almighty" -class="mw-redirect" title="Almighty">Almighty</a>
                        </span>
                        , Herald of Kings,
                        <sup id="cite_ref-Wind_and_Truth-144-chapter_3-1" -class="reference">
                            <a href="#cite_note-Wind_and_Truth-144-chapter-3">&#91;3&#93;</a>
                        </sup>
                        Herald of the
                        <a href="/wiki/Wind" title="Wind">Wind</a>
                        <sup id="cite_ref-Wind_and_Truth-144-chapter_3-2" -class="reference">
                            <a href="#cite_note-Wind_and_Truth-144-chapter-3">&#91;3&#93;</a>
                        </sup>
                        Herald of Second Chances,
                        <sup id="cite_ref-Wind_and_Truth-144-chapter_3-3" -class="reference">
                            <a href="#cite_note-Wind_and_Truth-144-chapter-3">&#91;3&#93;</a>
                        </sup>
                        Highmarshal, Captain of the
                        <a href="/wiki/Bridgemen" -class="mw-redirect" title="Bridgemen">Bridgemen</a>
                        Son of Tanavast,
                        <sup id="cite_ref-Oathbringer-31-chapter_4-0" -class="reference">
                            <a href="#cite_note-Oathbringer-31-chapter-4">&#91;4&#93;</a>
                        </sup>
                        <sup id="cite_ref-Rhythm_of_War-107-chapter_5-0" -class="reference">
                            <a href="#cite_note-Rhythm_of_War-107-chapter-5">&#91;5&#93;</a>
                        </sup>
                        The Surgeon, The Windrunner, The Captain, The Fallen Soldier, The Reforged Spear, Knight of Wind, Head of the Cobalt Guard <small>(formerly)</small>
                    </td>
                </tr>
                <tr -class="kv">Aliases
                    </th>
                    <td>Kaladin Stormblessed, Bridgeboy, Kal, Lordling</td>
                </tr>
                <tr -class="kv">Profession
                    </th>
                    <td>Soldier, therapist, bridgeman <small>(formerly)</small>, bodyguard <small>(formerly)</small>,
                        <span -class="cm-tag cm-cat-tag">
                            <a href="/wiki/Category:Medical_professionals" title="Category:Medical professionals">apprentice surgeon</a>
                        </span>
                        <small>(formerly)</small>
                    </td>
                </tr>
                <tr -class="kv">Groups
                    </th>
                    <td>
                        <span -class="cm-tag cm-tag+">
                            <a href="/wiki/Herald" title="Herald">Herald</a>
                            of the
                            <a href="/wiki/Almighty" -class="mw-redirect" title="Almighty">Almighty</a>
                        </span>,
                        <span -class="cm-tag">
                            <a href="/wiki/Knights_Radiant" title="Knights Radiant">Knights Radiant</a>
                        </span> <small>(
                            <a href="/wiki/Order_of_Windrunners" title="Order of Windrunners">Windrunners</a>)
                        </small>,
                        <span -class="cm-tag">
                            <a href="/wiki/Bridge_Four" title="Bridge Four">Bridge Four</a>
                        </span>,
                        <span -class="cm-tag cm-tag+">
                            <span -class="cm-tag cm-cat-tag">
                                <a href="/wiki/Category:Kholin_army" title="Category:Kholin army">Kholin army</a>
                            </span>
                        </span>,
                        <span -class="cm-tag cm-tag+">
                            <span -class="cm-tag cm-cat-tag">
                                <a href="/wiki/Category:Amaram%27s_army" title="Category:Amaram&#39;s army">Amaram's army</a>
                            </span>
                        </span>
                        <small>(formerly)</small>,
                        <span -class="cm-tag cm-tag+">
                            <span -class="cm-tag cm-cat-tag">
                                <a href="/wiki/Category:Sadeas_army" title="Category:Sadeas army">Sadeas army</a>
                            </span>
                        </span>
                        <small>(formerly)</small>,
                        <span -class="cm-tag cm-tag+">
                            <span -class="cm-tag cm-cat-tag">
                                <a href="/wiki/Category:Kaladin%27s_squad" title="Category:Kaladin&#39;s squad">Kaladin's squad</a>
                            </span>
                        </span>
                        <small>(formerly)</small>,
                        <a href="/wiki/Takers" title="Takers">Takers</a>
                        <small>(formerly)</small>,
                        <span -class="cm-tag">
                            <a href="/wiki/Cobalt_Guard" title="Cobalt Guard">Cobalt Guard</a>
                        </span>
                        <small>(formerly)</small>,
                        <span -class="cm-tag">
                            <a href="/wiki/Kholinar_Wall_Guard" title="Kholinar Wall Guard">Kholinar Wall Guard</a>
                        </span>
                        <small>(formerly)</small>
                    </td>
                </tr>
                <tr -class="kv">Birthplace
                    </th>
                    <td>
                        <a href="/wiki/Hearthstone" title="Hearthstone">Hearthstone</a>
                    </td>
                </tr>
                <tr -class="kv">Residence
                    </th>
                    <td>
                        <span -class="cm-tag">
                            <a href="/wiki/Hearthstone" title="Hearthstone">Hearthstone</a>
                        </span>
                        <small>(formerly)</small>,
                        <span -class="cm-tag">
                            <a href="/wiki/Shattered_Plains#Warcamps" title="Shattered Plains">The Alethi warcamps</a>
                        </span>
                        <small>(formerly)</small>,
                        <span -class="cm-tag">
                            <a href="/wiki/Urithiru" title="Urithiru">Urithiru</a>
                        </span>
                    </td>
                </tr>
                <tr -class="kv">Nationality
                    </th>
                    <td>
                        <span -class="cm-tag cm-demonym-tag">
                            <a href="/wiki/Alethi" -class="mw-redirect" title="Alethi">Alethi</a>
                        </span>
                    </td>
                </tr>
                <tr -class="kv">Homeworld
                    </th>
                    <td>
                        <span -class="cm-tag cm-toponym-tag">
                            <a href="/wiki/Roshar" title="Roshar">Roshar</a>
                        </span>
                    </td>
                </tr>
                <tr -class="kv">Universe
                    </th>
                    <td>
                        <a href="/wiki/Cosmere" title="Cosmere">Cosmere</a>
                    </td>
                </tr>
                <tr -class="kv">Introduced In
                    </th>
                    <td>
                        <i>
                            <a href="/wiki/The_Way_of_Kings" title="The Way of Kings">The Way of Kings</a>
                        </i>
                    </td>
                </tr>
            </tbody>
        </table>
        <div -class="notice hide-for-print curved" style="background-color: #c2c2c2;">
            <div -class="notice-main-text" style="font-weight:bold;">This page or section needs to be updated with new information&#160;for
                <i>
                    <a href="/wiki/Oathbringer" title="Oathbringer">Oathbringer</a>
                </i>,
                <i>
                    <a href="/wiki/Rhythm_of_War" title="Rhythm of War" Rhythm of War</a>
                </i>
                ,&#160;and
                <i>
                    <a href="/wiki/Wind_and_Truth" title="Wind and Truth">Wind and Truth</a>
                </i>!
            </div>
            <span -class="hide-for-multinotice">Be aware that in its current state, it may not include all additional content yet.</span>
        </div>
</body>

</html>
```

### Shallan

```htlm
<tr class="kv">
    <th>Spouse</th>
    <td><a href="/wiki/Adolin_Kholin" title="Adolin Kholin">Adolin Kholin</a>n</td>
</tr>
<tr class="kv">
    <th>Abilities</th>
    <td><span class="cm-tag cm-tag+"><a href="/wiki/Order_of_Lightweavers" title="Order of Lightweavers">Lightweaver</a></span>, <span class="cm-tag cm-tag+"><a href="/wiki/Shardbearer" class="mw-redirect mw-disambig" title="Shardbearer">Shardbearer</a></span>n</td>
</tr>
<tr class="kv">
    <th>Bonded With</th>
    <td><a href="/wiki/Pattern" title="Pattern">Pattern</a>, <span data-nosnippet=""><a href="/wiki/Testament" title="Testament">Testament</a></span>n</td>
</tr>
<tr class="kv">
    <th>Profession</th>
    <td><span class="cm-tag cm-cat-tag"><a href="/wiki/Category:Scholars" title="Category:Scholars">Scholar</a></span>n</td>
</tr>
<tr class="kv">
    <th>Religion</th>
    <td><a href="/wiki/Vorinism" title="Vorinism">Vorinism</a><small>(Devotary of Purity)</small><sup id="cite_ref-The_Way_of_Kings-33-chapter_12-0" class="reference"><a href="#cite_note-The_Way_of_Kings-33-chapter-12">&#91;12&#93;</a></sup>n</td>
</tr>
<tr class="kv">
    <th>Residence</th>
    <td><a href="/wiki/Urithiru" title="Urithiru">Urithiru</a></td>
</tr>
<tr class="kv">
    <th>Nationality</th>
    <td><span class="cm-tag cm-demonym-tag"><a href="/wiki/Veden" class="mw-redirect" title="Veden">Veden
    </a></span></td>
</tr>
<tr class="kv">
    <th>Homeworld</th>
    <td><span class="cm-tag cm-toponym-tag"><a href="/wiki/Roshar" title="Roshar">Roshar</a></span></td>
</tr>
<tr class="kv">
    <th>Universe</th>
    <td><a href="/wiki/Cosmere" title="Cosmere">Cosmere</a></td>
</tr>
<tr class="kv">
    <th>Introduced In</th>
    <td><a href="/wiki/The_Way_of_Kings" title="The Way of Kings">The Way of Kings</a></i></td>
</tr>
```

### Lift

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>

<body>
    <tr class="kv">
        <th>Born</th>
        <td><span>1160</span><sup id="cite_ref-Words_of_Radiance-i-9_1-0" class="reference"><a href="#cite_note-Words_of_Radiance-i-9-1">&#91;1&#93;</a></sup></td>
    </tr>
    <tr class="kv">
        <th>Abilities</th>
        <td><span><a href="/wiki/Order_of_Edgedancers" title="Order of Edgedancers">Edgedancer</a></span class="cm-tg"><a href="/wiki/Shardbearer" class="mw-redirect mw-disambig" title="Shardbearer">Shardbearer</a><span class="cm-tg cm-tag+"><a href="/wiki/Old_Magic" title="Old Magic">Old Magic</a></span></td>
    </tr>
    <tr class="kv">
        <th>Bonded With</th>
        <td><a href="/wiki/Wyndle" title="Wyndle">Wyndle</a>, <a href="/wiki/Gereh%27s_Aviar" title="Gereh&#39;s Aviar">Aviar</a></td>
    </tr>
    <tr class="kv">
        <th>Profession</th>
        <td>Thief</td>
    </tr>
    <tr class="kv">
        <th>Ethnicity</th>
        <td><span><a href="/wiki/Reshi" class="mw-redirect" title="Reshi">Reshi</a></span></td>
    </tr>
    <tr class="kv">
        <th>Homeworld</th>
        <td><span><a href="/wiki/Roshar" title="Roshar">Roshar</a></span></td>
    </tr>
    <tr class="kv">
        <th>Universe</th>
        <td><a href="/wiki/Cosmere" title="Cosmere">Cosmere</a></td>
    </tr>
    <tr class="kv">
        <th>Introduced In</th>
        <td><i><a href="/wiki/Words_of_Radiance" title="Words of Radiance">Words of Radiance</a></i></td>
    </tr>
</body>

</html>
```

## BOOKS

### Mistborn era 1: characters

<tr class="kv">
    <th><a href="/wiki/Category:Scadrians" title="Category:Scadrians">Characters</a></th>
    <td><a href="/wiki/Vin" title="Vin">Vin</a> · <a href="/wiki/Kelsier" title="Kelsier">Kelsier</a> · <a href="/wiki/Sazed" title="Sazed">Sazed</a> · <a href="/wiki/Elend_Venture" title="Elend Venture">Elend Venture</a> · <a href="/wiki/Marsh" title="Marsh">Marsh</a></td>
</tr>

---

## List of traits/categories with -class "Kv"

### Raoden

- class="kv": Spouse
- class="kv": Parents
- class="kv": Abilities
- class="kv": Bonded With
- class="kv": Titles
- class="kv": Aliases
- class="kv": Residence
- class="kv": Ethnicity
- class="kv": Nationality
- class="kv": Homeworld
- class="kv": Universe
- class="kv": Introduced In
- class="kv": Characters
- class="kv": Places
- class="kv": Magic
- class="kv": Mythology and Lore

### Kaladin

- class="kv": Parents
- class="kv": Siblings
- class="kv": Relatives
- class="kv": Born
- class="kv": Abilities
- class="kv": Bonded With
- class="kv": Titles
- class="kv": Aliases
- class="kv": Profession
- class="kv": Groups
- class="kv": Birthplace
- class="kv": Residence
- class="kv": Nationality
- class="kv": Homeworld
- class="kv": Universe
- class="kv": Introduced In
- class="kv": Major Characters
- class="kv": Spren
- class="kv": Knights Radiant
- class="kv": Voidbringers
- class="kv": Shards
- class="kv": Magic
- class="kv": Lifeforms
- class="kv": Locations
- class="kv": Culture
- class="kv": Groups
- class="kv": History

### Shallan

- class="kv": Spouse
- class="kv": Parents
- class="kv": Siblings
- class="kv": Born
- class="kv": Abilities
- class="kv": Bonded With
- class="kv": Titles
- class="kv": Aliases
- class="kv": Profession
- class="kv": Religion
- class="kv": Groups
- class="kv": Residence
- class="kv": Nationality
- class="kv": Homeworld
- class="kv": Universe
- class="kv": Introduced In
- class="kv": Major Characters
- class="kv": Spren
- class="kv": Knights Radiant
- class="kv": Voidbringers
- class="kv": Shards
- class="kv": Magic
- class="kv": Lifeforms
- class="kv": Locations
- class="kv": Culture
- class="kv": Groups
- class="kv": History

### Lift

- class="kv": Born
- class="kv": Abilities
- class="kv": Bonded With
- class="kv": Profession
- class="kv": Groups
- class="kv": Residence
- class="kv": Ethnicity
- class="kv": Homeworld
- class="kv": Universe
- class="kv": Introduced In
