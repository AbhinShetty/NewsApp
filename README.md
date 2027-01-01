# News Now

A news reader built with React. It shows the top headlines by category, loads more stories as you scroll, and has a dark mode.

![News Now home page](docs/home.png)

| Dark mode | On a phone |
| --- | --- |
| <img src="docs/dark-mode.png" alt="Dark mode" width="520"> | <img src="docs/phone.png" alt="Phone layout" width="200"> |

*The pictures above use the sample headlines in `src/sampleOutput.json` (from August 2023), with plain colour blocks in place of the news photos.*

## Features

- Seven categories: business, entertainment, general, health, science, sports and technology. The menu highlights the one you are on
- Infinite scroll: the next page of stories loads when you reach the bottom
- Dark mode switch
- Works on phones (the menu folds into a button)
- If NewsAPI cannot be reached, or refuses the request, you get a clear message instead of a blank page
- Stories open in a new tab, and a placeholder picture is shown when a story has no photo

## Run it on your computer

You need Node.js 18 or newer and a free NewsAPI key ([get one here](https://newsapi.org/register)).

```bash
git clone https://github.com/AbhinShetty/NewsApp.git
cd NewsApp
npm install
cp .env.example .env     # then open .env and paste your key after REACT_APP_NEWS_API=
npm start                # opens http://localhost:3000
```

Your key stays in `.env`, which is in `.gitignore`, so it is never committed.

## Good to know about the free NewsAPI plan

- **It only works on localhost.** The free plan does not allow requests from a website on the internet, so this app cannot be hosted with the free key. That is why there is no live demo link. To host it you would need a paid plan, or a tiny server in the middle that holds the key.
- **100 requests per day**, and stories are delayed by 24 hours. Reloading the page a lot uses them up, and in development React calls twice on purpose.
- The key is sent from the browser, so anyone can see it in the network tab. That is fine for a free key, but never put a paid key in a front-end app.

See the [NewsAPI pricing page](https://newsapi.org/pricing) for the current rules.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Runs the app in development |
| `npm test` | Runs the tests (8 tests, no internet or key needed, NewsAPI is faked) |
| `npm run build` | Makes the production files in `build/` |

## Built with

React 18, React Router 6, Bootstrap 5, `react-infinite-scroll-component`, `react-top-loading-bar`, and the [NewsAPI](https://newsapi.org) top-headlines endpoint. Created with Create React App.

## Project structure

```
public/
  news-placeholder.svg   picture shown when a story has no photo
src/
  App.js                 routes, dark mode, loading bar
  categories.js          the list of categories (menu and routes use it)
  components/
    NavBar.js            menu and dark mode switch
    News.js              loads stories from NewsAPI, infinite scroll, error message
    NewsItem.js          one story card
    Spinner.js           loading picture
  sampleOutput.json      example NewsAPI answer, used by the tests
docs/                    screenshots
```

## Ideas for later

- Search box and a country picker
- A small server in front of NewsAPI, so the key stays private and the app can be hosted
- Save stories to read later
