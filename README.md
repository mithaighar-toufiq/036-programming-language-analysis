# #036 Programming Language Analysis — Intermediate

An offline analysis dashboard over an embedded sample dataset of 14 programming languages.

## Features
- Search, paradigm filter, typing filter, minimum-salary filter and 5 sort orders
- Live computed statistics: count, median and mean salary, most popular, highest paid
- Pearson correlation between popularity index and salary, recalculated per filter, with a plain-language insight
- Popularity bar chart that rescales to the filtered set
- Save/favourite languages, persisted in `localStorage`
- Empty states and invalid-input handling (negative salary)

## How to run
Open `index.html` in any browser. Works from `file://`, fully offline, no build step.

## Tech
Single self-contained HTML file, inline CSS/JS, inline SVG logo, `localStorage` only. No CDN, no APIs, no external assets.

## Honest limits
- The dataset is a **sample**: popularity, salary and job-posting figures are illustrative values embedded in the file, not live market data. Do not quote them as real statistics.
- Correlation over 14 sample rows proves nothing about the real job market; the UI says so.
- Favourites live only in this browser's local storage.

Built by MITHAIGHAR TOUFIQ
