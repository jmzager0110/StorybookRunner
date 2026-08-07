# Storybook Runner
## Table of Contents
1. [Overview](#overview)
2. [Installation](#installation)
3. [How To](#use)
## Overview
[Storybook](https://storybook.js.org/) has a native characteristic of having an index with notes what pages are testable & which are just documentation. Testing Storybook effectively means you need to know how to render the story under test in isolation. Additionally, some teams will not devote specific tickets or workflows when adding, removing, or updating stories within this library; Since it is intended to be a source of truth from stakeholders, designers, developers, & testers, Storybook is a vital item to add to your testing scope. 
### The Runner
This project uses the native index to spawn visual tests against prior baseilnes to find any defects, as well as note new stories, generate their baselines, & note where stories were removed. Not only is this intended as a visual test suite, it should also aide in documenting a source of truth style library for your entire team.
## Installation
### Terminal Commands
```
npm i
```
That should resolve any dependency issues. Full list:
```
npm install -D @playwright/test@latest
npx playwright install --with-deps
npm install dotenv
npm install cross-env
```

## Use
### Scripts
In package.json, you'll see three scripts, a base test, "all" & one to update snapshots. On each deploy - BTW [check out how to set up a webhook](https://jmzager.netlify.app/blog/blog-post-webook) - you should update snapshots, but fron the overview, your inventory log should update you on new stories added. When you run the base script, it runs on Chromium only, which should be the standard. Should be. If you set up your Playwright config with more borwser & device options, the all option will test in each option you included so you can see how the story renders in each.