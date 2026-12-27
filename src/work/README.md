# Work

One folder per piece of work. Each owns its own UI library, its homepage card and, if it has one,
its case study. `drupal-canvas/` is the finished example: read it before starting another.

```
src/work/<slug>/
  Card.jsx          the homepage card. Default export, gets `mode`
  CaseStudy.jsx     the page
  Library.jsx       the UI library, laid out to be played with
  ui/               the UI library itself: tokens, fonts and components
  scenes/           animations, built only from ui/
```

`registry.js` lists everything on the homepage. Every card goes to a page on this site, never straight to
somewhere else: a link out belongs in that page's facts. `src/app/case-studies/<slug>/page.jsx` holds the
page's title and description, and `public/images/social/<slug>.jpg` is its picture for sharing, 1200 × 630. Images are in `public/images/case-studies/<slug>/`.

## The idea

Incredibly animation rich, yet minimal. White page, quiet grey cards, Satoshi for the site's own
text, and nothing decorative around the work. All the richness is inside the cards, where the real
product is rebuilt small and does its job. Few words, each one earning its place.

Nothing is large. A small, beautifully made thing in the middle of a quiet card, with room all round it,
is what makes the page easy to look at.

| Type | Where                                    |
| ---- | ---------------------------------------- |
| 28px | A page's title, the greeting, an outcome |
| 20px | Headings                                 |
| 15px | Anything to read                         |
| 14px | Navigation, titles on cards, facts       |
| 12px | Labels and captions                      |

There are no other sizes. Weight and grey do the rest.

What Callum has asked for along the way:

- The homepage sits between three failures. Cards that each showed a whole interface were "absolute
  chaos". Still objects in identical boxes were "too boring". One idea filling each card was "way too
  big" and "in your face". So: one idea per card, small, finely made, and moving.
- The first card is the hello. It follows the same recipe as the rest: the card's grey, Satoshi, the
  site's blue and one thing that moves, a designer's cursor with the name on it. The name
  always sits on one line. See `src/components/Catalogue/Intro.jsx`.
- It has to look absolutely stunning up close. Detail is the point: real icons, real spacing,
  believable content.
- Flat. No drop shadows: white on grey is enough, with a hairline where an edge needs one. The only
  exceptions are photographed objects resting on a surface.
- Sharp. Photos come from `public/images/about` and `public/images/photos`, never `random`, whose copies
  are small and blocky. Give each one enough pixels for the size it's shown at on a dense screen.
- Every animation loops smoothly. No jump, flash or rewind, ever.
- An own take, never a copy of another site.
- Corners inside product UI stay tight. Nothing pill-soft unless the product is.
- No decorative graphics, no filters, no backgrounds behind text on the page.
- Projects never share UI. Don't import from another project's folder.

## The homepage card

One idea, small, in the middle of its card. Someone glancing at the whole page should get every card in
about a second, and want to look at each one for longer.

- One thing. A bag of coffee, a book, two buttons, the top of a page. If it needs a second panel to
  make sense, pick a different thing. Never a whole app.
- Leave most of the card empty. An object is about half as wide as its column, whatever the card's shape:
  `object: [how many columns wide, its ratio]` in the registry. It never runs off the edges, and anything
  that comes or goes fades within a short way of it.
- Show the thing itself, clearly enough to recognise. Someone who has never heard of it should know what it is
  before anything moves. A logo, a score or a clever metaphor about it was "too abstract, vague".
- Then make it do what only it does. Coffee roasts as it falls. The odd button out gets pinned, fixed
  and put back in line. A template is its own home page at true size, using its own words and pictures.
- Cards are a little taller than they're wide, in three columns, or four on a very wide screen
  (`Masonry upright`). A few take two columns. Nothing goes right across: a full-width card at
  the end, a dark one above all, looks like the site's footer.
- At rest it's either still or moving very slowly. When it plays it tells one short story, in two to
  five beats, that ends where it began.
- Cards take turns playing, in reading order, so something is always happening and hardly ever two
  things at once. `useStage({ turns: true })` does this. A visitor's own hover comes first.
- In a case study, the scene nearest the middle of the screen plays. Two side by side take turns, as
  long as each uses `useLoop` or `useSequence`, which say when a lap is over.
