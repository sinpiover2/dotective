# Dotective: project record

Where the project stands, why it is the way it is, and what comes next. The [README](README.md) explains how to use and host the app.

*Last updated December 31, 2026*

## Status

| Part | State |
|---|---|
| [App](https://sinpiover2.github.io/dotective/) | Working. All 842 checks, tutorials included, passed on December 31, 2026, in Chrome on a computer. Not yet tried on an iPad or a school Chromebook. |
| Website: [Home](https://sinpiover2.github.io/dotective/home/), [Students](https://sinpiover2.github.io/dotective/students/), [Teachers](https://sinpiover2.github.io/dotective/teachers/) and [About](https://sinpiover2.github.io/dotective/about/), with a page for each video | Working. Every link shared before still works. Not yet tried on a Chromebook. |
| Tutorials: [basic moves](https://sinpiover2.github.io/dotective/?tutorial=moves), [your own data](https://sinpiover2.github.io/dotective/?tutorial=data), [compare two groups](https://sinpiover2.github.io/dotective/?tutorial=compare) and [the sampler](https://sinpiover2.github.io/dotective/?tutorial=sampler) | Working. 448 of 448 tutorial checks passed on December 31, 2026, in Chrome on a computer. Not yet tried on a Chromebook. |
| Quick Starts for teachers: [Teach with it tomorrow](https://sinpiover2.github.io/dotective/quick-starts/teach-with-it-tomorrow/) | The first one is posted. Not yet tried by a teacher. |
| Guided investigations, Summary Table and segmented bars | Working. Not yet tried by a teacher or a class. |
| Classroom use | Not yet tried with a class. |

## Next

- [ ] Open the app, the website and one video on a school Chromebook, to check that the school filter allows all three.
- [ ] On the same Chromebook, try Full screen, a student link with chosen tools, and all four tutorials.
- [ ] On a Chromebook and an iPad, try the Groups / Number line switch, Spread, and one guided investigation with a release code.
- [ ] Have a second teacher try the switch and Spread without an explanation, and note what they expect to happen.
- [ ] Decide whether to film any other videos again. Some still show Hats and Averages, which are now Hat, box and Center, but none gives a wrong direction.
- [ ] Decide whether a teacher's button should release a tool to every desk at once. It needs an outside service (Firebase).
- [ ] Save to Google Drive from a Chromebook, then open the file again.
- [ ] Have one busy teacher who has never seen Dotective try "Teach with it tomorrow," and note where they stop.
- [ ] Listen to all nine videos for mispronounced words, especially "Dotective," "Iapetus," "Konold," "casein," "Adelie" and "Gentoo."
- [ ] Improve "Could this penguin be real?" It is posted for now, and Jeff does not think it is quite right yet.
- [ ] Watch a few students use the basic moves tutorial without help, and note where they stop or misread a direction.
- [ ] Try the first lesson with a class and note what students do that we did not expect.

## Decisions to keep

- **Honor TinkerPlots.** The ideas come from TinkerPlots, by Clifford Konold and Craig D. Miller. Every page and video says so, and no TinkerPlots code or artwork is used.
- **Explore, then find the story, then ask "could it just be luck?"** The tool is for noticing first and inferring second.
- **Every dot stays somebody.** Dots move between pictures; they are never swapped for a finished graph.
- **Animation is part of the lesson,** above all in the sampler, where students follow one result from the device to the table to the plot.
- **Name an idea after students have seen it.** In "Is this coin fair?", the word *distribution* arrives only once the shape has built up.
- **Don't give the answer away in the question.** The coin replaced a guessed quiz, because "he guessed" already tells students it was luck.
- **Only data that is free to share** goes in this repository.
- **Teachers set the starting tools, students can add more.** Hiding a tool keeps the screen simple; it is not a lock. The list of tools must not cover the work.
- **Held tools are guidance, not security.** A guided investigation holds back the tools that would answer its question, and every route to the same answer. A student who wants around it can get around it, and the README says so.
- **One decision at a time for teachers.** Teachers choose what students should figure out for themselves, and Dotective chooses what to hold. The full list of tools stays behind Fine-tune.
- **Dots start in two groups, and students stack them.** The switch makes a number line easy to reach. Stacking stays the student's move, because dots that are hard to count give a reason to stack. This is our judgment. We found no study that compares it with stacking by itself.
- **Center and spread are separate, and a spread is drawn as a length.** Each measure of spread can be held back by itself, so that SD can wait until students have a reason for it.
- **Tutorials teach the tool's moves, not what the data say.** A step is done when the desk shows it, whichever way the student did it. Each tutorial ends with an open task. The sampler tutorial also ends by asking what a fair coin usually does in 10 flips, and which results would make students doubt a coin and how confident they would be. It names *distribution* only there, once they have built one, and it does not give the answers. The tutorial on comparing two groups has students draw their own lines around most of each group before they see a hat or an average, and asks what each one leaves out.
- **The selected window is dark, and only that one.** Every other title bar is light gray. This uses no color, because color belongs to the data.
- **The pointer is an arrow, not a hand.** A hand covers what students are pointing at. The move, resize and crosshair pointers stay.
- **Data entry is about things, not people.** The tutorial on entering data asks for things such as pencils or leaves, so that nobody types in facts about a classmate. Its example data are labeled as made up.
- **Four main pages, sorted by who is visiting.** Teachers should not have to scroll past what is meant for students. Each video has its own page, so that a teacher can send one without the rest.
- **No accounts, no student information.** Students save their own files where they choose.

## Names for the parts of the screen

- **Desk:** the space where the windows sit.
- **Toolbar:** the gray band at the top that holds the tools.

Use these names in tutorials and lessons.

## Changing things

- **After any change to the app,** raise the number in `CACHE` in `sw.js`, or returning students may keep the old version.
- **Run the checks before a change goes live.** There are 34 app checks, 27 saving checks, 448 tutorial checks, 24 checks of the Collect a statistic button, 34 checks of selection and the pointer, 91 of guided investigations, 35 of touch and dragging, 100 of the Summary Table and bars, and 49 of the axis switch and Spread. The scripts are in the private project files, not in this repository.
- **To change or add a tutorial,** edit `tour.js`. The notes at the top explain the parts of a step. The File menu lists every tutorial in that file.
- **To add a tool,** build it, then list it in `GROUPS` in `app.js`, so that it appears in the list of tools and its name works in student links. Add the name to the list in the README. If it can give away an answer, list its parts in `PARTS` in `policy.js`. A tutorial that needs a tool lists it in `tourNeeds` in `tour.js`.
- **The website** is `home`, `students`, `teachers` and `about`, each with one `index.html` to edit directly. They share `site.css`. The app keeps the main address, and its styles are in `style.css`. The menu is repeated on each page, so change it on all of them.
- **To add a video,** put the `.mp4` and a `.jpg` of the same name in `videos`, copy another video's folder there, change its words, and add a card to `students/index.html`. New data need a line on the About page.
- **To add a Quick Start,** give it a folder in `quick-starts`, put its video in `videos` (the offline copy skips that folder), and link to it at the top of the Teachers page.
- **Keep `videos/index.html`.** It sends links shared before the site was split, such as `videos/#video-5`, to their new pages.
- **Keep the old `data-bench` repository.** It forwards links made before the project was renamed.

## Log

Dates are Pacific time.

**December 31, 2026**
- Filmed "Is 1,000 pounds heavy?" again in the current app (1:41). The old one said to press Hats, a button that is now Hat, box. It now uses the Number line button. It also says 1,000 pounds is "close to the middle" of the herd, not "about average," because the number shown is the median. ([#16](https://github.com/sinpiover2/dotective/pull/16))
- Split the one long video page into Home, Students, Teachers and About, and gave each video a page of its own with its data and question. The app's address did not change, and links shared before go to the matching new page. The Teachers page adds links to five ready-made questions and a way to copy them, and explains guided investigations. The About page says which devices suit Dotective: a computer first, then a tablet held sideways. A phone suits the videos. Saving was tried on one iPad, where the file went to Downloads. Two videos and the tour carry a note about buttons renamed in #14. ([#15](https://github.com/sinpiover2/dotective/pull/15))
- Before the new pages went live, checked in Chrome's engine on Linux that every link works, that every old link lands in the right place, that all nine videos play, and the layout at three screen widths. (#15)
- Added a Groups / Number line switch beside each number axis. Before, reaching a number line took a long pull of a dot, seven presses of Separate, or a menu item that was hard to find. A number still starts in two groups, and the dots are never stacked for students. ([#14](https://github.com/sinpiover2/dotective/pull/14))
- Replaced the Averages and Hats buttons with Center, Spread, and Hat, box. Spread shows the range, IQR, MAD and SD on the plot with their numbers. Before, SD and MAD were kinds of hat and showed no number. Files that use those hats still open and still show them. The grouping was suggested by a reviewer who likes how CODAP groups its measures. (#14)
- The Ruler now names the mean absolute deviation once a student has built it. (#14)
- Added guided investigations. A teacher can show a tool, let students add it, or hold it until a release code is given. The teacher answers one question, "What should students figure out for themselves?", and Dotective chooses what to hold. No accounts and no server. (#14)
- Added a Summary Table and segmented bars (counts or 100%), linked to the dots, cards and case table. Choosing a part in one view chooses the same cases in all of them, and a sentence names the whole. (#14)
- Bringing in data now takes the place of the opening penguins if nobody has touched them. Undo brings them back. (#14)
- Fixed dragging. An interrupted drag now changes nothing and leaves no Undo step, a second finger can't take over a line, and a name can't be dropped on a plot hidden behind another window. (#14)
- Added touch ways to do what needed a keyboard or a mouse: choose several dots, set an axis from a menu, and catch a line with a finger. (#14)
- Made saving clearer. A download now says "Sent to Downloads," a damaged file leaves the open work alone, and the app says so when the browser cannot keep a backup. (#14)
- Fixed three smaller things: sorting or deleting cases keeps the right cases chosen and hidden, the averages and hat buttons no longer stay gray after a file is opened, and the toolbar stays in one row on a screen 1,240 pixels wide or more. (#14)
- Before #14 went live, all 842 checks passed in Chrome's engine on Linux, with touch imitated. The parts from December 30 were also tried briefly in WebKitGTK, which shares an engine with Safari but is not Safari. (#14)
- Added the first Quick Start for teachers, "Teach with it tomorrow," on its own page, with a link from the video page. It has a 1:37 video, a link that opens the activity, five steps for class and what to listen for. Students guess when Old Faithful will erupt next, look at a graph, and guess again. The app did not change. ([#13](https://github.com/sinpiover2/dotective/pull/13))
- Pulling a dot from the right side of a plot makes groups, not a number line, so the video and page say to start with a dot on the left. (#13)
- Before it went live, checked in Chrome on a computer that the video plays, that every link works, that the three moves give the graph shown, and the layout at three screen widths. (#13)

**December 30, 2026**
- Added two tutorials, "Your own data" (`?tutorial=data`, nine steps) and "Compare two groups" (`?tutorial=compare`, eight steps). Both are in the File menu and on the video page. The wording, steps and examples are our own, and each ends with a button that thanks TinkerPlots and names its makers. ([#12](https://github.com/sinpiover2/dotective/pull/12))
- "Compare two groups" uses crabs from Bare Cove and Cape Cod because the mean and the median disagree about which marsh has the bigger ones, so students have something to argue about. It may be hard for students who have not met both averages. (#12)
- Fixed typing in a table. Clicking another cell while typing now takes one click, not two, and an empty case no longer stays behind after Enter or Tab. On the cards, Enter now goes to the next value. (#12)
- Moving through a tutorial no longer marks a saved file as unsaved. (#12)
- Before #12 went live, all 34 app checks, 27 saving checks, 448 tutorial checks, 24 checks of the Collect button and 34 checks of selection passed, in Chrome on a computer.
- Added a sixth student video, "Could this penguin be real?" (5:55, grade 8 and up), to the video page. Students judge one penguin, invent their own, and predict how many of a machine's 100 penguins will be unlike any of the real ones. Then they see why the machine needs a branch for species. It ends by saying that the machine is better but not finished, because the real Gentoos slant upward and the invented ones do not. This is a first version, posted for now. ([#11](https://github.com/sinpiover2/dotective/pull/11))
- Added a lesson file for its "Your turn," with the penguin machine and the 274 real penguins side by side. Before it went live, checked in Chrome on a computer that the video plays, that the file opens and runs, that body mass and sex can be added by clicking, that every link works, and the layout at three screen widths. (#11)
- Added a fifth student video, "Could luck make this difference?" (4:58), to the video page. Students compare two groups of chicks, shuffle the feed labels 1,000 times, and see how often luck alone makes a gap as big as the real one. It names the *randomization test* only after students have seen one, and it says that "luck could" is not "luck did." ([#10](https://github.com/sinpiover2/dotective/pull/10))
- Added two lesson files for it, with the sampler ready to run: the chicks from the video, and a "Your turn" with a different feed. Building the sampler from nothing takes many steps and puts windows off the screen on a small laptop. Before it went live, checked that both videos play, that every link works, that both files open and shuffle, and the layout at three screen widths, in Chrome on a computer. (#10)
- Replaced the sound for one sentence in "How the parts fit together." The voice paused after the "D." in "Craig D. Miller." Nothing else in that video changed. (#10)

**December 28, 2026**
- Added a video for students, teachers and parents, "How the parts fit together" (4:05), to the video page, below the four student videos. It shows cards, attributes, collections, the table, plots, the key and the sampler, and says why each one matters. It uses the moons, bison, crabs and Old Faithful data and a made-up class. Checked that the video plays, and checked its links and the layout at three screen widths, in Chrome on a computer. ([#9](https://github.com/sinpiover2/dotective/pull/9))
- Added a Tutorials section to the video page, above the videos, with a button that opens each tutorial. It is also in the page's menu. Checked both buttons and the layout at three screen widths, in Chrome on a computer. ([#8](https://github.com/sinpiover2/dotective/pull/8))
- Made it clear which window is selected. It has a dark title bar and a thick border, and the others have light gray bars. Before, the last plot used looked selected too. ([#7](https://github.com/sinpiover2/dotective/pull/7))
- Pointing at a plot tool on the toolbar now puts a dashed outline around the plot it will change. It also works by keyboard, and with a tap on a touchscreen. (#7)
- Each title bar now has a small icon for its type, so a plot and a table with the same name can be told apart. (#7)
- Replaced the hand pointer with the arrow everywhere in the app. (#7)
- The tools no longer change a plot that is hidden, and the note below a plot no longer runs under the buttons. (#7)
- Before #7 went live, all 34 app checks, 27 saving checks, 159 tutorial checks, 24 checks of the Collect button and 34 new checks passed, in Chrome on a computer.
- Added a "Collect a statistic" button at the bottom right of any plot of a sampler's results. Before, it was only in the plot's Options menu, where it was hard to find. It is still there too. ([#6](https://github.com/sinpiover2/dotective/pull/6))
- The sampler tutorial now uses that button. After its ten steps, it asks two questions about the distribution, then has students investigate a chance question of their own, with three ideas for anyone who wants one. (#6)
- When Repeat changes in the sampler, the number line under the pile of collected results now changes to fit. (#6)
- Before #6 went live, all 34 app checks, 27 saving checks, 159 tutorial checks and 24 checks of the new button passed.
- Brought this record and the README up to date.
- Added two guided tutorials: the basic moves (`?tutorial=moves`, seven steps) and the sampler (`?tutorial=sampler`, ten steps). Each gives one direction at a time, and Next appears once the student has done it. Both are in the File menu. ([#4](https://github.com/sinpiover2/dotective/pull/4))
- Moving a dot now keeps the normal arrow pointer. The hand covered the dot. (#4)
- The speed slider beside RUN now also sets the pace of Collect while it shows results one at a time. (#4)
- Settled on *desk* and *toolbar* as the names for the two main parts of the screen. (#4)
- Fixed Undo right after switching to another activity. It could stop the toolbar and the Redo button from working. ([#3](https://github.com/sinpiover2/dotective/pull/3))
- Before #3 and #4, all 34 app checks and 27 saving checks passed. So did 142 checks of the tutorials and a new check of the Undo fix.

**December 26, 2026, evening**

A tester found the app tricky to navigate, which led to these changes.
- Put the tools in named groups that can be shown or hidden with More tools, which opens beside the desk and does not cover it. In a small window it opens above the desk. ([#2](https://github.com/sinpiover2/dotective/pull/2))
- A teacher can choose the starting tools and copy a student link that opens with them. Students can still turn on others. Saved files keep the choice too. (#2)
- Added a Full screen button. (#2)
- Made the side of a plot easier to hit: an attribute dropped within 70 pixels of the side axis now goes there (it was 34), so it no longer replaces the bottom attribute by surprise. ([#1](https://github.com/sinpiover2/dotective/pull/1))
- The next-card arrow now goes from the last card back to the first. It used to add a blank case. To add one, use Options > New case on the cards. (#1)
- All 34 app checks and 27 saving checks passed, along with 14 new checks of the two changes in #1.

**December 26, 2026**
- Renamed from Data Bench to Dotective, because other projects already used the first name. Old links and saved files still work.
- Remade the student videos with data that is free to share: moons, bison and fiddler crabs.
- Replaced the quiz video with "Is this coin fair?", which introduces *distribution*.
- Put up the public video page, with a button that opens each video's data in the app.

**December 25, 2026**
- First version of the app went online.
