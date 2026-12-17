---
name: AIF-C01 study guide
description: A study app drawn as a transit line. Your position is marked and the next stop is one button away.
colors:
  bg: "#101113"
  panel: "#1b1d20"
  raise: "#26292d"
  line: "#34373c"
  edge: "#7f858d"
  fg: "#fafafa"
  muted: "#b4b8be"
  btn: "#ffd400"
  btn-fg: "#101113"
  btn-hover: "#ffe566"
  sel: "#ffd400"
  sel-bg: "#26292d"
  focus: "#ffd400"
  hl-fg: "#ffd400"
  ok: "#74dd85"
  ok-bg: "#12291a"
  bad: "#ff8a7a"
  bad-bg: "#341714"
  d1: "#3ea6ff"
  d2: "#b18cff"
  d3: "#ff6fae"
  d4: "#35d0c3"
  d5: "#ff9a47"
  on-d: "#101113"
  rail: "#17181b"
  rail-fg: "#fafafa"
  rail-muted: "#b4b8be"
  rail-line: "#ffd400"
  rail-off: "#71767e"
  rail-hover: "#26292d"
  sign: "#ffd400"
  sign-fg: "#101113"
  track: "#34373c"
  bg-light: "#ffffff"
  panel-light: "#f1f3f5"
  raise-light: "#e4e7ea"
  line-light: "#d0d4d9"
  edge-light: "#737a82"
  fg-light: "#101113"
  muted-light: "#50565d"
  btn-light: "#101113"
  btn-fg-light: "#ffffff"
  btn-hover-light: "#3a3d42"
  sel-light: "#101113"
  sel-bg-light: "#fff3b0"
  focus-light: "#0a5cbd"
  hl-light: "#ffe03d"
  hl-fg-light: "#101113"
  ok-light: "#12702c"
  ok-bg-light: "#e5f5e8"
  bad-light: "#b3261a"
  bad-bg-light: "#fdeae7"
  d1-light: "#0062dd"
  d2-light: "#6f2ce6"
  d3-light: "#d0105f"
  d4-light: "#00776c"
  d5-light: "#b84700"
  on-d-light: "#ffffff"
  rail-light: "#ffd400"
  rail-fg-light: "#101113"
  rail-muted-light: "#453b00"
  rail-line-light: "#101113"
  rail-off-light: "#857000"
  rail-hover-light: "#ffe04d"
  sign-light: "#101113"
  sign-fg-light: "#ffffff"
  track-light: "#dcdfe3"
typography:
  statement:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  display:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "3.6rem"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  question:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.32
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.45
  title:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 800
    lineHeight: 1.25
  body:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
  number:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "5.25rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.04em"
  result:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "7rem"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.04em"
rounded:
  xs: "3px"
  sm: "5px"
  bar: "6px"
  md: "8px"
  lg: "12px"
  xl: "14px"
spacing:
  list: "0.6rem"
  actions: "0.75rem"
  panel: "1.5rem"
  before-actions: "1.75rem"
  section: "3rem"