- It waits on its best frame, which is what people see most of the time. If a loop goes through several
  things, end it back on the one that says what the project is.
- The cursor in the first card can come and work on another card (`Stage/host.js`). It's away for about
  four seconds, stays on the card it's visiting, and comes when someone points at that card.
- After a jump to another part of the page, the largest card in view plays first.
- Draw it in design pixels from the card's own size: `--scale: min(100cqi / W, 100cqb / H)`. Cards are
  reused under "More work" in other shapes, so check it wide (3 × 3) and upright (1 × 3) as well.
- Keep the title clear: about 60 pixels at the bottom. Things that pass behind it fade out first.
- A scene that goes dark to its edges says so with `data-dark`, which turns the title white. If it
  gets there gradually, add `data-dark-opens` too, and the title waits for it.

## The page, in order

A visitor should know what it is and what came of it within thirty seconds, then find at least one
moment they'd describe to someone else. Every page has the same parts and the same voice, but no two
have the same floor plan.

1. `Opening`: the name and about 30 words on what it is and what Callum did. Four lines at most, with as
   much empty page above and below as there is round anything on the homepage. An intro that starts right
   under the menu and stops right above the picture was "cramped", with "no beautiful spacing".
2. `Arrives` around a `Scene shape="hero"`: the product, working. Visitors can really use it. It demos
   itself until they do. It's never taller than a screen, and the top half or more of it shows before
   anyone scrolls, so check it at 1440 by 900 and 1280 by 720. A white page needs the card's grey round it
   on a phone too, or it's lost against the site.
3. `Facts`: Role, Team, When, and one more.
4. The outcome: `Outcome figure="…"`, or a `Chapter` with a scene that shows it. Only something
   that's already true and already on the live page. Leave it out if there isn't one.
5. `Problem question="…"`: the question the project answered.
6. Three to five chapters, each one decision and why. At least one shows what was rejected or replaced, if
   there's real material for it. See the layouts below.
7. `Role`: three lines. What I owned, what I shared, what others did, in one sentence each and three
   lines at most on a desktop. Say who did what and stop: the chapters have already told the story.
8. The real screens, in a form that belongs to this project and no other. Never "one large, two small".
   Use `Frame`, and put them where they prove something, which needn't be near the end. A crop starts at a
   panel's own corner, never through a word. `phone` is a closer crop, for one that would be too small to
   read there. Nothing is shown larger than the file can carry: a pixel and a half to each of the
   screen's, at the least.
9. The library: six to eight pieces, playable. Each could only belong to this product: no Aa, colour,
   icon or plain button tiles. Somewhere on the page, once, it says that things were rebuilt in code for
   it. On a phone, small pieces go two to a row: `data-half` on their cells, in pairs.
10. `Chapter title="Reflection" act`, on finished projects only.

11. `<More slug="…" />`.

Only 1 to 5 and `More` have a fixed place. From there on, the order, the headings and the shapes are
different on every page: if two could be swapped without anyone noticing, one of them is wrong.

### Short pages

Side projects have less to say, so they say less: `Opening`, the hero, `Facts` with a link to the real
thing, one or two chapters, and `More`. No problem, role or library. See `nifty/`, `crisp/`, `maybe/` and
`your-next-tale/`. Short isn't an excuse for a still picture: the hero still works.

### Layouts

Everything is on the homepage's columns: three from 1000px wide, four from 1680. The navigation, the footer
and any text on the page start on a column's edge, level with the cards. Only text in a card is inset.

A scene is a grey card
with a much smaller picture in the middle of it. `Chapter` takes a `layout`, which sets the shape of that
picture and where the words go. Never the same one twice running.

- `statement`: words above, then a card right across with a wide picture in it. Once a page.
- `side`: words in the first column that follow along beside a card on the rest.
- `tall`: the same, with an upright picture in a taller card, for anything that runs down.
- `<Pair>` around two chapters: two halves next to each other. Upright pictures on a tablet.
- `plain`: words above, then a card right across. For charts and very wide things.

`flip` puts the scene on the other side. `act` starts a new part of the page, with more room above it.
Under 1000px wide they all stack. On a phone a picture is as wide as there's room for, about 310px.

A scene can ask for a picture of its own with `box={[shape, height]}`, such as `box={[1.64, "82%"]}`.
`window` clips and rounds the ones that have a ground of their own.

