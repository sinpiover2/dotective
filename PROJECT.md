# Dotective: project record

Where the project stands, why it is the way it is, and what comes next. The [README](README.md) explains how to use and host the app.

*Last updated December 31, 2026*

## Status

| Part | State |
|---|---|
| [App](https://sinpiover2.github.io/dotective/) | Working. 34 of 34 app checks and 27 of 27 saving checks passed on December 30, 2026, in Chrome on a computer. |
| [Video page](https://sinpiover2.github.io/dotective/videos/) | Working. Links to all four tutorials, six student videos, a video on how the parts fit together, and a tour for adults. |
| Tutorials: [basic moves](https://sinpiover2.github.io/dotective/?tutorial=moves), [your own data](https://sinpiover2.github.io/dotective/?tutorial=data), [compare two groups](https://sinpiover2.github.io/dotective/?tutorial=compare) and [the sampler](https://sinpiover2.github.io/dotective/?tutorial=sampler) | Working. 448 of 448 tutorial checks passed on December 30, 2026, in Chrome on a computer. Not yet tried on a Chromebook. |
| Quick Starts for teachers: [Teach with it tomorrow](https://sinpiover2.github.io/dotective/quick-starts/teach-with-it-tomorrow/) | The first one is posted. Not yet tried by a teacher. |
| Classroom use | Not yet tried with a class. |

## Next

- [ ] Open the app and the video page on a school Chromebook, to check that the school filter allows both.
- [ ] On the same Chromebook, try Full screen, a student link with chosen tools, and all four tutorials.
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
- **Tutorials teach the tool's moves, not what the data say.** A step is done when the desk shows it, whichever way the student did it. Each tutorial ends with an open task. The sampler tutorial also ends by asking what a fair coin usually does in 10 flips, and which results would make students doubt a coin and how confident they would be. It names *distribution* only there, once they have built one, and it does not give the answers. The tutorial on comparing two groups has students draw their own lines around most of each group before they see a hat or an average, and asks what each one leaves out.
- **The selected window is dark, and only that one.** Every other title bar is light gray. This uses no color, because color belongs to the data.
- **The pointer is an arrow, not a hand.** A hand covers what students are pointing at. The move, resize and crosshair pointers stay.
- **Data entry is about things, not people.** The tutorial on entering data asks for things such as pencils or leaves, so that nobody types in facts about a classmate. Its example data are labeled as made up.
- **No accounts, no student information.** Students save their own files where they choose.

## Names for the parts of the screen

- **Desk:** the space where the windows sit.
- **Toolbar:** the gray band at the top that holds the tools.

Use these names in tutorials and lessons.

## Changing things

- **After any change to the app,** raise the number in `CACHE` in `sw.js`, or returning students may keep the old version.
- **Run the checks before a change goes live.** There are 34 app checks, 27 saving checks, 448 tutorial checks, 24 checks of the Collect a statistic button, and 34 checks of selection and the pointer. The scripts are in the private project files, not in this repository.
- **To change or add a tutorial,** edit `tour.js`. The notes at the top explain the parts of a step. The File menu lists every tutorial in that file.
- **To add a tool,** build it, then list it in `GROUPS` in `app.js`, so that it appears in the list of tools and its name works in student links. Add the name to the list in the README.
- **The video page** is `videos/index.html`. Edit it directly.
- **To add a Quick Start,** give it a folder in `quick-starts`, put its video in `videos` (the offline copy skips that folder), and link to it under "For teachers and families" on the video page.
- **Keep the old `data-bench` repository.** It forwards links made before the project was renamed.

## Log

Dates are Pacific time.

**December 31, 2026**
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