components:
  button-primary:
    backgroundColor: "{colors.btn}"
    textColor: "{colors.btn-fg}"
    rounded: "{rounded.md}"
    padding: "0.55rem 1.35rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.btn-hover}"
    textColor: "{colors.btn-fg}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    rounded: "{rounded.md}"
    padding: "0.55rem 1.35rem"
    height: "3rem"
  button-secondary-hover:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.fg}"
  sign:
    backgroundColor: "{colors.sign}"
    textColor: "{colors.sign-fg}"
    rounded: "8px 0 0 8px"
    padding: "0.35rem 0.75rem 0.55rem 0.65rem"
  text-field:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg}"
    rounded: "{rounded.md}"
    padding: "0 0.9rem"
    height: "3rem"
  answer:
    textColor: "{colors.fg}"
    rounded: "{rounded.md}"
    padding: "0.85rem 1rem"
  answer-selected:
    backgroundColor: "{colors.sel-bg}"
    textColor: "{colors.fg}"
  answer-right:
    backgroundColor: "{colors.ok-bg}"
    textColor: "{colors.fg}"
  answer-wrong:
    backgroundColor: "{colors.bad-bg}"
    textColor: "{colors.fg}"
  figure:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg}"
    rounded: "{rounded.lg}"
    padding: "{spacing.panel}"
  button-primary-light:
    backgroundColor: "{colors.btn-light}"
    textColor: "{colors.btn-fg-light}"
    rounded: "{rounded.md}"
    padding: "0.55rem 1.35rem"
    height: "3rem"
  button-primary-light-hover:
    backgroundColor: "{colors.btn-hover-light}"
    textColor: "{colors.btn-fg-light}"
  button-secondary-light:
    backgroundColor: "transparent"
    textColor: "{colors.fg-light}"
    rounded: "{rounded.md}"
    padding: "0.55rem 1.35rem"
    height: "3rem"
  button-secondary-light-hover:
    backgroundColor: "{colors.raise-light}"
    textColor: "{colors.fg-light}"
  sign-light:
    backgroundColor: "{colors.sign-light}"
    textColor: "{colors.sign-fg-light}"
    rounded: "8px 0 0 8px"
    padding: "0.35rem 0.75rem 0.55rem 0.65rem"
  text-field-light:
    backgroundColor: "{colors.panel-light}"
    textColor: "{colors.fg-light}"
    rounded: "{rounded.md}"
    padding: "0 0.9rem"
    height: "3rem"
  answer-light:
    textColor: "{colors.fg-light}"
    rounded: "{rounded.md}"
    padding: "0.85rem 1rem"
  answer-light-selected:
    backgroundColor: "{colors.sel-bg-light}"
    textColor: "{colors.fg-light}"
  answer-light-right:
    backgroundColor: "{colors.ok-bg-light}"
    textColor: "{colors.fg-light}"
  answer-light-wrong:
    backgroundColor: "{colors.bad-bg-light}"
    textColor: "{colors.fg-light}"
  figure-light:
    backgroundColor: "{colors.panel-light}"
    textColor: "{colors.fg-light}"
    rounded: "{rounded.lg}"
    padding: "{spacing.panel}"
  domain-chip:
    backgroundColor: "{colors.d1}"
    rounded: "{rounded.xs}"
    size: "0.85rem"
---

# Design System: AIF-C01 study guide

## Overview

**Creative North Star: "The Line"**

The app looks like transit signage. Five steps are stops on one line: Baseline, Study guide, Practice, Cards and Mock exam. The line shows how far you have come, a filled sign shows where you are, and one strong button takes you on.

Type is large, heavy and short. Surfaces are flat. Lesson diagrams use the same parts as the route: round stations joined by a thick line. Color is bright, it is on every page from the first one, and each color has a fixed meaning.

There are two themes with the same token names. Dark is the default. Light is set by `data-theme="light"` on the `<html>` element. The Dark and Light buttons switch it, and the choice is stored in this browser. All markup, styles and scripts are in `index.html`, with no build step. The font is one file beside it, `overpass.woff2`.

**Key Characteristics:**
- One route, always in the same order, with your position marked.
- One primary action on each screen.
- A scorecard that is always present.
- Color in the type of every page, starting with the headline.
- Five fixed domain colors, each paired with a name.
- Flat surfaces, thick lines and round stations.

## Colors

Signal yellow and near-black do most of the work. Five domain colors and a right and wrong pair have fixed jobs. In the token list above, a plain name is the dark value and the same name with `-light` is the light value. In the CSS both are one variable, such as `--btn`, so components never need a theme check.