## Words

- The facts come from the live site's page for that project, which Callum has checked:
  `git show origin/main:src/app/case-studies/<slug>/page.jsx`. Cut it down hard. Add nothing: no new
  claims, numbers, outcomes or opinions. If it isn't there, leave it out.
- Never turn "shared" or "others" into "I". If a scene shows something Callum didn't design or build,
  the text beside it says so.
- Callum is the only person named. Others are "an engineer", "another designer".
- First person, British spelling, plain and direct. No em dashes. No "not X but Y", no forced
  groups of three, no closing one-liners, no inflated words.
- Sentence case titles. Dates as "Jan 2025 to now". Curly apostrophes in JSX text.
- One to three sentences per chapter.
- A product's own words inside a scene (labels, buttons, messages) match the real product.
- Never show a state or result the product doesn't have.

## Shared pieces (don't edit these while making a case study)

- `@/components/CaseStudy/CaseStudy`: `CaseStudy, Opening, Facts, Outcome, Problem, Chapter, Pair, Role,
Frame, Frames, Arrives, Away`. `More` is in a file of its own, `@/components/CaseStudy/More`.
- `Frame` is a real screen, or anything else that isn't a scene, small in a grey card with a caption at the
  bottom left. `part` is which part of the picture to show, in its own pixels. `Frames` puts several next
  to each other on the page's columns, or `halves`.
- `@/components/CaseStudy/Scene`: a grey card holding one animation, which it passes `mode`. `shape="hero"`
  for the first; the layout sizes the rest. `label` describes what happens and makes it a picture; leave
  it out only when visitors can use what's inside. `phone` is its height on a phone, if the usual is wrong.
- `@/components/CaseStudy/Swatches`: a library's colours, to copy.
- `@/components/Stage/Stage`: wrap every scene in it. It's a size container, so use `cqi` / `cqb`.
- `@/components/Stage/useSequence`: `useSequence`, `useLoop`, `useTyping`. Timelines as named beats.
- `@/components/Stage/picture`: `picture`, for a control that has nowhere to go.
- `@/components/Stage/ScenePhoto`: every photo in a scene. It loads when the scene is nearly on screen, so
  pictures never hold up the scripts. Only the one a hero opens on takes `priority`.
- `@/components/Masonry/Masonry`: `arrange` + `Masonry fit`, for the library.
- Easings: `--spring-snap`, `--spring-glide`, `--ease-out-soft`. Timings for states: `--hover`,
  `--down`, `--up`.

`mode` is "still" (reduced motion: a composed frame, nothing moves), "paused" (off screen), "rest"
(one slow quiet loop) or "play" (the whole story). Every scene handles all four.

## States

Anything that looks like it can be pressed answers when it's reached for. `acquia-source/ui/` is the
finished example.

**What every control has**

| State          | What it does                                                                                 |
| -------------- | -------------------------------------------------------------------------------------------- |
| Rest           |                                                                                              |
| Hover          | One step of colour: a fill, a darker edge, or both. Nothing moves                            |
| Pressed        | A second step the same way, and it gives a little (`--give`)                                 |
| Keyboard focus | The library's one ring: same colour, 2px wide, 2px out. Inside the edge on rows and in menus |
| Selected       | Its own fill, which has hover and pressed steps of its own                                   |
| Off            | Faded, no pointer, and it answers to nothing                                                 |

Text fields: a darker edge on hover, the ring on focus. Switches: the track darkens on hover, the knob
stretches when pressed. Sliders: the knob grows. Anything that takes a moment shows that it's
happening, and that it's done.

**How it's built**

- One `.control` class in the library's `ui.module.css` does all of it. A component only names its
  colours: `--fill`, `--fill-hover`, `--fill-press`, and the same for `--ink` (text and icons) and
  `--edge` (a line round it). Its defaults are in `:where()`, so any class can change them.
- Hover sits inside `@media (hover: hover)`, so it never sticks after a tap.
- `data-hover` and `data-pressed` show the same states, for a demo's drawn cursor. When it points at
  something, that thing hovers. When it clicks, that thing is pressed.
