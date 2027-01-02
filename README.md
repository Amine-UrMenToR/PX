# Snap Aloud

Take a photo with your iPhone. An AI looks at it and answers, and the answer is read aloud.
Maths is read the way a teacher says it, in French or English:

| On screen | Read aloud (English) | Read aloud (French) |
|---|---|---|
| $x = \frac{-b \pm \sqrt{b^2-4ac}}{2a}$ | x equals negative b plus or minus the square root of b squared minus 4 a c, all over 2 a | x égale moins b plus ou moins la racine carrée de b au carré moins 4 a c, le tout sur 2 a |
| $(x-2)(x-3)=0$ | the quantity x minus 2, times the quantity x minus 3, equals 0 | entre parenthèses x moins 2, fois entre parenthèses x moins 3, égale 0 |
| $x \in \,]0 ; 1[$ | x is in the open interval from 0 to 1 | x appartient à l'intervalle ouvert de 0 à 1 |
| $F'(x) = f(x)$ | capital F prime of x equals f of x | grand F prime de x égale f de x |
| $X \sim \mathcal{B}(n, p)$ | X follows the binomial distribution with parameters n and p | X suit la loi binomiale de paramètres n et p |
| $v = 72\,\mathrm{km/h}$ | v equals 72 kilometers per hour | v égale 72 kilomètres par heure |

Code, Linux commands, file paths and URLs are read so you could type them back, in French or English:

| On screen | Read aloud (English) | Read aloud (French) |
|---|---|---|
| `ls -la /etc` | L S dash L A slash E T C | L S tiret L A slash E T C |
| `sudo systemctl restart nginx` | sudo system C T L restart engine X | sudo system C T L restart engine X |
| `def add(a, b):` | def add open paren A comma B close paren colon | def add parenthèse ouvrante A virgule B parenthèse fermante deux-points |
| `self.get_value()` | self dot get underscore value parens | self point get tiret bas value parenthèses |
| `chmod 755 script.sh` | C H mod 7 5 5 script dot S H | C H mod 7 5 5 script point S H |
| `<h1 class="titre">Bonjour</h1>` | tag H 1, class equals in quotes titre, Bonjour, end tag H 1 | balise H 1, class égal entre guillemets titre, Bonjour, fin de balise H 1 |
| `if (n !== 0) {` | if open paren N strictly not equal to 0 close paren open brace | if parenthèse ouvrante N strictement différent de 0 parenthèse fermante accolade ouvrante |

This works for Linux commands, vi, C, Java, HTML, CSS, JavaScript, Python, SQL and assembly (x86, MIPS, ARM). It also covers computer-architecture notation: $(1011)_2$ → "1 0 1 1 en base 2", any base from 2 to 16 with a fractional part ($(1011{,}101)_2$ → "1 0 1 1 virgule 1 0 1 en base 2", $(243)_5$), 16 Go → "16 gigaoctets", 3,2 GHz, 100 Mbit/s. In an answer about logic gates, $\overline{A \cdot B}$ is read "non entre parenthèses A et B".

- Between the lines of a code block, the voice says « retour à la ligne » / "new line". Every sign of the code is said by its name.
- **Linux:** permissions digit by digit (`chmod 755` → « 7 5 5 », `-rw-r--r--` sign by sign), redirections (`2>/dev/null`), pipes, `$?`, `$#`, `$1`, `$(whoami)`, `if [ -f … ]; then … fi`, cron lines, `awk` and `sed` scripts.
- **Web pages:** HTML tags and attributes, the page's own text in its language, `<script>` and `<style>` inside a page, CSS units (« 1 pixel », « 2 pixels », « 1 F R »), `::before`, `!important`, `--variables`, and JavaScript (`===`, `=>`, `${…}`, `i--`).
- **Voice for code** (Settings): in a French answer, code is full of English words. *Mixed* (the default) has them said by an English voice (`getElementById`, `color`, `echo`), and the signs, French comments and French messages by the French voice. *One voice* reads everything in the answer's language. *English* reads the code entirely in English, and French comments and messages in French. *Hear a sample* plays a line of code with the setting you chose. On iPhone, an English voice of the same gender as the French one is preferred, unless you picked one in Settings.
- **Dictation** (Settings), for copying the answer by hand or typing code while you listen:
  - Everything is read slowly, in short groups cut at the logical steps (« si et seulement si », « implique »).
  - After each group there's a pause long enough to write it. A formula needs less time than a sentence of the same length.
  - On iPhone, *Time to write* gives more or less time.
  - Brackets are said where they open and close (« ouvrez le crochet … fermez la parenthèse »).
  - One press on your earbuds pauses if you need more time.
  - With *Read again at the end*, the answer is then read again at the normal pace, to check what you wrote.
  - In code, the voice also says:
    - the indentation (« indentation de 4 espaces ») and blank lines
    - capitals (« Code en minuscules, sauf si je dis majuscule »), after the name: `getElementById` → « get Element By I D, en un seul mot, avec E, B et I en majuscules »
    - names said in several pieces (`printf` → « print F, en un seul mot »)
    - where each string starts and ends (« ouvrez les guillemets … fermez les guillemets »)
    - each sign of an operator as it is typed (`!==` → « point d'exclamation double égal », `=>` → « égal supérieur »)
    - every chevron of HTML (`<p>` → « chevron ouvrant P chevron fermant »)
    - comment signs (« slash étoile … étoile slash », `<!--` → « chevron ouvrant point d'exclamation tiret tiret »)
    - the space of a command, where two spelled parts would run together (`cp a.txt` → « C P espace A point T X T »)
- **Choose the course before the photo** (above the photo button on iPhone, above the modes on the web): 14 courses, S3 (architecture, C, web, probability and statistics, Linux, UML, French) and S5 (compilers, Excel, Java, English, operations research, networks, UML and software engineering), or *All subjects*.
  - Each course has its own notation, methods and way of writing an answer (`src/js/courses.js`), and only the rules it needs are sent with the photo.
  - If you picked the wrong one, choose the right one and tap *Answer again*: the photo doesn't have to be taken again.
  - Excel, English and operations research are written from the usual programme of such courses for now.
- **Direct answers:** the formula, the values, the steps and the result of each question, as you would write them on paper, with no sentence about what is going to be done. *Explained* (next to the course) gives the same answer with the idea of each step in simple words.
- **Calculations that are run, not guessed** (iPhone): for architecture, probability, operations research and networks, Gemini can do the arithmetic in Python on Google's side before it writes the answer. If Google refuses that tool, the same question is asked without it.
- **Graphs and diagrams to draw:** when a question asks for one ("représenter graphiquement", "tracer", "dessiner l'arbre"), the answer says how to draw it, step by step, and shows the drawing under the words; the step being said is lit in it. Bar charts, histograms, distribution functions, densities with the area to shade, probability trees, Venn diagrams, box plots, linear programmes solved graphically, weighted graphs and networks, project graphs, Gantt charts, automata, syntax trees, branch-and-bound trees, timing diagrams and logic circuits. The AI only gives the data (a ```` ```graph ```` block); the app does the drawing (`src/js/graph.js`, `graph-draw.js`), so it always agrees with the numbers of the answer.
- **Long numbers:** 12 500 or 39 562 500 is said in short parts, with time to write each one, never as one fast word.
- **Proofs, solutions and lecture notes:** one step per line, with its reason in brackets where it needs one (« définition de l'inclusion »), in standard notation. Set theory and measure theory read correctly:
  - $\forall x\,[x \in A \setminus B \Rightarrow x \in C]$ → « pour tout x, x appartient à A privé de B implique x appartient à C »
  - $\mathcal{C}$ → « C rond »
  - $\mathcal{L}^*(A)$ → « L rond étoile de A »
  - $\mathcal{P}(E)$ → « l'ensemble des parties de E »
  - $A^c$ → « le complémentaire de A »
  - $\sum_{i \in \mathbb{N}}$ → « la somme sur i appartenant à N »
  - $(a_1, b_1) \times (a_2, b_2)$ → « l'intervalle ouvert … croix … »
- **Programming exercises and labs (TP):** for a sheet like "Écrire un programme en C qui…", "Créer une page HTML…" or a Linux lab, the AI gives the solution itself, not a lab report: every file complete as it must be saved, its name said first (`index.html`, `style.css`, `script.js`), or the commands one per line. *Explained* adds what each program does and an example run. Plain HTML, CSS and JavaScript; C with beginner instructions only; nothing left out.
- **Courses in French with English terms:** a French answer keeps the subject's technical and scientific terms in English (*thread*, *hardware*, *overriding*, *expected value*), written in italics, with the course's French term in brackets the first time (*inheritance* (héritage)). With the *Mixed* voice for code (the default), an English voice says them. A French-language course (vocabulary, grammar, writing) stays all in French.
- **Course rules** the AI follows:
  - **Java:** one file per public class, named after it, every import, how to compile and run (`javac *.java`), Swing windows written the way the course does (`implements ActionListener`).
  - **C:** pointers, strings with `fgets`, `%p` for addresses, `-lm` with `math.h`.
  - **Web:** the CSS where the sheet asks for it, `function () {}` as the course writes it, the page reproduced from a screenshot.
  - **Linux:** expected output when asked to comment, no root, wildcards told apart from regular expressions, scripts with how to run them.
  - **vi:** keys in words with their mode, never in a bash block.
  - **Number systems and logic:** the base always written; truth tables and Karnaugh maps as tables; circuits gate by gate.
  - **Questions about given code:** "what does it print", "find the errors": the exact output and each error with its line.
  - **Read as meant:** pen marks and ticks are left out, and so are line numbers and editor hints in code screenshots.
- **Keys, cases and permissions** are read so they can be typed: `Ctrl+D` → « Contrôle D », `<Esc>` → « Échap », `-E` → « tiret majuscule E » (not `-e`), `G` → « majuscule G », `5yy` → « 5 Y Y », `-rw-r--r--` → « tiret R W tiret … », `%Y` → « pourcent majuscule Y ».
- **Simple symbols** (*Symboles simples*, on the main page and in Settings; Siri or a shortcut: « Symboles simples avec Snap Aloud » turns it on or off): each maths sign is also described by its shape, so someone who has never seen it can write it: ∈ → « appartient à (signe E arrondi) », ∀ → « pour tout (signe A à l'envers) », ⇒ → « implique (double flèche vers la droite) », ∅ → « l'ensemble vide (un zéro barré) », σ → « la lettre grecque sigma », ℝ → « R double barre ». In dictation a sign and its shape are never cut apart.
- **Words not to write** (*Mots à ne pas écrire*, Settings): what a sign looks like (« signe C avec un trait dessous ») and the help of a dictation (« Fin du tableau ») only guide you, so they are said faster than what you write. At first *Faster*; also *Like the rest*, *Much faster* and *First time only* (each sign is described once per answer).
- **Formulas that look alike never sound the same:** in Dictation and with Simple symbols, the end of a root, an exponent, a subscript or a fraction is said (« la racine carrée de X plus 1, fin de la racine » is √(x + 1)), and so is a capital Greek letter (« delta majuscule »). In the normal reading there is a short pause instead: « la racine carrée de X, plus 1 » is √x + 1.
- **One answer per question:** an exercise with several questions is answered question by question, in the order and with the numbering of the sheet. Each one has its own heading (*Exercice 2, question 1 a)*), the steps, then a line *Réponse :*. The voice says the heading and leaves a short silence around it.
- **Formulas shown as formulas** (iPhone): the answer is written the way a textbook would be, with fractions, roots and matrices drawn, code in blocks, and the sentence being read highlighted. *Mots lus* shows the exact words of the voice instead (« X au carré »), and *Copier* copies the answer. A formula the AI wrongly writes as code is still drawn and read as a formula. No internet is needed for this.
- **Read again at the end** (Settings): when the answer ends, the voice says « Je relis » and reads it all again. Choose *Une fois* (the default), *En boucle* (until ■) or *Non*.

The voice follows the language of the answer itself, not your phone's. If you always want French, set Settings › Language to *Français*.

There are two ways to use it. They are the same app.

## 1. On claude.ai: nothing to set up

Open **https://claude.ai/artifact/AiP7VQTFKDTxwhUa5DnvRe** on your iPhone while signed in to claude.ai.
It asks Claude using your own Claude account, so there is no key and no website to host.
The first photo asks you to allow the page to use Claude and to send it images.

- On a computer in Chrome or Edge, it can read with the Claude voice. On iPhone it uses the iPhone's voice.
- Each photo counts towards your normal Claude usage limits.

## 2. As an iPhone app with Gemini: free key, about 5 minutes

The `dist` folder is a complete web app you can put on your Home Screen. It asks Google Gemini, using a free key.

**Get a free Gemini key** (no credit card):

1. Go to https://aistudio.google.com/apikey and sign in with a Google account.
2. Click **Create API key**, then copy it.
3. In the app, open **Settings** (the sliders icon), paste the key, and tap **Save**. Tap **Check key** to make sure it works: it sends one tiny request, and keeps the key if it works. "Works, but today's free requests are used up" also means the key is fine.

*Smart* asks Gemini Helium, 4 Hydrogen, then 3.8 Flash; *Fast* asks 3.5 Flash-Lite. Each model has its own free requests every day (Google shows how many in AI Studio). In the iPhone app, *Smart* also has a second model check each answer before it is read.
When *Smart* runs out, the app answers with *Fast* and says which model answered. Limits reset at midnight Pacific time.
The iPhone app starts on *Smart*, which gives the best answers but thinks longer; the web app starts on *Fast*. A model you chose yourself is kept.

**Put it online** (free, keeps working):

1. Go to https://app.netlify.com/drop.
2. Drag the **`dist`** folder from this project onto the page.
3. Sign up (free) when asked, so the site is kept. You get an address like `https://something.netlify.app`.
4. Open that address in **Safari** on your iPhone, tap **Share › Add to Home Screen**.
5. Open it from the Home Screen icon and paste your key in Settings. The Home Screen app keeps its own storage, separate from Safari, so the key goes in there.

To update the site later, drag the new `dist` folder onto your site's **Deploys** page on Netlify.

**Just to try it on your Wi-Fi** (no hosting): run `npm run serve` on the PC and open the `http://192.168.…:5173` address it prints on your iPhone.
If Windows asks about the firewall, allow Node.js on private networks.

## 3. The iPhone app: automatic and hands-free, with glasses or a camera

The `ios/` folder is a real iPhone app (Swift). It does what a web page can't:

- **Glasses mode (Ray-Ban Meta, Oakley Meta):** press the capture button on your glasses, and the photo goes straight to the app. Meta's developer kit delivers it instantly. The answer plays in the glasses' speakers.
  - Keep the app open: its screen stays on while Glasses mode runs, which is how Meta's kit works most reliably.
  - Folding the glasses or taking them off pauses it. It reconnects when you put them back on.
- **Listening mode, for other cameras:** each new photo that lands in your iPhone's Photos is answered automatically. That covers GoPro, DJI, Insta360 and any camera whose app saves to Photos.
  - *Where photos come from* (Options on the main page, and Settings) chooses which sources count, each with its own switch: photos you take with the iPhone's Camera app, smart glasses, other cameras, and *Received or saved photos*. The app tells them apart by the camera information stored in each photo.
  - *Received or saved photos* covers photos received in WhatsApp and most other apps, downloads and screenshots: they carry no camera information. It's **off** at first, so those are never answered unless you turn it on. A scanner's pictures usually count here too.
  - A photo someone sends that kept its camera information (AirDrop, some iMessages) counts as that camera's. With *Only recent photos* on, it's answered only if it was taken within the last minutes you set.
  - Ray-Ban photos only reach Photos when the glasses are folded or in their case, so use Glasses mode for them.
- **Headphones only:** answers are spoken only through Bluetooth (glasses, earbuds, speaker, car), CarPlay or wired earphones. Never through the iPhone's loudspeaker, and not through AirPlay speakers or a TV either.
  - If nothing is connected, the answer shows on screen and is read once headphones connect, within the time set in *Resume if back within* (60 minutes at first). The app stays awake that long so it notices them, even when Siri started it.
  - If they disconnect mid-answer (wired or Bluetooth), the reading **pauses** as soon as iOS reports it, which can take a fraction of a second, so the end of a word may still be heard. It pauses even when the iPhone speaker is allowed. Every sentence also checks again as it starts.
  - When they're back within that time, it **goes on by itself**, 1.5 seconds later and three words before the place where it stopped (a dictation group from its start), then reads what came in meanwhile. It's the same after Airplane Mode or Bluetooth was off: nothing has to be pressed, and the reading itself needs no internet. Turn off *Resume when headphones reconnect* to resume it yourself. Without headphones, ▶ won't resume it on the loudspeaker unless the speaker is allowed.
- **Taking photos with the iPhone:**
  - The **Take a photo** button always sends the photo straight to Gemini.
  - To also answer photos taken with the iPhone's own Camera app, turn on *Photos I take with the iPhone (Camera app)* under *Options › Where photos come from*, or in the introduction. It's off at first, so your personal photos aren't sent to Google by accident.
  - A Settings switch allows the iPhone speaker if you ever want it. Turning it back off stops any reading through the speaker immediately.
- **The first launch** goes one step at a time: your course, the free Gemini key (pasted and checked), which new photos to answer, and the sound. Each step can be left for later, and Settings › *Show the introduction again* brings it back. Listening is on as soon as the access to your photos is given.
- **The main page:** the answer first, with the course, the kind of answer and the photo buttons always at the bottom. What is set once and rarely touched (sources, waits, buttons, pause between words, connecting glasses) is folded under *Options*.
- **A new photo while an answer is being read:** by default it waits. The answer goes on, and the new photo is not sent to Gemini. The screen shows that it came in, and one press on your earbuds or ring answers it once the reading ends. Settings › *A new photo during an answer* can make it interrupt the answer, or be answered after it instead.
- **Photos taken one after another are answered together, with no button to press** (*Wait for more photos*, 20 seconds at first):
  - A new photo waits that long for others. Each photo taken before the time runs out joins it and starts the wait again.
  - Then they all go to Gemini as one question, in the order you took them, up to *Most photos in one question* (5 at first, up to 10). The voice says « Les 3 dernières photos » / "Last 3 photos" so you know how many.
  - One press on your earbuds or ring sends them right away instead of waiting. Two or three presses still answer your last 2 or 3 photos.
  - Set any number of seconds, or 0 to answer each photo on its own, at once.
  - With *Only recent photos* on, only photos taken in the last 5 minutes are answered automatically; *Recent: taken in the last* changes the minutes.
- **The last 2 or 3 photos together**, in one question, for example the two pages of an exercise sheet. Gemini gets them in the order you took them and answers them as one. Ways to send them:
  - press your earbuds or ring twice or three times;
  - touch and hold the clock button at the bottom of the screen;
  - ask Siri.
- **Earbud, ring and lock-screen buttons** (Settings › *Control with buttons*, on by default):

  | Presses | While an answer is read | When nothing is read |
  |---|---|---|
  | 1 | pause / resume | answer the newest photo (or read its answer again) |
  | 2 | answer the last 2 photos together | same |
  | 3 | answer the last 3 photos together | same |

  - **AirPods:** squeeze or tap once, twice or three times. iOS turns 2 and 3 squeezes into "next" and "previous", which the app counts as 2 and 3.
  - **Bluetooth ring or remote:** put it in its **music mode**. Its play/pause button counts presses; "next" counts 2 and "previous" 3.
  - **Lock screen:** the buttons there work too.
  - **Confirmation:** the voice says « Les 2 dernières photos » / "Last 2 photos" so you know the press was understood.
  - **Catch:** for the presses to reach Snap Aloud, iOS needs it to be the app playing audio, so music from other apps pauses while Listening or Glasses mode is on. Turn the setting off to keep your music, but then the buttons won't reach the app.
  - **Switching earbuds off:** a pause stops all sound, not just the voice, so the earbuds see the audio as paused and can be switched off. A press resumes the reading from the word where it stopped; iOS may put the app to sleep meanwhile, and the press wakes it.
    - While Listening is on and nothing is being read, Snap Aloud plays an inaudible sound to stay ready for new photos, so the earbuds stay busy. To switch them off then, stop Listening (or say "Stop listening with Snap Aloud"), or put them in their case.
    - If holding an earbud to switch it off sends "next" or "previous", set *2 presses* and *3 presses* to *Do nothing*, so that hold doesn't start an answer.
- **Go back or skip ahead in the reading:**
  - The ⟲ and ⟳ buttons next to play go back or skip ahead by 10 words at first (*Go back or ahead by*: any number). Each press goes further. With nothing being read, ⟲ reads the end of the last answer again.
  - The earbud, ring and volume buttons can do it too (next item).
- **Choose what each button does** (*Options › Quick settings* on the main page, and Settings › buttons):
  - *1 press*: pause / resume (as above), go back, or skip ahead. When one press goes back or ahead, presses are no longer added up: each press goes a little further.
  - *2 presses or "next"* and *3 presses or "previous"*: the last 2 or 3 photos (as above), pause / resume, go back, skip ahead, or do nothing. On earbuds whose long press sends "next" (such as TOZO), that long press can go back, or be ignored.
  - *Volume down / up while reading*: volume only (as before), go back, skip ahead or pause / resume. They act only while an answer is read or paused, and the volume then goes back to where it was. Earbuds whose single tap changes the volume work the same way.
  - Limits of the volume buttons: iOS has no button event, so the app watches the volume itself. At full volume "up" changes nothing, so after an action the volume stays one step below the top. They're noticed only while the app's audio is on (Listening, Glasses mode, or a reading). A paused reading plays no sound, so when the app isn't on screen iOS may put it to sleep after a few seconds. The volume buttons then no longer reach it: resume with the earbuds' play/pause, the lock screen or the app.
- **Any number you like:** the wait for more photos, the most photos in one question, the minutes that count as recent, how many words to go back, and how long a reading waits for headphones are typed in, or changed with − and +, in *Options › Quick settings* on the main page and in Settings › *Waits and amounts*.
- **Settings are kept:** every setting is saved on the iPhone as soon as you change it, and stays after you close the app or restart the phone. Only deleting the app erases them.
- **Siri, the Action Button or Back Tap:** "Answer my latest photo with Snap Aloud", "Answer my last two photos with Snap Aloud", "Answer my last three photos with Snap Aloud", "Start listening with Snap Aloud", "Go back with Snap Aloud", "Pause or resume Snap Aloud". In French: « Lis ma dernière photo avec Snap Aloud », « Réponds à mes deux dernières photos avec Snap Aloud », « Recule avec Snap Aloud ». In the Shortcuts app they're *Go back in the reading* and *Pause or resume the reading*, so Back Tap (Settings › Accessibility › Touch › Back Tap) can run them.
- **Same maths reading:** maths is read exactly like the web app, using the same code inside the app.

### Building it without a Mac

GitHub's free cloud Macs build it, using `.github/workflows/ios.yml`:

1. Create a free account at https://github.com and an empty **public** repository, for example `snap-aloud`. Public repositories get the cloud Mac for free; private ones only get about 190 minutes a month. Your Gemini key is never in the code.
2. Push this project to it. Each push builds the app, runs its tests on an iPhone simulator, and produces two apps under the run's **Artifacts** (Actions tab):
   - **SnapAloud.ipa**: the app.
   - **SnapAloud-WhatsApp.ipa**: the same, plus *Send the photos on WhatsApp* (below).

They are the same app for the iPhone, so installing one replaces the other and keeps your key and settings.

### Installing it with your free Apple ID (Windows)

1. Install **iTunes and iCloud from apple.com**, not the Microsoft Store versions. If you have the Store versions, uninstall them first.
2. Install **Sideloadly** (https://sideloadly.io).
3. Connect the iPhone with a cable and tap **Trust** on the phone.
4. Drag `SnapAloud.ipa` (or `SnapAloud-WhatsApp.ipa`) into Sideloadly, enter your Apple ID, and click **Start**.
5. On the iPhone:
   1. Settings › Privacy & Security › **Developer Mode**: turn it on and restart.
   2. Settings › General › **VPN & Device Management**: tap your Apple ID and choose **Trust**.
6. Open Snap Aloud and follow the introduction: your course, your free Gemini key, access to **all photos**, the sound. With Ray-Ban Meta glasses, then open *Options* and tap **Connect my glasses** (see below).

With a free Apple ID the app stops opening after **7 days**. Reinstall it the same way; your key and settings stay. Sideloadly can also re-sign it automatically every few days while your PC is on.

### Connecting the glasses (once)

1. In the **Meta AI** app, pair your glasses as usual.
2. Turn on **Developer Mode** for them: Settings › App Info › tap the app version 5 times › Developer Mode › Enable. After a glasses firmware update, turn it on again.
3. In Snap Aloud, tap **Connect my glasses**. The Meta AI app opens and asks you to allow Snap Aloud. Accept, and it returns to Snap Aloud.
4. Turn on **Glasses mode** and allow the camera when Meta AI asks. Then press the capture button on the glasses.

Meta's kit allows one such app per pair of glasses at a time. Meta's documents disagree on whether its photo feature fully works with a free Apple ID. If Glasses mode can't get photos, tell me what the app shows. The fallback is a paid Apple Developer account ($99/year).

### Sending the photos on WhatsApp (SnapAloud-WhatsApp.ipa)

When photos go to the AI, the iPhone's share sheet opens with them: tap your WhatsApp contact (or WhatsApp, then the contact), then **Send**. An iPhone app can't send a WhatsApp message by itself, so the last tap is always yours. If Snap Aloud isn't on screen, the sheet opens when you come back to it, within 10 minutes. A switch on the main page turns this off, and a button there sends the last photos at any time.

## Using it

- **Take a photo** opens the camera. The picture icon on its left lets you choose an existing photo.
- **Course** tells the AI which course the photo is from. The chips under it choose what to do: **Auto** (it decides), **Read** (reads the text exactly), **Solve**, **Explain**, **Describe**, or **Ask…** (type your own question first).
- On a computer, reading starts after the first sentence arrives. On a phone, tap ▶ to start it (see *Headphones* below). ▶ pauses and resumes, ■ stops, ↺ reads again, and **1×** changes the speed.
- **What is read** shows exactly what the voice says, with the current sentence highlighted.
- **Settings**: language (Auto, Français, English), Fast or Smart, voices, speed, automatic reading.

### iPhone tips

- **Headphones:** a web page can't tell whether headphones are connected, so on a phone the web versions (sections 1 and 2) never start reading by themselves. Connect your earbuds or glasses, then tap ▶. You can turn on *Read answers aloud automatically* in Settings if you always wear headphones. The iPhone app (section 3) checks this itself and only ever speaks through headphones.
- **Silent switch:** the app asks iOS to play like a media app, so you should hear it even in silent mode. If you hear nothing, check the volume and the silent switch.
- **"Tap to listen":** iPhones only allow a web page to speak after a tap. If that button appears, tap it once.
- **A natural voice (the biggest difference):** the voices that come with iOS are basic and sound robotic. Download a "Premium" voice (or else "Enhanced") for French and for English. They're free, and on Wi-Fi it takes a few minutes.
  - Where: Settings › Accessibility › Read & Speak › Voices on iOS 26, or Spoken Content on iOS 17–18. In French: Réglages › Accessibilité › Lire et énoncer › Voix, or Contenu énoncé.
  - The iPhone app uses the new voice at once on *Best available*. Its main screen says when only basic voices are installed, and its voice lists show each voice's quality.
  - It never picks the robotic voices: Eloquence (Eddy, Flo, Grandma…) and the old Mac voices (Fred, Ralph…).
- **Pause between words:** the iPhone app can wait after each word, from 0 to 5000 ms (1000 ms = 1 second), set on the main page or in Settings under *Speed*. Unlike the speed, it doesn't change how fast the words themselves are said. Each word is then spoken on its own, so sentences flow less, and the voice's own start-up time adds to the number. A comma or a full stop gets a longer pause. Some things stay together: punctuation with its word, the groups of a number (12 500), and *est* with the word after it. 0 reads normally.
- **English terms in French answers:** the iPhone app reads them with the French voice by default, so each sentence flows in one go. Settings › *English terms in French answers* › *English voice* gives them an English accent, but the voice then changes in the middle of the sentence.
- **Reading needs no internet:** the voices and the speech code run on the iPhone. The internet is only used to send the photo and receive the answer. Once the answer has arrived, it can be read, paused, rewound and read again without a connection.

## Privacy

There is no server. The photo goes straight from your phone to Gemini (Google) or to Claude (Anthropic).
The Gemini key stays on your phone. Google may use free-tier requests to improve its products. See Google's terms.

## For developers

```bash
npm install
npm run build     # dist/index.html (web app), artifact/snap-aloud.html (claude.ai page), the iPhone app's speech code and answer page
npm test          # unit tests: spoken maths, sentence splitting, Gemini client, translations
npm run e2e       # end-to-end in Chrome at iPhone size, Gemini and Claude simulated
node tools/e2e-answer.mjs   # the iPhone app's answer page, in Chrome: formulas, headings, highlighting
npm run serve     # serve dist/ on your local network
npm run guide     # PDF table: what you hear -> what to write (test-output/SnapAloud-guide.pdf)
node tools/icons.mjs   # redraw the app icons (needs Chrome or Edge)
```

| File | What it does |
|---|---|
| `src/js/speechmath.js`, `speech-locales.js` | LaTeX and Markdown to spoken English or French |
| `src/js/chunker.js` | Splits the streaming answer into sentences so reading starts early |
| `src/js/voice.js` | Reading aloud: the device's voices, or the Claude voice on claude.ai |
| `src/js/gemini.js` | Gemini API: streaming, error handling, Smart → Fast fallback |
| `src/js/claude.js` | Claude through claude.ai (no key) |
| `src/js/markdown.js` | Safe rendering of the answer with KaTeX |
| `src/js/mathfix.js` | Formulas the AI wrote as code, turned back into formulas |
| `src/js/answer-view.js`, `src/answer.css` | The answer page inside the iPhone app |
| `src/js/prompt.js` | What the AI is asked: one part per question, the steps, the course rules |
| `src/js/main.js` | The screen: camera, settings, states |
| `tools/build.mjs` | Builds both single-file pages |