### Primary
- **Signal yellow** (#ffd400): In dark, it is the line, the sign, the primary button, the selected answer and the focus ring. In light, it fills the whole route area.
- **Near-black** (#101113): In dark, it is the page. In light, it is the line, the sign, the primary button and the text.
- **Highlighter** (`hl`, `hl-fg`, `hl-pad`): Marks the words to remember inside lesson and answer text, at weight 700. In dark, the words are yellow with no background. In light, they are black on a yellow marker.
- **Focus** (`focus`): Yellow in dark and blue (#0a5cbd) in light. Inside the route area, the ring takes the color of the line.

### Tertiary
Each domain keeps its color everywhere. Light uses a darker version so it reads on white.

| Token | Domain | Dark | Light |
| --- | --- | --- | --- |
| `d1` | AI and ML fundamentals | #3ea6ff blue | #0062dd |
| `d2` | Generative AI fundamentals | #b18cff purple | #6f2ce6 |
| `d3` | Applications of foundation models | #ff6fae pink | #d0105f |
| `d4` | Responsible AI | #35d0c3 teal | #00776c |
| `d5` | Security, compliance and governance | #ff9a47 orange | #b84700 |

Domain colors are for type as well as shapes. They color the line above a lesson headline, the section headings and signal words of a lesson, topic numbers in the guide, the topic in the home headline, and domain names in lists.

A class `d1` to `d5` sets `--c`, and the class `hue` colors text with it. Parts inside it read `--c`, so a lesson, a bar or a flashcard takes its domain color from one class. Text on a filled domain color uses `on-d`.

### Right and wrong
- **Right** (`ok`, `ok-bg`): The correct answer, the word "Correct" and the "Solid" state.
- **Wrong** (`bad`, `bad-bg`): A wrong answer, the words "Not quite" and the "To fix" state. Form errors and the last five minutes of the exam clock also use this red.

### Neutral
- **Page** (`bg`), **panel** (`panel`) and **raised fill** (`raise`): The three surface tones. Panels hold diagrams, fields, flashcards and dialogs.
- **Text** (`fg`) and **quiet text** (`muted`): Main text, then captions, counts and notes.
- **Control edge** (`edge`): Borders of buttons, fields and answers, and the plain line in diagrams.
- **Hairline** (`line`): Dividers between rows and areas. It is too faint to be the only mark of a control.
- **Track** (`track`): The empty part of a bar. A domain bar mixes in 30% of its domain color, so it has color before there is a score.

### Route
The route area has its own set: `rail`, `rail-fg`, `rail-muted`, `rail-line`, `rail-off`, `rail-hover`, `sign` and `sign-fg`. Use these inside it, because in light the ground there is yellow and not white.

### Named Rules
**The Yellow Rule.** Yellow means "look here". It belongs to the line, your position, the one primary action, step names, the key words of a headline, words to remember, the score and days left. No domain is yellow, so it never reads as a topic. In dark, selection and focus share it because they also show position. In light, the ground of the route area is yellow and the line, the sign and the primary action are black.

**The Vivid Type Rule.** Vivid color is the base design. Every page has it in the type, not only in the shapes, and that includes the name screen, locked steps and empty states. Color the key words of every headline. Keep domain colors at full strength, and keep grey for captions and counts.

**The Named Color Rule.** A domain color always comes with a name. Put the domain or topic name beside the color.

**The Say It Too Rule.** Green and red never carry a result alone. Add a check or cross, or a word such as "Correct" or "To fix".

## Typography

**Display Font:** Overpass (with Helvetica Neue, Arial, sans-serif)
**Body Font:** Overpass (the same file)

**Character:** Overpass is the only family. It comes from `overpass.woff2`, a variable font with weights 100 to 900. Weight and size make the levels.

### Hierarchy
- **Statement** (900, 4.5rem, line height 0.98): The three lines on the name screen. 2.9rem on phones.
- **Display** (900, 3.6rem, line height 1.02): The main heading of a page. 3rem at 80rem wide and below, 2.2rem on phones.
- **Key words:** Part of every page heading has color. Use `<mark>` for the general case: yellow text in dark, a yellow marker in light. In a lesson it takes the domain color, and the `say` text marks it with `==`. Use `no` and `yes` when the words themselves mean missed and right.
- **Headline** (800, 1.6rem, line height 1.08): Section headings, the verdict after an answer, and dialog titles.
- **Question** (600, 1.5rem, line height 1.32): The text of a question. 1.25rem on phones.
- **Lede** (400, 1.25rem, line height 1.45): The short text under a page heading, up to 38em wide. 1.125rem on phones.
- **Title** (800, 1.2rem, line height 1.25): Step names and topic names. Diagram captions and setup group labels are 1.15rem.
- **Body** (400, 1.0625rem, line height 1.5): Default text, answers and buttons. Explanations are 1.125rem and up to 66 characters wide.
- **Label** (400, 0.9375rem, line height 1.4): Captions, diagram notes, counts and the footer. Counts in the route are 600.
- **Numbers** (900): 5.25rem for the scorecard percentage, in yellow in dark and black in light. 2rem for its totals and 1.5rem for topic numbers in the guide. 7rem for a result, and 5rem on phones.

Weights in use are 400, 600, 700, 800 and 900. Headings have slightly tight letter spacing (-0.02em to -0.035em).

### Named Rules
**The One Family Rule.** Use Overpass for everything. Make a new level with weight and size.

**The Steady Numbers Rule.** Numbers that change or line up use tabular figures: scores, counts, the clock and question numbers.

## Layout

On a wide screen there are three columns: the route (21rem), the page, and the scorecard (19rem). The route and scorecard stay in place while the page scrolls. Page content is up to 62rem wide, and question sessions are up to 56rem. The side gutter is `--pad`, clamp(1rem, 4vw, 3rem).

| Screen width | What changes |
| --- | --- |
| Above 80rem | Route on the left, page in the middle, scorecard column on the right. |
| 80rem and below | The route narrows to 19rem. The scorecard becomes a strip above the page that opens when selected. |
| 56rem and below | One column. The route becomes a row of five stops with short names, and the strip sits under it. The route is hidden during a question or card session, but the strip stays. |
| 30rem and below | The strip tightens, and topic states move under topic names. |
| 22rem and below | Stop names shrink, and the small bars leave the strip. |

Diagrams respond to their own width, not the screen. At 35rem and below, a row of stations turns into a column.

Rhythm is simple. Sections start 3rem apart, buttons sit 1.75rem below the text, buttons are 0.75rem apart, and answers are 0.6rem apart. Lists of topics, facts and results are rows split by a 1px hairline.

The main action of a lesson or session sits in a dock at the bottom of the page, so it is always in reach.

### Named Rules
**The Always There Rule.** The scorecard is on every screen. It is a column or a strip, but never hidden.

## Elevation & Depth

The design is flat. No surface casts a shadow. Depth comes from the surface tones (`bg`, `panel`, `raise`) and from borders. A dialog sits on a black backdrop at 70% opacity. The bottom dock and the strip have a solid page color and one hairline, so content scrolls behind them cleanly.

### Named Rules
**The Flat Rule.** Separate things with a tone, a border or space, not with a shadow.

## Shapes

Circles are stations. On wide screens a station is 34px across with a 6px ring. The line is 8px thick in the route and 10px in diagrams. On phones and in narrow diagrams, stations are 28px and the line is 8px.

Corners are gently rounded and grow with the object: 3px for domain chips and highlighted words, 5px for the theme buttons and phone signs, 6px for bars, 8px for buttons, fields, answers and signs, 12px for diagram panels and dialogs, and 14px for flashcards and nested boxes.

Borders are thick enough to see. Controls use 2px, diagram boxes use 3px or 4px, and flashcards use 4px in the domain color. Dividers use 1px.

A sign in the wide route is rounded on the left and runs off the right edge of the route area.

## Components

### Buttons
Solid and plain, at least 3rem high.
- **Shape:** Gently rounded (8px) with a 2px border.
- **Primary:** Yellow with near-black text in dark, near-black with white text in light. Weight 800. Padding is 0.55rem by 1.35rem.
- **Secondary:** Clear background, control edge border, weight 700.
- **Quiet:** No visible border, underlined, weight 600. For actions such as "End session" and "Flag for review".
- **Hover:** The background changes over 0.15s. Primary uses `btn-hover`, and the others use `raise`.
- **Focus:** A 3px ring, 3px away from the button.
- **Disabled:** Half opacity.

### Chips
- **Domain chip:** A 0.85rem square in the domain color, placed before a domain or topic name.
- **Topic state:** An icon and words, with no background. The states are Solid (check, green), To fix (cross, red), Right so far (ring, quiet) and Not tested (dash, quiet).

### Cards / Containers
- **Diagram panel:** `panel` background, 12px corners, 1.5rem padding, no border. Padding is 1.1rem by 1rem on phones.
- **Flashcard:** `panel` background, 14px corners and a 4px border in the domain color. The front has the domain name, a question at 1.6rem and four choices. Each choice is an answer row with its number in a square of the domain color. The back starts with the verdict in words, with a check or a cross in the good or bad color. It repeats the question in small `muted` text, then shows the answer at 2.5rem in the domain color and the explanation at 1.4rem. After a miss, a 1px divider and a line at 1.0625rem say what the chosen option really is. On phones the question is 1.3rem, the answer 1.9rem and the explanation 1.2rem. The card is as tall as its longer side. The card turns over in 0.4s. With reduced motion it changes at once.
- **Dialog:** `panel` background, 12px corners and a 2px control edge border.

### Inputs / Fields
- **Text field:** `panel` background, 2px control edge border, 8px corners, 3rem high. The label is above it.
- **Setup choice:** A bordered row with a native checkbox or radio button, a name and a short note. It has the same `edge` border as an answer.
- **Answer:** A bordered row with a native radio button or checkbox. It starts with a control edge border.
- **Selected:** Both rows get a `sel` border and a `sel-bg` fill.
- **After checking:** Right and wrong answers get a colored border, a tinted fill, an icon and a label such as "Correct answer". Each wrong choice has a note that says why.
- **Focus:** The ring goes around the whole row.
- **Error:** A short message in red under the name field, with a red border.

### Navigation
The route is the main navigation.
- **Line:** It has its full color through the recommended step, including its topics, and is grey from the next stop on. In light, the part ahead is a dark yellow.
- **Stops:** A filled circle is the recommended step, a filled circle with a check is done, and a padlock is locked. Steps after the recommended one have a grey ring until they are done.
- **Sign:** A filled sign marks the current page. On the home page it marks the next step, with the word "Next".
- **Topics:** In the study guide, up to six topics hang from the line as small stations. On a lesson, the sign moves to that topic and its station grows to full size.
- **Text:** On wide screens, each stop has a name, a short purpose and a count. On phones, only the short name shows, and the next step keeps the word "Next".
- **Log out:** An icon and the words, at the bottom of the route area. At 56rem and below, it moves to the footer. It only shows when someone has entered a name.

### Scorecard
It shows one large percentage, five domain bars, solid topics, questions to fix and days left.
- **Totals:** Questions to fix are red, solid topics are green once there is one, and days left are yellow.
- **Bars:** 0.75rem high in the domain color. Each bar has its domain name and a count such as "3 of 4". A notch marks the baseline. During the baseline, bars fill as questions are answered and the count reads "3 of 4 done". They never show which answers were right.
- **Action:** A bar starts practice in that domain. Bars are switched off before the baseline is done, during a session and while a mock exam is unfinished.
- **Motion:** Bars move to a new score in 0.6s. With reduced motion they change at once.
- **Strip:** On narrower screens, the strip shows the percentage, five small bars, solid topics and days left. Select it to open the full scorecard.

### Domain mix
A heading and five solid blocks that show how many questions come from each domain. Each block is as wide as the domain's exam weight, has a 2rem number, and has the domain name under it in the same color. On phones the blocks stack, with the name beside each one. `covers(heading, key)` builds it, and `key` is `base` or `exam`. It is on the name screen, the baseline intro, locked steps and the mock exam intro.

### Session progress
Practice, cards and the baseline show a row of small segments above the question. In the baseline, an answered segment takes its domain color. The current one is yellow. A miss is red and half height, so it does not depend on color. The mock exam shows a clock and a list of all questions instead. A flagged question has a folded corner.

### Diagrams
Every lesson has at least one. Each diagram has a bold caption, sits in a diagram panel, and is drawn with HTML, CSS or inline SVG. The part to notice takes the domain color, label included, and the rest stays neutral. In `ladder`, `fork` and `parts`, every bar, answer or label takes it. Choose the form by what you need to explain.

| Helper | Shape | Use it for |
| --- | --- | --- |
| `flow` | Stations on a line with arrows. It can loop back, and one station can take a labeled input. | Steps in order |
| `spans` | A line with named brackets under its parts | Two terms that cover different parts of a process |
| `stack` | Groups of filled or outlined blocks with a dashed line between them | Who is responsible for what |
| `nest` | Boxes inside boxes | Terms that contain each other |
| `ladder` | Labeled bars that grow or shrink | Relative size, cost or control |
| `fork` | Questions down a line, each with an answer tag | Choosing between options |
| `parts` | Labels beside example text | Taking one thing apart |
| `trio` | Three small drawings with captions | Comparing three patterns |
| `two` | Two outlined boxes side by side | Two opposite lists |

### Read more
The last section of every lesson. Each row has a bold link, one line that says what the page backs up, and the site name on the right in `muted`. On phones the site name goes under the line. The links open in a new tab, and the line under the heading says so. Use primary sources only. The exam guide page for the domain is always last.

### Signal words
Rows that pair what a question says with the answer to choose. The answer is on the right, in bold and in the domain color. Two columns on wide screens, one on phones.

## Do's and Don'ts

### Do:
- **Do** use the theme tokens, so a component works in dark and light.
- **Do** give each screen one primary button, and make it the next thing to do.
- **Do** give every new page color in its headline, and check the page before there is any data.
- **Do** put a name beside every domain color.
- **Do** pair green and red with an icon or a word.
- **Do** set a domain class and read `--c` when a part needs the topic's color.
- **Do** build new diagrams from the helpers, and highlight only the part to notice.
- **Do** use the station and line sizes under Shapes.
- **Do** put the domain color on the words that matter, such as the topic, the answer and the heading.
- **Do** keep the 3px focus ring visible on every control.
- **Do** check new screens in both themes, at 1440 and 390 wide.

### Don't:
- **Don't** use yellow as decoration.
- **Don't** mute the domain colors, or turn a colored label grey to make a page calmer.
- **Don't** give a domain color a second meaning.
- **Don't** add a second typeface.
- **Don't** add shadows to lift a surface.
- **Don't** hide the scorecard.
- **Don't** use a hairline as the only border of a new control. Use the control edge.
- **Don't** use page background, text or border tokens inside the route area. Use the route set.