- Timings are shared by the whole site: `--hover`, `--down` and `--up`, in `springs.css`.
- Small controls give by `--give: 0.96`. Rows, tabs and anything wide use `--give: 1` and only darken.
- With reduced motion, colours still change and nothing moves.

**Nothing dead**

- In a hero or the library, a control either does something real or is `{...picture}` (from
  `@/components/Stage/picture`). Never `inert`, which leaves it dead under the pointer.
- Scenes that are only for watching stay inert. Their controls still hover and press for the cursor.

**Consistent**

- One set of radii, control heights and type sizes to a library, as tokens at the top of
  `ui.module.css`. Controls next to each other are the same height.
- One look for "selected", one for "outlined", one ring. Check them against the real screens.

## Building a scene

These are the rules for scenes inside a case study. Cards have their own, above.

- **Size.** Draw in design pixels: `--px: clamp(…, 100cqi / N, …)`, then `calc(12 * var(--px))`. The
  whole scene scales as one and stays crisp. Compose a separate arrangement for upright stages with
  a container query on `aspect-ratio`. Don't just shrink.
- **One idea.** Only what the chapter's point needs. Leave out anything that's there for show, and
  leave the space empty.
- **Loops.** The last beat has to hand over to the first. Reset things only while they can't be
  seen, or let them travel on. Counting with `lap` avoids rewinding.
- **Moving.** Only `transform`, `translate`, `scale`, `rotate`, `opacity`, `clip-path`. Never
  animate width, height, top or left.
- **Layers.** Pointer drift comes from `--pointer-x` and `--pointer-y` (-1 to 1) on the card. Keep it
  to a few pixels.
- **Real pieces.** Scenes are made of the library's components. If a scene needs a button, it's the
  library's button.
- **Pictures or controls.** A library component is live when it's given `onChange` or `onClick`, and
  a picture of itself otherwise.

Things that have gone wrong before:

- `overflow: hidden` lets keyboard focus scroll a scene out of place. Use `overflow: clip`.
- `@media` and `@container` rules that join two tests with `and` have to use `min-` and `max-`. With
  `<` in one of them, the build turns it into something browsers throw away without a word.
- A parent's `transition` on `> :last-child` overrides a component's own.
- The finished site loads every page's styles together, and in its own order. The development server
  doesn't, so look at every scene in a real build (`npm run build`, `npm start`) before calling it done.
  - `@property` registers a name everywhere. Start it with the project's name, never `--from` or `--to`.
  - A scene restyling a library component has to be more specific than the library: `.card.card > *`.
    A library's root is `:where(.root)`, so that a scene's own class beats it.
- `next/font` needs `preload: false`, and its loader has to be called at the top of a file.
- Scenes start off screen: check the first frame isn't empty.
- Text at small sizes. Anything meant to be read should be at least 10 real pixels on a phone.
- Anything that measures the DOM has to survive the card resizing.

## The hero

`drupal-canvas/scenes/Editor.jsx` and `useDemo.js` show how: a demo plays on a drawn cursor, stops
for a visiting mouse, and ends for good on the first click, key or keyboard focus. Everything has a
real label, works by keyboard and touch, and never traps focus or scrolling.

## On a phone

- Safari's bars leave about 390 by 664 of an iPhone, and 320 by 568 is the smallest there is. Judge
  scenes at those, one screen at a time, never on the full page zoomed out.
- A scene is never taller than the space under the navigation, so a hero can be 540 to 720 tall.
- Give it its own arrangement. No half of a scene sits empty while the other half works.
- Library tiles are as tall as what's in them (the block at the end of each `Library.module.css`), so
  a piece can't take its height from its tile there.
- A finger needs 40 pixels for anything that stands alone and 32 for rows in a list. Make the area
  larger with `@media (pointer: coarse)`, not the control.
- A `Frame` takes a `part` of its own as `phone`.

## Before calling it done

- 320, 390, 430, 800, 1120, 1440 and 1920 wide, and a phone on its side (844 by 390): nothing
  clipped by accident, no sideways scroll.
- Every scene watched beat by beat, including the step from last to first.
- The hero used by mouse, keyboard only, and at phone size.
- Reduced motion: every scene composed and still.
- Every control hovered, pressed, tabbed to and, where it can be, switched off.
- No console errors. `npx eslint` and `npx prettier --check` pass on the folder.
- Every sentence traced back to the live page.
