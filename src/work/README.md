# Work

One folder per piece of work. Each owns its own UI library, its card and its case study. `drupal-canvas/` is the finished example: read it before starting another.

```
src/work/<slug>/
  Card.jsx          its card, for Home and Work. Default export, gets `mode`
  CaseStudy.jsx     the page
  Library.jsx       the UI library, laid out to be played with
  ui/               the UI library itself: tokens, fonts and components
  scenes/           animations, built only from ui/
```

`registry.js` lists all of it, in the order it's in on the Work page. Every card goes to a page on this site, never straight to
somewhere else: a link out belongs in that page's facts. `src/app/case-studies/<slug>/page.jsx` holds the
page's title and description, and `public/images/social/<slug>.jpg` is its picture for sharing, 1200 × 630. Images are in `public/images/case-studies/<slug>/`.

## The rest of the site

| Page       | What's on it                             | To add something                                           |
| ---------- | ---------------------------------------- | ---------------------------------------------------------- |
| Home       | A mix: some work, posts, Playground bits | A line in `src/home.js`. The newest posts add themselves   |
| Work       | Every piece of work                      | A folder here, and an entry in `registry.js`               |
| Posts      | Every post, newest first                 | A Markdown file in `src/posts`. The draft there shows how  |
| Playground | Every little thing                       | A folder in `src/playground`, and an entry in its registry |
| About      | What Callum is into outside of work      | An entry in `src/components/About/Everything.jsx`          |

- Home, Work, Posts and About are the same layout, `Catalogue/Cards.jsx`. Work and Posts have only cards in them: no
  title and no words. Posts are all a quarter of the page wide, then a third, a half and all of it.
- A post is one centred column (`Posts/Column.jsx`), 544px wide. Pictures and code
  are as wide as the text. Callum doesn't want words in a column beside a post.
- No layouts to work out. `share` in `Masonry` decides how many cards are two columns wide, so that every row
  is full however many there are. `wide: 1` puts a card first in the queue for it.
- Home has a few of Callum's photos in it, to break up the boxes. They fill their cards, have no words, don't move,
  and go to About. A trial.
- About has no work history on it. Callum doesn't want it there, and the CVs in the first card have it. Everything on
  the page has to be something Callum has said, or comes from one of the accounts below.
- The films are from Letterboxd (`src/lib/letterboxd.js`), and are read again twice a day. If that can't be reached,
  the ones in `films.json` are used.
