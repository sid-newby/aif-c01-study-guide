# ![AIF-C01 Study Guide](docs/logo.svg)

![Exam](https://img.shields.io/badge/exam-AIF--C01-ffd400?labelColor=111214)
![Exam guide](https://img.shields.io/badge/exam_guide-v1.2-ffd400?labelColor=111214)
![Build step](https://img.shields.io/badge/build_step-none-ffd400?labelColor=111214)
![Cost](https://img.shields.io/badge/cost-free-63d994?labelColor=111214)
![License](https://img.shields.io/badge/license-MIT-63d994?labelColor=111214)
![Maintained](https://img.shields.io/badge/maintained-no-ff8a7a?labelColor=111214)

A live study guide for the **AWS Certified AI Practitioner (AIF-C01)** exam. It is free and runs on your own computer. Take a short test, get a study guide built from what you missed, and work your way to a timed mock exam. The guide reorders itself as you answer.

![A lesson on training and fine-tuning. The five steps are on the left, a diagram is in the middle and the scorecard is on the right.](docs/lesson.png)

> [!IMPORTANT]
> **This project is not maintained.** I built it to study for the exam and share it as is. I don't plan to update it, fix issues or review pull requests. You are welcome to fork it and make it your own.
>
> The content follows version 1.2 of the exam guide, published October 29, 2026. AWS changes its exams, so check the [revisions page](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-revisions.html) before you rely on it.

## Run it on your computer

1. Download the project. Use **Code > Download ZIP** on GitHub, or:

   ```bash
   git clone https://github.com/sid-newby/aif-c01-study-guide.git
   ```

2. Open `index.html` in a browser.

That's all. There is nothing to install, no account to create and no server to run. Your progress is saved in that browser.

<details>
<summary>Prefer a localhost address?</summary>

Run any local web server in the project folder. For example, with Python:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://localhost:8000>. Keep using the same address, because the browser saves progress separately for each one.

</details>

### Optional extras

You don't need any of these to study.

| I want to | Do this | You need |
| --- | --- | --- |
| See a countdown to my exam | [Set your exam date](#set-your-exam-date) | A text editor |
| Study under separate names, or on more than one device | [Turn on sync](#turn-on-sync) | Node.js 22 or later. A free Convex account to sync between devices. |
| Open it from anywhere | [Host it](#host-it) | Any web host |

## What it looks like

Every card is a question with four choices. When you miss, the back says what your choice really is.

![The back of a flashcard. It gives the right answer, Retrieval Augmented Generation, and explains why parameter-efficient fine-tuning was close but wrong.](docs/card.png)

It works on a phone, in dark and light themes.

<p>
  <img src="docs/phone-home.png" width="300" alt="The home page on a phone in the dark theme, with the next lesson to open">
  <img src="docs/phone-lesson.png" width="300" alt="A lesson on a phone in the light theme, with a diagram of how text becomes tokens and vectors">
</p>

## The five steps

The app is one line with five stops. The baseline comes first. The other stops are locked until it is done, because the study guide is built from its answers.

```mermaid
flowchart LR
  A([Baseline]) ==> B([Study guide]) ==> C([Practice]) ==> D([Cards]) ==> E([Mock exam])
  classDef stop fill:#ffd400,stroke:#101113,color:#101113,stroke-width:3px
  class A,B,C,D,E stop
```

| Step | What it does | Done when |
| --- | --- | --- |
| **Baseline** | Finds your gaps. 20 questions, no clock. You take it once. | You answer all 20 questions |
| **Study guide** | Teaches what you missed. One short lesson per topic, your gaps first. | All 14 topics are solid |
| **Practice** | Turns misses into right answers. 130 questions with a reason for every answer. | No missed questions are left |
| **Cards** | Keeps the terms in memory. 96 cards, each a question with four choices: the answer, two that are close and one that is clearly wrong. If you miss, the card says what your choice really is. The ones you know return on a schedule that fits the days left before your exam. | Every card is learned and none is due |
| **Mock exam** | Proves you are ready. 65 questions in 90 minutes, like the real one. | You score 80% or more |

On every screen you also get:

- **Scorecard:** your score, all five domains, solid topics and questions to fix. On a phone it is a strip at the top. Select it to see the details.
- **Domain colors:** blue, purple, pink, teal and orange always mean the same five exam domains. Yellow marks where you are and what to do next.
- **Dark and light themes:** choose one at the top of the page. Dark is the default.

The questions are original. They are not taken from the real exam. They can contain mistakes, so use the **Read more** links in each lesson to check anything that looks wrong.

## Settings

Both settings are near the top of the `<body>` in `index.html`. Search for `Settings`.

```js
const EXAM_DATE = ""; // "2027-03-15" turns on the countdown
const SYNC_URL = "";  // "https://YOUR-DEPLOYMENT.convex.site/sync" turns on names and sync
```

### Set your exam date

Write the date as year, month, day: `"2027-03-15"`. The scorecard then shows the days left and how many topics a day you need. Cards also return in time for a last review the day before the exam.

| Exam date | When cards you know return |
| --- | --- |
| Empty, or already past | After 1, 3, 7, 16 and 35 days. No countdown. |
| 30 days away | After 1, 3, 7 and 16 days, then the day before the exam |
| 14 days away | After 1, 3 and 7 days, then the day before |
| 3 days away | After 1 day, then the day before |

Each gap counts from the previous review. Everyone who uses your copy shares the same date.

## Turn on sync

**This is optional.** Without sync, progress stays in one browser. With sync, each person enters a name and can pick up where they left off. It works whether you open the app from your computer or host it.

Sync runs on [Convex](https://www.convex.dev). There are two ways to set it up:

| | On your computer only | In the cloud |
| --- | --- | --- |
| **Good for** | Trying it out, or several people on one computer | Your phone and laptop, or a group |
| **Account** | None | Free Convex account |
| **Keep running** | One terminal window | Nothing |

**The Convex Free plan is enough.** It has fixed limits instead of extra charges: if you reach one, sync can stop working, but you don't get a bill. The limits are on the [Convex limits page](https://docs.convex.dev/production/state/limits).

You need [Node.js](https://nodejs.org) 22 or later. Run the commands in the project folder, starting with this one:

```bash
npm install
```

### On your computer only

1. Start the local backend and leave it running:

   ```bash
   npx convex dev
   ```

   If it asks about logging in, choose **Start without an account (run Convex locally)**.

2. Open `.env.local`, which the command just created, and find `CONVEX_SITE_URL`.

3. In `index.html`, set `SYNC_URL` to that address with `/sync` at the end. It is usually this one:

   ```js
   const SYNC_URL = "http://127.0.0.1:3211/sync";
   ```

4. Reload the app and enter your name.

### In the cloud

1. Create your Convex project:

   ```bash
   npx convex dev --once
   ```

   - If it asks about logging in, choose **Login or create an account**. The other choice is the local setup above, which your phone can't reach.
   - If it asks what to configure, choose **create a new project**.
   - If it asks for a cloud or local deployment, choose **cloud deployment**.

2. Deploy the backend to production, and confirm when it asks:

   ```bash
   npx convex deploy
   ```

3. Find your address. Open the [Convex dashboard](https://dashboard.convex.dev), choose your project, switch to its **Production** deployment and open **Settings**. Copy the HTTP Actions URL. It ends in `.convex.site`, not `.convex.cloud`.

4. Check the address. Put your own in this command:

   ```bash
   curl https://YOUR-DEPLOYMENT.convex.site/sync
   ```

   `{"error":"unknown-person"}` means that it works. The request just didn't name a person.

5. In `index.html`, set `SYNC_URL` to that address with `/sync` at the end:

   ```js
   const SYNC_URL = "https://YOUR-DEPLOYMENT.convex.site/sync";
   ```

6. Reload the app and enter your name. Every copy of `index.html` with this address shares the same names, so use the updated file on your other devices too. [Hosting it](#host-it) saves you from copying the file around.

> [!WARNING]
> **A name is not a password.** Anyone who can open your copy of the app can enter someone's name and see, change or reset that person's progress. The sync address is also visible to anyone who opens the page or reads your public fork, and there is no limit on how often it can be called. This suits a small group that trusts each other. Don't post your address publicly.

### How names work

- A new name creates a new person. Capital letters and extra spaces do not matter, so `Sam Lee` and `sam lee` are the same person.
- If the name already exists, the app asks whether that is you, unless you have used that name in this browser before. Two people with the same name need to tell them apart, for example with a last initial.
- **Log out** syncs your progress and returns to the name screen. It is at the bottom of the left column, or at the bottom of the page on a phone. To continue, enter your name again. Use it before someone else studies in the same browser.
- Choose your name at the top of the page to see the sync status.
- If the browser already holds progress saved without a name, you can keep it under your name or leave it out.
- If the server cannot be reached, you can study without syncing and add your name later.

### How sync behaves

- Each device combines its progress with the saved copy. For each question or card, the most recent answer wins.
- It syncs when you open the app, return to it, reconnect or make progress.
- You can start a mock exam or the baseline on one device and finish it on another.
- It works offline and catches up later.
- **Reset progress** clears that person's progress on all their devices. Other people keep theirs.

### If sync doesn't work

| Message in the app | Likely cause |
| --- | --- |
| Sync is off | `SYNC_URL` is empty |
| Sync: not available here | `SYNC_URL` is wrong, or you haven't run `npx convex deploy` |
| Sync failed. Will retry. | Convex could not be reached or returned an error. If it runs on your computer, check that `npx convex dev` is still running. In the cloud, run `npx convex logs --prod` to see the error. Your progress is safe on the device. |

### Work on the backend

| Command | What it does |
| --- | --- |
| `npx convex dev` | Watches `convex/` and pushes changes to your development deployment |
| `npx convex deploy` | Pushes `convex/` to production. Pushing to GitHub does not do this. |
| `npx convex data people --prod` | Shows each person and their saved progress |

Development and production have separate data. The Convex tool writes your development address to `.env.local`, which Git ignores.

## Host it

**This is optional.** The app is a static page with no build step, so you can push it to whatever hosting provider you like. Upload these files:

- `index.html`
- `overpass.woff2` and `overpass-LICENSE.txt`
- `apple-touch-icon.png`

If you don't have a provider, [Vercel](https://vercel.com/new) is one free choice. Import your fork, choose the **Other** framework preset, and leave the build command and output directory empty. The included `.vercelignore` publishes only the page's own files.

On a phone, open your site and use **Add to Home Screen** to launch it like an app.

<details>
<summary>Show a picture when someone shares your link</summary>

Upload `og-image.png` too, and add these lines to the `<head>` of `index.html` with your own address:

```html
<meta property="og:url" content="https://YOUR-SITE/">
<meta property="og:image" content="https://YOUR-SITE/og-image.png">
<meta name="twitter:card" content="summary_large_image">
```

</details>

## From baseline to study guide

```mermaid
flowchart LR
  name[Enter your name] --> base[Baseline<br>20 questions]
  base --> guide[Study guide<br>missed topics first]
  guide --> lesson[Read a lesson]
  lesson --> check{5-question check}
  check -->|Not solid yet| lesson
  check -->|Solid| guide
  guide -->|All 14 solid| exam[Mock exam]
```

**Baseline**

- It has 4, 5, 5, 3 and 3 questions from domains 1 to 5, close to the official weights, and covers all 14 topics.
- **I don't know** counts as missed. It keeps lucky guesses out of the result.
- Answers and explanations come at the end.
- You can stop and finish later, on any device.
- Each person takes it once, so the starting score stays fixed. **Reset progress** clears it.
- Anyone who already has a mock exam result can skip it.

Twenty questions give a rough guide, not a prediction of an exam score.

**Study guide**

| Group | Topics in it |
| --- | --- |
| Fix these first | You missed at least one question |
| Then confirm these | No misses so far, but not enough answers yet |
| Solid | At least 5 questions answered, 80% or more right |

- In the first two groups, the topics worth the most exam points come first. The order changes as you answer.
- A lesson has a diagram, a list of signal words to spot in a question, a few key facts, and the questions you missed. It ends with **Read more**: links to AWS pages and other primary sources that back up the lesson.
- **Check yourself** asks 5 questions on that topic.

**Scorecard**

The score uses your latest answer to each question and weights the domains like the exam. It is not an AWS score. The notch on each bar marks your baseline. Outside a session, select a bar to practice that domain.

## Domain mix

```mermaid
pie showData
  title Questions per domain in each mock exam
  "AI and ML fundamentals" : 13
  "Generative AI fundamentals" : 16
  "Applications of foundation models" : 18
  "Responsible AI" : 9
  "Security, compliance and governance" : 9
```

These counts follow the official weights of 20%, 24%, 28%, 14% and 14%.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| <kbd>1</kbd> to <kbd>5</kbd> | Select an answer |
| <kbd>Enter</kbd> | Check the answer, or go to the next question |
| <kbd>1</kbd> to <kbd>4</kbd> on a card | Choose an answer |
| <kbd>Enter</kbd> on a turned card | Go to the next card |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app: settings, content, styles and code |
| `overpass.woff2`, `overpass-LICENSE.txt` | The Overpass font and its license. Keep both next to `index.html`. |
| `apple-touch-icon.png`, `og-image.png` | Home screen icon and link preview |
| `convex/http.js` | The `/sync` endpoint: finds or creates a person, and reads and writes their progress |
| `convex/progress.js`, `convex/schema.js` | Database functions and table |
| `convex/_generated/` | Written by the Convex tool. Commit it, but do not edit it. |
| `convex.json` | Convex settings. Stops the tool from adding `AGENTS.md` and `CLAUDE.md`. |
| `package.json`, `package-lock.json` | Install the Convex tool. The page does not use them. |
| `.vercelignore` | Only used if you host on Vercel. Lists the files to publish. |
| `DESIGN.md` | Colors, type, components and diagrams, and the rules for using them |
| `docs/` | Logo, standalone mark and screenshots for this page |

## Edit the content

All content is in the `<script>` after the settings in `index.html`. Text between `==` marks is highlighted.

```js
// id, topic, question, [correct answers], [[wrong answer, why it is wrong], ...], explanation
q("q101", "1.1", "Question?", ["Right"], [["Wrong", "Why"], ["Wrong", "Why"], ["Wrong", "Why"]], "==Key point.== More detail.");

// id, topic, question, answer, explanation,
// [[close choice, what it is], [close choice, what it is]], [clearly wrong choice, what it is]
c("c103", "1.1", "Your data has no labels. What type of learning is this?", "Unsupervised learning", "Finds patterns in ==unlabeled== data.",
  [["Supervised learning", "It needs a correct label on every training example."], ["Reinforcement learning", "It learns from rewards for actions."]],
  ["Transfer learning", "It reuses a model trained on one task for a related task."]);
```

- Give two correct answers to make a "choose two" question.
- A card's question describes a situation or a job, and the answer is the term. Keep the term out of the question, and make sure only one answer fits.
- Give a card's choices the same form and a similar length, so that the answer does not stand out. The app shuffles them each time. A card counts as learned only when the right answer is chosen and not marked **I guessed**.
- Keep each `id` unique. Saved progress is tied to it.
- Topics match the task statements in the official guide, such as `3.2`.

Lessons are in `GUIDE`, after the cards:

```js
{ t: "3.2", title: "Prompt engineering",     // topic and its name in the exam guide
  say: "A good prompt has four parts",       // headline: the one thing to remember
  sum: "Be specific and concise.",           // one or two sentences
  figs: [ladder("Title", "Hint", [["Label", "Detail", 40]])],  // the first one opens the lesson
  points: ["==Key point.== More detail."],
  table: [["What the question says", "Answer"]],               // signal words, optional
  head: ["The question describes", "Term"] }                   // needed with table
```

The **Read more** links are in `MORE`, after the lessons. Every topic needs an entry. The exam guide link is added for you.

```js
"3.2": [["Prompt Management",                  // link text
         "Save, version and compare prompts.",  // what the page backs up
         "https://docs.aws.amazon.com/..."]]
```

Open each page before you add it, and check that it says what the lesson says. For a new website, add its name to `SITES`. To check the links later, run this command. It lists every link that fails or forwards to another page. AWS often forwards a deleted page to the front page of its guide, so open anything it lists.

```bash
sed -n '/^const MORE/,/^};/p' index.html | grep -o 'https://[^"]*' | sort -u | while read -r u; do r=$(curl -sL -m 30 -o /dev/null -w '%{http_code} %{url_effective}' "$u"); [ "$r" = "200 $u" ] || echo "$u -> $r"; done
```

| Diagram | Use it for |
| --- | --- |
| `flow` | Steps in order. `on: 1` marks the step to notice. A fourth argument draws a return line. |
| `spans` | One line split into named stretches |
| `nest` | Terms that contain each other |
| `ladder` | Options from less to more, with a bar from 0 to 100 |
| `fork` | Questions that lead to a choice |
| `stack` | Layers with a boundary between two owners |
| `two` | Two lists side by side |
| `parts` | An example taken apart |
| `trio` | Three small drawings |

The card schedule is `BOX_DAYS`, in the second large `<script>`. `SOLID_SEEN`, `SOLID_SHARE` and `EXAM_GOAL` set when a topic is solid and the mock exam goal.

## Sources

Content follows the [official AIF-C01 exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html), version 1.2. When AWS pages use a different name from the exam guide, the app leads with the exam guide's name and gives the other one too. For example, "Continuous (continued) pre-training".

## License

The code and study content are under the [MIT License](LICENSE). The [Overpass](https://github.com/RedHatOfficial/Overpass) font is under the [SIL Open Font License](overpass-LICENSE.txt).

This project is not affiliated with, endorsed by or sponsored by AWS. AWS and AWS Certified are trademarks of Amazon.com, Inc. or its affiliates.
