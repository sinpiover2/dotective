# Dotective

*Find the story in the data.*

A TinkerPlots-style data and chance workspace that runs in Chrome. It is plain HTML, CSS and JavaScript: no server, no accounts, no build step.

Open it: https://sinpiover2.github.io/dotective/

The website: [Home](https://sinpiover2.github.io/dotective/home/), [Students](https://sinpiover2.github.io/dotective/students/), [Teachers](https://sinpiover2.github.io/dotective/teachers/) and [About](https://sinpiover2.github.io/dotective/about/)

Tutorials for students: [the basic moves](https://sinpiover2.github.io/dotective/?tutorial=moves), [your own data](https://sinpiover2.github.io/dotective/?tutorial=data), [compare two groups](https://sinpiover2.github.io/dotective/?tutorial=compare) and [the sampler](https://sinpiover2.github.io/dotective/?tutorial=sampler)

Quick Start for teachers: [Teach with it tomorrow](https://sinpiover2.github.io/dotective/quick-starts/teach-with-it-tomorrow/)

Project status, decisions and log: [PROJECT.md](PROJECT.md)

*Dot* + *detective*: every dot is a clue, and a hunch has to be backed up with evidence. Until December 2026 this project was called Data Bench. Files and lesson links made with that name still work.

## With gratitude to TinkerPlots
The heart of this tool comes from [TinkerPlots](https://www.tinkerplots.com), created by Clifford Konold and Craig D. Miller at the University of Massachusetts Amherst with support from the National Science Foundation. Separating, ordering and stacking icons until a graph appears, the hat plot, the color gradients and the sampler are their ideas, grounded in their research on how young people reason about data.

If your school has Macs or Windows computers, please consider the original. It does more, and buying it supports the people who keep it going.

Dotective was written independently for Chromebook classrooms. It is not affiliated with or endorsed by TinkerPlots or its publisher, Learn Troop, and contains none of their code or artwork.

## Put it on a website
Upload everything in this folder, keeping the names, to any web host. The address of `index.html` is the address of the app. It must be `https://` for offline use to work.

**GitHub Pages:** make a public repository, upload these files, then choose Settings > Pages > Deploy from a branch > main > / (root) > Save. The site appears at `https://YOURNAME.github.io/REPOSITORY/`.

## Give students a ready-made lesson
1. Set up the desk the way you want students to find it, then press Save.
2. Upload the saved `.json` file (or any `.csv`) to the `lessons` folder.
3. Share the link: `https://YOUR-SITE/?open=lessons/your-file.json`

Try it: `?open=lessons/example-class.csv`. The built-in samples have links too: `?sample=penguins`, `faithful`, `classd`, `dice`, `cats`.

## Choose which tools students start with
Press **More tools** (or **Tools** when all are showing), check the ones you want, then open **For teachers: student link** and copy the link. It adds `&tools=` and a list, such as `?sample=classd&tools=order,stack,counts`. The link opens the original activity, without changes made on your desk. To share a desk you have changed, save it and make a lesson link as described above. A link without a list shows every tool. A saved file keeps the tools that were showing. Students can always turn on others, so this is a starting point, not a lock.

The names are `separate`, `order`, `stack`, `counts`, `label`, `key`, `averages` (Center), `spread`, `hats` (Hat, box), `dividers`, `reference`, `ruler`, `line`, `meter`, `cards`, `table`, `plot`, `sampler`, `slider`, `text`, `summary` and `bars`.

## Groups or a number line
A number dropped on an axis starts in two groups. The switch beside that axis, **Groups | Number line**, spreads the dots along a number line in one press, and goes back to the same groups. Each axis has its own switch. In a small plot it shows only the other choice. Pulling a dot still works too. Dotective does not stack the dots by itself, because that step is the student's.

## Center, Spread, and Hat and box plots
- **Center** marks the median, the mean, the mode or the midrange.
- **Spread** draws the range, the interquartile range (IQR), the mean absolute deviation (MAD) or the standard deviation (SD) as a bar above the dots. The heavy part of the bar is as long as the number. The MAD and SD bars start at the mean, because both describe distance from it. SD divides by one less than the number of cases.
- **Hat, box** draws a hat plot or a box plot, with no numbers.

Students can also build the MAD: choose **Ruler ▾**, measure every case from the mean, report the mean, and ignore direction. Dotective names the MAD once the number is there.

In student links, `averages` still means Center and `hats` still means Hat, box, so older links work. They do not show Spread unless `spread` is added.

## Guided investigations
A guided investigation can hold a tool back until you release it. Students cannot turn a held tool on.

1. Set up the desk, then choose **File > For teachers: guided investigation…**
2. Answer one question: *What should students figure out for themselves?* Dotective then holds only the tools that would answer it. The choices are how to organize the data, which group has the bigger share, where a line belongs, what is typical or how spread out, what chance will do, or nothing.
3. Press **Preview as a student** to try it. **Back to my desk** returns you to your own work, unchanged.
4. Share it with **Save student activity…** (a file, for your own data) or **Copy student link** (for a built-in sample or a lesson file).
5. In class, press **Release codes…** and put one on the projector. Students press the investigation's name at the top of their screen and type the code. The codes follow a teaching order, such as counts, then bars, then percents. Codes work without the internet, and nothing about a student is sent anywhere.

**Fine-tune** lists every tool, for a teacher who wants to set them one by one: *show now*, *student can add*, or *hold for later*. You can skip it.

Holding a tool covers the other ways to its answer too: menus, formulas, collected statistics, hints and spoken labels. When a tool is released, students' work stays as it was. Lines, choices and windows do not move.

This guides a class. It is not security. A student who opens a saved file in a text editor, or who starts an ordinary desk, can get around it. Student links and files made before this feature work as they did.

## Summary Table and segmented bars
**Summary** makes a two-way table of counts, or of percents of each row, each column or everything. **Bars** makes one bar for each group, divided by a second attribute, on a 100% scale or a scale of counts. Each has a slot for an attribute: drag a name there, or press the slot and choose. **Use this plot's groups** fills them in from a plot.

The table, the bars, the dots, the cards and the case table show the same cases. Choose a cell, a segment or a dot in one and it is chosen in all of them. A dashed outline marks the rest of the whole, and a sentence says the fraction, such as "Cracked: 6 of 8 Large shells = 75.0%". **Switch groups** changes what one whole bar stands for. **Transpose** turns the table and keeps the whole the same. Hidden cases, and cases missing one of the two values, are left out of the count, and a note says how many. Percents round half up from the exact counts.

To have sentences say "shells" or "students," type the word in Options > Each case is one, on any window of that collection.

## Guided tutorials
`?tutorial=moves` opens a short tutorial on the basic moves. `?tutorial=data` has students start with a question about things around them, then name attributes, type in cases, add a unit, check for mistakes and save. It asks for things and not facts about people. `?tutorial=compare` has students compare the crabs from two marshes. They mark where most of each group is by eye before they turn on hats, the mean and the median. `?tutorial=sampler` opens one on the sampler: students make a coin, run it, keep one number from each run and watch those numbers pile up. It ends with two questions about that distribution and an investigation of the student's own. All four are also in the File menu. Directions sit in their own row above the desk, and **Next** appears when the desk shows that the step is done, whichever way the student did it. **Show me** points to the place, and **Do it for me** does the step. A student can go back or leave at any time and keep the work.

A tutorial can see that a dot moved. It cannot see what a student understood, so the tutorials teach the tool's moves. Questions about what the data say are left for students to think over or discuss, and the tutorials do not give answers to them. The steps are in `tour.js`.

## More room on the screen
**Full screen** hides the browser's own bars. The same button, or Esc, brings them back. In Chrome, installing the page as an app also gives it a window without tabs or an address bar, if the school allows it.

## Where student work lives
Wherever the student chooses. The first **Save** asks for a name, then opens Chrome's own "choose where to save" window. On a Chromebook that window can include Google Drive. After that, **Save** (or Ctrl+S) updates the same file. **File > Save a copy** picks a new place, and **File > Open** brings work back.

If the browser or the school does not allow choosing a place, the file goes to Downloads instead.

Dotective also keeps a backup in that browser for each lesson link. When a student comes back to a link, it asks whether to continue or start over. A shared or wiped Chromebook will not keep this backup, so students should still press Save.

Student work and data go only where the student saves them. The page does fetch its font from jsDelivr, a public file host; if a school filter blocks that, the app uses the Chromebook's own font and works the same.

## Animation
Motion is part of the lesson. On the slower speeds the sampler shows each choice being made: the balls tumble, the spinner spins, the value rises into its heading, and the finished case joins the table and the plot. Move the speed slider at any time, even during a run. Press Esc to stop.

**Collect a statistic** is at the bottom right of a plot of the sampler's results, and in that plot's Options. It keeps one number from each run. **Collect** then repeats the run and keeps a result from each one. It shows the first few one at a time, at the speed set on the slider, and then does the rest quickly. Press Collect again to stop.

For slow-motion plots, choose Options > Slow-motion animation on any plot. If a Chromebook is set to reduce motion (an accessibility setting), Dotective shows results without the movement.

## Hidden devices and the lock
Hide a sampler's devices, then lock it with a password, and students can run it without seeing inside. The lock stops ordinary clicking. It is not real security: someone who opens the saved file in a text editor could still read the contents. There is no way to recover a forgotten password, so keep an unlocked copy.

## Files
`core.js` data, statistics, formulas · `plot.js` plots · `sampler.js` chance devices · `app.js` windows, toolbar, files · `hands.js` dragging by mouse, finger or pencil · `policy.js` what an investigation holds · `teach.js` the teacher's plan, preview and codes · `compare.js` Summary Table and segmented bars · `tour.js` tutorials · `go.js` starts the app · `data.js` sample data · `sw.js` offline copy. When you change a file, raise the number in `CACHE` in `sw.js`.

Sample data: Palmer Penguins (Horst, Hill and Gorman, 2020, CC0) and R's Old Faithful data. The class data are made up. The Schibsted Grotesk font has its own license, in FONT-LICENSE.txt.

## Data used in the videos

- `lessons/twenty-moons.csv`: NASA/JPL Solar System Dynamics, https://ssd.jpl.nasa.gov/sats/phys_par/
- `lessons/bison-herd.csv`: J. Blair, Konza Prairie bison herd information, Konza Prairie LTER, Environmental Data Initiative, https://doi.org/10.6073/pasta/9c641b35695abc5889edd64c3950517f
- `lessons/fiddler-crabs.csv`, and two of its marshes in the tutorial on comparing groups: D. Johnson, 2019, Fiddler crab body size in salt marshes from Florida to Massachusetts, Environmental Data Initiative, https://doi.org/10.6073/pasta/4c27d2e778d3325d3830a5142e3839bb
- `lessons/chicks-linseed-soybean.json` and `lessons/chicks-linseed-casein.json`: the `chickwts` data set in R, from an experiment reported in *Biometrics*, 1948. Each file opens with a sampler ready to shuffle the feed labels.
- `lessons/penguin-machine.json`: the 274 measured Adelie and Gentoo penguins from Palmer Penguins (Horst, Hill and Gorman, 2020, CC0), collected by Kristen Gorman and the Palmer Station, Antarctica LTER. It opens with a sampler ready to invent 100 more.