- The books are from Your Next Tale (`src/lib/yourNextTale.js`), which needs `NEXT_PUBLIC_SUPABASE_URL` and
  `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to be set in Netlify. Without them the card doesn't say which books, only that
  Callum likes fantasy and sci-fi, and it goes to the case study.
- A card with no `href` doesn't go anywhere, and what's on it can be played with.
- The end of every page is `Ending`, a line of small text the same size as the navigation. Callum doesn't want a card
  there. The address has to be readable in full at every width.
- A draft post is only there while the site runs locally, on Home as well as on Posts.
- A Playground piece has a `Card`, which plays by itself, and a `Toy`, which is the thing to play with. Its page
  is made from its entry in the registry.
- Only the card someone opens turns into the next page (`Stage/opened.js`). The same card is on more than one
  page, and between those everything stays put.

## The idea

Incredibly animation rich, yet minimal. White page (nearly black in the dark), quiet grey cards, Satoshi for the site's own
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

- Home is a mix of work, posts and Playground pieces. All the work has a page of its own.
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

## In the dark

The site is light or dark, as `data-theme` on `<html>`. It's whatever the visitor's computer is set to until they
press the switch in the top right, and then it's what they chose. `src/components/Theme` does all of that.

- The site's own colours are in `globals.css`, once for light and once for dark. Use those and there's nothing
  else to do.
- A product keeps its own colours, because that's what it looks like. A white panel stays white on a dark card.
  EvenUI is the exception, because the real app has a dark mode, so it changes with the site.
- Anything of a product's that's straight on a card, with no panel behind it, has to be readable on both. Where a
  library needs that, its `ui/index.jsx` exports `loose`. Put it on what's around the piece, and never on something
  that has a white panel in it.
- For anything else, write `:root[data-theme="dark"] .thing` in the module that `.thing` is in. Don't use
  `prefers-color-scheme`, because it doesn't know about the switch.
- `useDark` is for what CSS can't do. EvenUI's library uses it, so that its theme switch starts on the right one.

## The homepage card

One idea, small, in the middle of its card. Someone glancing at the whole page should get every card in
about a second, and want to look at each one for longer.

- One thing. A bag of coffee, a book, two buttons, the top of a page. If it needs a second panel to
  make sense, pick a different thing. Never a whole app.
- Leave most of the card empty. An object is about half as wide as its column, whatever the card's shape:
  `object: [how many columns wide, its ratio]` in the registry, and never more than three quarters of its card. It never runs off the edges, and anything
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
- A touch screen has no hover, so there the card nearest the middle plays, and it also looks the way it does with a
  pointer over it: `data-lifted` on a card, from `useStage`, or `useLifted` for anything that isn't one.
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
moment they'd describe to someone else. Every page is laid out the same way and tells its story in the same
order, so that nobody has to work out how to read it. What's different is what's in the cards.

1. `Opening`: the first screen, all of it at once. On the left, the name, about 30 words on what it is and
   what Callum did, and the `facts` (Role, Team, When, and one or two more). On the right, the `hero`: a
   `Scene shape="hero"` with the product working in it. Visitors can really use it, and it demos itself
   until they do. Its picture has grey all round it, like anything on the homepage, and isn't cut off by the
   bottom of the screen. Check it at 1440 by 900 and 1280 by 720. A white page needs the grey round it on a
   phone too, or it's lost against the site.
2. `Passage label="The problem"`: the question the project answered, and what made it worth asking.
3. Three to six chapters, in the order things happened, each one decision and why. At least one shows what
   was rejected or replaced, if there's real material for it.
4. The real screens, as a `Frame` in the chapter they prove something about. A crop starts at a panel's own
   corner, never through a word. `phone` is a closer crop, for one that would be too small to read there.
   Nothing is shown larger than the file can carry: a pixel and a half to each of the screen's, at the least.
5. The library: six to eight pieces, playable. Each could only belong to this product: no Aa, colour,
   icon or plain button tiles. Somewhere on the page, once, it says that things were rebuilt in code for
   it. On a phone, small pieces go two to a row: `data-half` on their cells, in pairs. A piece can have a
   size of its own for two columns, which is what there's room for: `{ 4: "1x2", 2: "2x1" }`.
6. What came of it: a chapter, or one of the facts. Only something that's already true and already on the
   live page. Leave it out if there isn't one.
7. `Role`: three lines. What I owned, what I shared, what others did, in one sentence each. Say who did what
   and stop: the chapters have already told the story.
8. `Passage label="Reflection"`, on finished projects only.
9. `<More slug="…" />`.

### Short pages

Side projects have less to say, so they say less: `Opening`, one or two chapters, and `More`. No problem,
role or library. See `nifty/`, `crisp/`, `maybe/` and `your-next-tale/`. Short isn't an excuse for a still
picture: the hero still works.

### Layout

It's the homepage's grid: three columns from 1000px wide, four from 1680. **Words are always in the first
column, and cards always in the rest.** Earlier versions moved the words from the left to the middle to the
right, and put a heading a column away from its own paragraph. That was "off", and hard to read.

There are only two kinds of row, so don't add a third:

- `Chapter`: a heading and its text, which stay beside their cards while those go by. The cards go in as
  children, two columns of them. A `Scene` or a `Frame` takes both unless it's `half`.
- `Passage` and `Role`: only words. A quiet label where the heading would be, and the text on the second
  column, which is where the navigation and the footer have theirs. It's a pause, so there's a lot of room
  round it.

Cards in a chapter are as close as they are on the homepage, and chapters are further apart, so it's clear
what goes with what. Under 1000px wide the words go above. Text on the page starts on a column's edge, level
with the cards. Only text in a card is inset.

A scene is a grey card with a much smaller picture in the middle of it, about as tall as a card on the
homepage. `shape="tall"` is for something that runs down, and `shape="wide"` is for the best moment on the
page, once. One can ask for a picture of its own with `box={[shape, height]}`, such as
`box={[1.64, "82%"]}`. `window` clips and rounds the ones that have a ground of their own. On a phone a
picture is as wide as there's room for, about 310px.

## Words

- The facts come from the live site's page for that project, which Callum has checked:
  `git show origin/main:src/app/case-studies/<slug>/page.jsx`. Cut it down hard. Add nothing: no new
  claims, numbers, outcomes or opinions. If it isn't there, leave it out.
- Never turn "shared" or "others" into "I". If a scene shows something Callum didn't design or build,
  the text beside it says so.
- Callum is the only person named. Others are "an engineer", "another designer".
- Everything here is written as Callum, following Callum's own writing rules. Full sentences, captions included, with
  their reasons joined on by "because", "so" and "but". Headings say what the section covers. British spelling,
  contractions and a little dry humour, but no swearing. Explain a term the first time it's used. No em dashes, forced
  groups of three, maxims, closing one-liners or sales words.
- If a detail is missing, ask for it or leave it out. Never make one up.
- Sentence case titles. Dates as "Jan 2025 to now". Curly apostrophes in JSX text.
- One or two short paragraphs per chapter. They have to fit on a 720px tall screen beside their cards.
- A product's own words inside a scene (labels, buttons, messages) match the real product.
- Never show a state or result the product doesn't have.

## Shared pieces (don't edit these while making a case study)

- `@/components/CaseStudy/CaseStudy`: `CaseStudy, Opening, Facts, Chapter, Passage, Role, Frame, Away`.
  `More` is in a file of its own, `@/components/CaseStudy/More`.
- `Frame` is a real screen, or anything else that isn't a scene, small in a grey card with a caption at the
  bottom left. `part` is which part of the picture to show, in its own pixels.
- `@/components/CaseStudy/Scene`: a grey card holding one animation, which it passes `mode`. `label`
  describes what happens and makes it a picture; leave it out only when visitors can use what's inside.
  `phone` is its height on a phone, if the usual is wrong.
- `@/components/CaseStudy/Swatches`: a library's colours, to copy.
- `@/components/Stage/Stage`: wrap every scene in it. It's a size container, so use `cqi` / `cqb`.
- `@/components/Stage/useSequence`: `useSequence`, `useLoop`, `useTyping`. Timelines as named beats.
- `@/components/Stage/picture`: `picture`, for a control that has nowhere to go.
- `@/components/Stage/ScenePhoto`: every photo in a scene. It loads when the scene is nearly on screen, so
  pictures never hold up the scripts. Only the one a hero opens on takes `priority`.
  How wide it says it is has to be the widest it ever gets while the scene plays, in CSS pixels. Any less and
  it's soft on a dense screen, and any more is only slower. A window 1711 wide is where cards are at their largest.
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
  to a few pixels. On a touch screen they follow the scroll.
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

- Anything that runs later (an observer, a frame, a timer, a listener on the window) uses an element it was
  given when the effect started: `const node = ref.current`, then `node` from there on. When someone leaves
  the page React empties the refs at once, but only cleans up effects after the card has finished turning
  into the next page, so `ref.current` in one of these is `null` for about half a second and crashes.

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
- Where a demo's view follows what's selected, show what's on either side of it too, or there's nothing for a finger to
  tap next.
- A finger can go any way it likes across a Playground piece, so there has to be some of the page left round it to
  scroll by. Where there isn't, going up or down moves the page instead (`touch-action`).
- With reduced motion, a Playground piece still answers to a finger. It only stops moving by itself.
- Phones take WebGL away when they're short of memory. `src/playground/lost.js` says when, so it can be made again.
- An iPhone always gives a finger's `movementX` as 0. Work it out from `clientX`.
- Safari before 17.2 hasn't got `linear()`, and `animate()` throws if it's given one. The springs have a stand-in.

## Before calling it done

- 320, 390, 430, 800, 1120, 1440 and 1920 wide, and a phone on its side (844 by 390): nothing
  clipped by accident, no sideways scroll.
- Every scene watched beat by beat, including the step from last to first.
- The hero used by mouse, keyboard only, and at phone size.
- Reduced motion: every scene composed and still.
- All of it again in the dark, at 390 and 1440.
- Every control hovered, pressed, tabbed to and, where it can be, switched off.
- Left for another page while each scene is playing, with the console open. See "Building a scene".
- No console errors. `npx eslint` and `npx prettier --check` pass on the folder.
- Every sentence traced back to the live page.
