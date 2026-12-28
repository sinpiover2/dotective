# Dotective: project record

Where the project stands, why it is the way it is, and what comes next. The [README](README.md) explains how to use and host the app.

*Last updated December 28, 2026*

## Status

| Part | State |
|---|---|
| [App](https://sinpiover2.github.io/dotective/) | Working. 34 of 34 app checks and 27 of 27 saving checks passed on December 28, 2026, in Chrome on a computer. |
| [Video page](https://sinpiover2.github.io/dotective/videos/) | Working. Four student videos and a tour for adults. |
| Classroom use | Not yet tried with a class. |

## Next

- [ ] Open the app and the video page on a school Chromebook, to check that the school filter allows both.
- [ ] Save to Google Drive from a Chromebook, then open the file again.
- [ ] Listen to all five videos for mispronounced words, especially "Dotective" and "Iapetus."
- [ ] Try the first lesson with a class and note what students do that we did not expect.

## Decisions to keep

- **Honor TinkerPlots.** The ideas come from TinkerPlots, by Clifford Konold and Craig D. Miller. Every page and video says so, and no TinkerPlots code or artwork is used.
- **Explore, then find the story, then ask "could it just be luck?"** The tool is for noticing first and inferring second.
- **Every dot stays somebody.** Dots move between pictures; they are never swapped for a finished graph.
- **Animation is part of the lesson,** above all in the sampler, where students follow one result from the device to the table to the plot.
- **Name an idea after students have seen it.** In "Is this coin fair?", the word *distribution* arrives only once the shape has built up.
- **Don't give the answer away in the question.** The coin replaced a guessed quiz, because "he guessed" already tells students it was luck.
- **Only data that is free to share** goes in this repository.
- **Teachers set the starting tools, students can add more.** Hiding a tool keeps the screen simple; it is not a lock.
- **Tutorials teach the tool's moves, not what the data say.** A step is done when the desk shows it, whichever way the student did it. Each tutorial ends with an open task.
- **No accounts, no student information.** Students save their own files where they choose.

## Names for the parts of the screen

- **Desk:** the space where the windows sit.
- **Toolbar:** the gray band at the top that holds the tools.

Use these names in tutorials and lessons.

## Changing things

- **After any change to the app,** raise the number in `CACHE` in `sw.js`, or returning students may keep the old version.
- **The video page** is `videos/index.html`. Edit it directly.
- **Keep the old `data-bench` repository.** It forwards links made before the project was renamed.

## Log

**December 28, 2026**
- Added two guided tutorials: the basic moves (`?tutorial=moves`) and the sampler (`?tutorial=sampler`). Each gives one direction at a time, and Next appears once the student has done it. Both are in the File menu. Not yet tried with a class or on a Chromebook.
- Moving a dot now keeps the normal arrow pointer. The hand covered the dot.
- The speed slider beside RUN now also sets the pace of Collect.
- All 34 app checks and 27 saving checks passed, along with 142 checks of the tutorials.
- Fixed Undo right after switching to another activity. It could stop the toolbar and the Redo button from working.
- All 34 app checks and 27 saving checks passed, along with a new check of this fix.

**December 27, 2026**
- Put the tools in named groups that can be shown or hidden with More tools, which opens beside the desk and does not cover it. In a small window it opens above the desk.
- A teacher can choose the starting tools and copy a student link that opens with them. Students can still turn on others. Saved files keep the choice too.
- Added a Full screen button.
- Made the side of a plot easier to hit: an attribute dropped within 70 pixels of the side axis now goes there (it was 34), so it no longer replaces the bottom attribute by surprise.
- The next-card arrow now goes from the last card back to the first. It used to add a blank case. To add one, use Options > New case on the cards.
- All 34 app checks and 27 saving checks passed, along with 14 new checks of these two changes.

**December 26, 2026**
- Renamed from Data Bench to Dotective, because other projects already used the first name. Old links and saved files still work.
- Remade the student videos with data that is free to share: moons, bison and fiddler crabs.
- Replaced the quiz video with "Is this coin fair?", which introduces *distribution*.
- Put up the public video page, with a button that opens each video's data in the app.

**December 25, 2026**
- First version of the app went online.
