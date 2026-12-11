# DealerAuto

A web app for a car dealership: it keeps track of the cars in stock and shows at a glance which ones are still available and which are sold. Meant for the dealership's sales agents.

## Data model
| Field | Type | Notes |
| ----------- | ------------ | ------------------------------------ |
|Car Name| text | required, max 100 chars |
| Sold | boolean | toggled from the list, default false |
| Feul | fixed values | Gas, Diesel, Electric |
| Body Type | relation | SUV, Sedan, Hatchback |
| User | relation | the sales agent who owns the listing |

Sample data used across all stages:
1. Dacia Duster 2021, available, Diesel (SUV)
2. Volkswagen Golf 2019, sold, Gas (Hatchback)
3. Tesla Model 3 2022, available, Electric (Sedan)
## How to run
Open `index.html` in a browser. No build step, no server.

## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Claude | Generating initial README structure. |

Details per stage: see the ai-log/ folder.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [ ] Stage 3: Vite and React project

## Verification table

| ID    | Requirement                                           | Where (permalink)                                                                                                | How to check          |
| ----- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------- |
| S1-R1 | README: description, fields, sample data, how to run  | [README.md](https://github.com/fabix29/DealerAuto/blob/15ae86093a2db49c735ef6f04d4f59ddef034636/README.md?plain=1#L1-L30)                                            | read                  |
| S1-R2 | AI usage section                                      | [README.md](https://github.com/fabix29/DealerAuto/blob/15ae86093a2db49c735ef6f04d4f59ddef034636/README.md?plain=1#L1-L30)                                            | read                  |
| S1-R3 | AI log for stage 1                                    | [ai-log/etapa-01.md](https://github.com/fabix29/DealerAuto/blob/15ae86093a2db49c735ef6f04d4f59ddef034636/ai-log/etapa-01.md?plain=1#L1-L27)                          | read                  |
| S1-R4 | header, form (text + select), 3 cards with own data   | [index.html#L10-L59](https://github.com/fabix29/DealerAuto/blob/15ae86093a2db49c735ef6f04d4f59ddef034636/index.html#L10-L59)                          | open the page         |
| S1-R5 | finished card looks different                         | [style.css#L202-L207](https://github.com/fabix29/DealerAuto/blob/7d319b0a4a10aa0e3aaf4dfcea743796a0daf8b4/style.css#L202-L207) (.done)                | look at the card      |
| S1-R6 | 2 columns on desktop, 1 under 700px                   | [style.css#L85-L93](https://github.com/fabix29/DealerAuto/blob/15ae86093a2db49c735ef6f04d4f59ddef034636/style.css#L85-L93), [#L224-L226](https://github.com/fabix29/DealerAuto/blob/15ae86093a2db49c735ef6f04d4f59ddef034636/style.css#L224-L226) (@media) | resize < 700px |
| S1-R7 | visible focus, readable dark theme                    | [style.css#L24-L38](https://github.com/fabix29/DealerAuto/blob/15ae86093a2db49c735ef6f04d4f59ddef034636/style.css#L24-L38), [#L218-L221](https://github.com/fabix29/DealerAuto/blob/15ae86093a2db49c735ef6f04d4f59ddef034636/style.css#L218-L221) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed                               | link to the commit: https://github.com/fabix29/DealerAuto/commits/main/<commit>                                             | commit history        |

## Stage 2: data logic
Plain JavaScript, no DOM. `delaer.js` holds the array and the functions
that read and change it. Results are printed in the browser console (F12).

## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Claude | Drafting the HTML/CSS (stage 1) and the JavaScript functions (stage 2). |

Details per stage: see the ai-log/ folder.

# Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [ ] Stage 3: Vite and React project

## Verification table: Stage 2
 
| ID | Requirement | Where (permalink) | How to check |
| -- | ----------- | ----------------- | ------------ |
| S2-R1 | JS file linked, logs on page load | [index.html#L64](https://github.com/fabix29/DealerAuto/blob/84d1fb4611fb984187fbe3502325a880e5642271/index.html#L64) (script) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [delaer.js#L5-L12](https://github.com/fabix29/DealerAuto/blob/84d1fb4611fb984187fbe3502325a880e5642271/dealer.js#L5-L12) | read |
| S2-R3 | list, count, search, add, toggle, delete | [dealer.js#L15-L58](https://github.com/fabix29/DealerAuto/blob/84d1fb4611fb984187fbe3502325a880e5642271/dealer.js#L15-L58) (functions), [dealer.js#L61-L76](https://github.com/fabix29/DealerAuto/blob/84d1fb4611fb984187fbe3502325a880e5642271/dealer.js#L61-L76) (tests) | console output |
| S2-R4 | add rejects empty name and invalid tag | [dealer.js#L34-L46](https://github.com/fabix29/DealerAuto/blob/84d1fb4611fb984187fbe3502325a880e5642271/dealer.js#L34-L46) (checks) | last 2 console lines |
| S2-R5 | original array unchanged after add | [dealer.js#L69](https://github.com/fabix29/DealerAuto/blob/84d1fb4611fb984187fbe3502325a880e5642271/dealer.js#L69) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md](https://github.com/fabix29/DealerAuto/blob/main/README.md), [ai-log/etapa-02.md](https://github.com/fabix29/DealerAuto/blob/main/ai-log/etapa-02.md) | read |
| S2-R7 | commit "Stage 2" pushed | [commit](https://github.com/fabix29/DealerAuto/commits/main/) | commit history |

## Stage 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2
moved into the main component; the list is still printed raw.
The static pages from stages 1 and 2 are kept in `mockup/`.
## How to run
```
cd frontend
npm install
npm run dev
```
Then open the address printed in the terminal (http://localhost:5173).
## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Claude | Generate the checktable |
 
Details per stage: see the ai-log/ folder.
 
## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [ ] Stage 4: components built from data

## Verification table: Stage 3

| ID | Requirement | Where (permalink) | How to check |
| -- | ----------- | ----------------- | ------------ |
| S3-R1 | npm run dev starts without errors | [frontend/package.json](https://github.com/fabix29/DealerAuto/blob/main/frontend/package.json) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [frontend/src/App.jsx#L8-L18](https://github.com/fabix29/DealerAuto/blob/0a11ed539a5bc4ebc0584e96fc5facd8f24ae6c8/frontend/src/App.jsx#L8-L18) | edit data, save |
| S3-R3 | data from README, not from the example | [frontend/src/App.jsx#L1-L5](https://github.com/fabix29/DealerAuto/blob/0a11ed539a5bc4ebc0584e96fc5facd8f24ae6c8/frontend/src/App.jsx#L1-L5) | compare with README |
| S3-R4 | stage 1 styles reused | [frontend/src/App.css](https://github.com/fabix29/DealerAuto/blob/main/frontend/src/App.css) | look at the page |
| S3-R5 | node_modules ignored, build passes | [frontend/.gitignore](https://github.com/fabix29/DealerAuto/blob/main/frontend/.gitignore) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md](https://github.com/fabix29/DealerAuto/blob/main/README.md), [ai-log/etapa-03.md](https://github.com/fabix29/DealerAuto/blob/main/ai-log/etapa-03.md) | read |
| S3-R7 | commit "Stage 3" pushed | [commit](https://github.com/fabix29/DealerAuto/commits/main/) | commit history |

## Stage 4: components
The list is rendered from the data, through two components:
- `CarList` receives the whole array and renders one card per item
- `CarCard` receives a single item through props and displays it
## How to run
```
cd frontend
npm install
npm run dev
```
Then open the address printed in the terminal (http://localhost:5173).
## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Claude | Generating initial README structure; drafting the HTML/CSS (stage 1), the JavaScript functions (stage 2) and the React files (stages 3 and 4). |
 
Details per stage: see the ai-log/ folder.
 
## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [ ] Stage 5: local state and events

## Verification table: Stage 4

| ID | Requirement | Where (permalink) | How to check |
| -- | ----------- | ----------------- | ------------ |
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](https://github.com/fabix29/DealerAuto/tree/main/frontend/src/components) | open folder |
| S4-R2 | card receives data through props | [CarCard.jsx#L4-L16](https://github.com/fabix29/DealerAuto/blob/107603ed2e807654666b9b11e2daa09d78130c79/frontend/src/components/CarCard.jsx#L4-L16) | read |
| S4-R3 | map + key={id}, no console warnings | [CarList.jsx#L10-L12](https://github.com/fabix29/DealerAuto/blob/107603ed2e807654666b9b11e2daa09d78130c79/frontend/src/components/CarList.jsx#L10-L12) | F12, Console |
| S4-R4 | message for empty list | [CarList.jsx#L4-L6](https://github.com/fabix29/DealerAuto/blob/107603ed2e807654666b9b11e2daa09d78130c79/frontend/src/components/CarList.jsx#L4-L6) | set array to [] |
| S4-R5 | state changes the card look | [CarCard.jsx#L6](https://github.com/fabix29/DealerAuto/blob/107603ed2e807654666b9b11e2daa09d78130c79/frontend/src/components/CarCard.jsx#L6) | toggle a sold flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](https://github.com/fabix29/DealerAuto/blob/main/README.md), [ai-log/etapa-04.md](https://github.com/fabix29/DealerAuto/blob/main/ai-log/etapa-04.md) | read |
| S4-R7 | commit "Stage 4" pushed | [commit](https://github.com/fabix29/DealerAuto/commits/main/) | commit history |

## Stage 5: local state and events
The list lives in React state. Marking cars as sold and deleting them work from the page,
and the counters in the header follow automatically. A button in the
header switches between light and dark mode. Changes are lost on refresh,
which is what stage 6 and stage 10 fix.
## How to run
```
cd frontend
npm install
npm run dev
```
Then open the address printed in the terminal (http://localhost:5173).
## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Claude | Generating initial README structure; drafting the HTML/CSS (stage 1), the JavaScript functions (stage 2) and the React files (stages 3, 4 and 5). |
 
Details per stage: see the ai-log/ folder.
 
## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [ ] Stage 6: loading data from a mock API

## Verification table: Stage 5

| ID | Requirement | Where (permalink) | How to check |
| -- | ----------- | ----------------- | ------------ |
| S5-R1 | list kept in useState, in App | [App.jsx#L19](https://github.com/fabix29/DealerAuto/blob/1a48e66ea8df5f0a70997f1782897755f205b33f/frontend/src/App.jsx#L19) | read |
| S5-R2 | toggling changes state and card look | [App.jsx#L22-L27](https://github.com/fabix29/DealerAuto/blob/1a48e66ea8df5f0a70997f1782897755f205b33f/frontend/src/App.jsx#L22-L27), [CarCard.jsx#L6-L11](https://github.com/fabix29/DealerAuto/blob/1a48e66ea8df5f0a70997f1782897755f205b33f/frontend/src/components/CarCard.jsx#L6-L11) | click a checkbox |
| S5-R3 | delete removes the item | [App.jsx#L29-L31](https://github.com/fabix29/DealerAuto/blob/1a48e66ea8df5f0a70997f1782897755f205b33f/frontend/src/App.jsx#L29-L31), [CarCard.jsx#L22-L28](https://github.com/fabix29/DealerAuto/blob/1a48e66ea8df5f0a70997f1782897755f205b33f/frontend/src/components/CarCard.jsx#L22-L28) | click Delete |
| S5-R4 | header counter derived, not in state | [App.jsx#L40-L41](https://github.com/fabix29/DealerAuto/blob/1a48e66ea8df5f0a70997f1782897755f205b33f/frontend/src/App.jsx#L40-L41) | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [App.jsx#L22-L31](https://github.com/fabix29/DealerAuto/blob/1a48e66ea8df5f0a70997f1782897755f205b33f/frontend/src/App.jsx#L22-L31) | read |
| S5-R6 | light / dark toggle: state + data-theme on html | [App.jsx#L33-L39](https://github.com/fabix29/DealerAuto/blob/1a48e66ea8df5f0a70997f1782897755f205b33f/frontend/src/App.jsx#L33-L39), [App.jsx#L46-L52](https://github.com/fabix29/DealerAuto/blob/1a48e66ea8df5f0a70997f1782897755f205b33f/frontend/src/App.jsx#L46-L52), [App.css#L25-L59](https://github.com/fabix29/DealerAuto/blob/1a48e66ea8df5f0a70997f1782897755f205b33f/frontend/src/App.css#L25-L59), [App.css#L278-L296](https://github.com/fabix29/DealerAuto/blob/1a48e66ea8df5f0a70997f1782897755f205b33f/frontend/src/App.css#L278-L296) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md](https://github.com/fabix29/DealerAuto/blob/main/README.md), [ai-log/etapa-05.md](https://github.com/fabix29/DealerAuto/blob/main/ai-log/etapa-05.md) | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [commit](https://github.com/fabix29/DealerAuto/commits/main/) | commit history |

## Stage 6: data from a mock API
The list is served by json-server from `frontend/db.json` (five cars). The app fetches it on load
and shows a loading state and an error state. Checking and deleting are still local for now.
## How to run
Two terminals, both in `frontend/`:
```
npm install
npm run api   # terminal 1, http://localhost:3001
npm run dev   # terminal 2, http://localhost:5173
```
Then open the address printed in the terminal (http://localhost:5173).
## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Claude | Generating initial README structure; drafting the HTML/CSS (stage 1), the JavaScript functions (stage 2) and the React files (stages 3 to 6). |
 
Details per stage: see the ai-log/ folder.
 
## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [ ] Stage 7: form and validationnpm run api

## Verification table: Stage 6

| ID | Requirement | Where (permalink) | How to check |
| -- | ----------- | ----------------- | ------------ |
| S6-R1 | npm run api starts, route shows JSON | [frontend/package.json](https://github.com/fabix29/DealerAuto/blob/2bde757037119999b197210b8196b7bf01050782/frontend/package.json#L11) (the `api` script), [frontend/db.json](https://github.com/fabix29/DealerAuto/blob/main/frontend/db.json) | open localhost:3001/cars |
| S6-R2 | data no longer in React code | [App.jsx#L13](https://github.com/fabix29/DealerAuto/blob/2bde757037119999b197210b8196b7bf01050782/frontend/src/App.jsx#L13) (useState([])) | read |
| S6-R3 | loading message while waiting | [App.jsx#L80](https://github.com/fabix29/DealerAuto/blob/2bde757037119999b197210b8196b7bf01050782/frontend/src/App.jsx#L80) | --delay 4000 |
| S6-R4 | error message when API is down | [App.jsx#L81-L86](https://github.com/fabix29/DealerAuto/blob/2bde757037119999b197210b8196b7bf01050782/frontend/src/App.jsx#L81-L86) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [api.js#L2-L10](https://github.com/fabix29/DealerAuto/blob/2bde757037119999b197210b8196b7bf01050782/frontend/src/api.js#L2-L10), [.env.example](https://github.com/fabix29/DealerAuto/blob/main/frontend/.env.example) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md](https://github.com/fabix29/DealerAuto/blob/main/README.md), [ai-log/etapa-06.md](https://github.com/fabix29/DealerAuto/blob/main/ai-log/etapa-06.md) | read |
| S6-R7 | commit "Stage 6" pushed | [commit](https://github.com/fabix29/DealerAuto/commits/main/) | commit history |

## Stage 7: form and validation
Cars can be added from the page. The form is controlled and validated,
and every change (add, mark as sold, delete) goes to the API before it shows up
in the list. The file `tw.json` and the `data-testid` attributes are used for the automatic check.
## How to run
Two terminals, both in `frontend/`:
```
npm install
npm run api   # terminal 1, http://localhost:3001
npm run dev   # terminal 2, http://localhost:5173
```
Then open the address printed in the terminal (http://localhost:5173).
## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Claude | Generating initial README structure; drafting the HTML/CSS (stage 1), the JavaScript functions (stage 2) and the React files (stages 3 to 7). |
 
Details per stage: see the ai-log/ folder.
 
## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [ ] Stage 8: routing and detail page

## Verification table: Stage 7

| ID | Requirement | Where (permalink) | How to check |
| -- | ----------- | ----------------- | ------------ |
| S7-R1 | controlled form: value + onChange on every field | [CarForm.jsx#L55-L80](https://github.com/fabix29/DealerAuto/blob/a53efce90505b917f7f246ec6a7ec4d675f6094d/frontend/src/components/CarForm.jsx#L55-L80) | read |
| S7-R2 | empty title shows an error, nothing is sent | [CarForm.jsx#L17-L33](https://github.com/fabix29/DealerAuto/blob/a53efce90505b917f7f246ec6a7ec4d675f6094d/frontend/src/components/CarForm.jsx#L17-L33) (validate) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx#L45-L48](https://github.com/fabix29/DealerAuto/blob/a53efce90505b917f7f246ec6a7ec4d675f6094d/frontend/src/App.jsx#L45-L48) (handleAdd), [api.js#L21-L23](https://github.com/fabix29/DealerAuto/blob/a53efce90505b917f7f246ec6a7ec4d675f6094d/frontend/src/api.js#L21-L23) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx#L50-L69](https://github.com/fabix29/DealerAuto/blob/a53efce90505b917f7f246ec6a7ec4d675f6094d/frontend/src/App.jsx#L50-L69) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [CarForm.jsx#L26-L46](https://github.com/fabix29/DealerAuto/blob/a53efce90505b917f7f246ec6a7ec4d675f6094d/frontend/src/components/CarForm.jsx#L26-L46), [CarForm.jsx#L86](https://github.com/fabix29/DealerAuto/blob/a53efce90505b917f7f246ec6a7ec4d675f6094d/frontend/src/components/CarForm.jsx#L86) | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](https://github.com/fabix29/DealerAuto/blob/main/tw.json), [CarCard.jsx#L6-L36](https://github.com/fabix29/DealerAuto/blob/a53efce90505b917f7f246ec6a7ec4d675f6094d/frontend/src/components/CarCard.jsx#L6-L36) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md](https://github.com/fabix29/DealerAuto/blob/main/README.md), [ai-log/etapa-07.md](https://github.com/fabix29/DealerAuto/blob/main/ai-log/etapa-07.md) | read |
| S7-R8 | commit "Stage 7" pushed | [commit](https://github.com/fabix29/DealerAuto/commits/main/) | commit history |

## Stage 8: routing and detail page
Three pages behind React Router: the list, a detail page at `/cars/:id`,
and an about page, plus a 404 page. Component styles moved to CSS Modules.
The detail page also shows the body type of the car.
## How to run
Two terminals, both in `frontend/`:
```
npm install
npm run api   # terminal 1, http://localhost:3001
npm run dev   # terminal 2, http://localhost:5173
```
Then open the address printed in the terminal (http://localhost:5173).
## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Claude | Generating initial README structure; drafting the HTML/CSS (stage 1), the JavaScript functions (stage 2) and the React files (stages 3 to 8). |
 
Details per stage: see the ai-log/ folder.
 
## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [ ] Stage 9: own backend with Express

## Verification table: Stage 8

| ID | Requirement | Where (permalink) | How to check |
| -- | ----------- | ----------------- | ------------ |
| S8-R1 | header navigation changes page without reload | [App.jsx#L11-L18](https://github.com/fabix29/DealerAuto/blob/2b14dcf72a58f7652ad59096aeef698ec6c5fff5/frontend/src/App.jsx#L11-L18), [Layout.jsx#L38-L45](https://github.com/fabix29/DealerAuto/blob/2b14dcf72a58f7652ad59096aeef698ec6c5fff5/frontend/src/components/Layout.jsx#L38-L45) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [CarCard.jsx#L22-L28](https://github.com/fabix29/DealerAuto/blob/2b14dcf72a58f7652ad59096aeef698ec6c5fff5/frontend/src/components/CarCard.jsx#L22-L28), [CarDetailPage.jsx](https://github.com/fabix29/DealerAuto/blob/main/frontend/src/pages/CarDetailPage.jsx) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [CarDetailPage.jsx#L8-L34](https://github.com/fabix29/DealerAuto/blob/2b14dcf72a58f7652ad59096aeef698ec6c5fff5/frontend/src/pages/CarDetailPage.jsx#L8-L34), [CarDetailPage.jsx#L44-L55](https://github.com/fabix29/DealerAuto/blob/2b14dcf72a58f7652ad59096aeef698ec6c5fff5/frontend/src/pages/CarDetailPage.jsx#L44-L55) | refresh /cars/1, open /cars/999 |
| S8-R4 | unknown URL shows the app 404 page | [App.jsx#L16](https://github.com/fabix29/DealerAuto/blob/2b14dcf72a58f7652ad59096aeef698ec6c5fff5/frontend/src/App.jsx#L16) (path="*"), [NotFoundPage.jsx](https://github.com/fabix29/DealerAuto/blob/main/frontend/src/pages/NotFoundPage.jsx) | open /something |
| S8-R5 | each component has its .module.css; index.css only shared styles | [src/components](https://github.com/fabix29/DealerAuto/tree/main/frontend/src/components), [src/pages](https://github.com/fabix29/DealerAuto/tree/main/frontend/src/pages), [index.css](https://github.com/fabix29/DealerAuto/blob/main/frontend/src/index.css) | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /<resource>/:id | [Layout.jsx#L38](https://github.com/fabix29/DealerAuto/blob/2b14dcf72a58f7652ad59096aeef698ec6c5fff5/frontend/src/components/Layout.jsx#L38), [CarCard.jsx#L10-L40](https://github.com/fabix29/DealerAuto/blob/2b14dcf72a58f7652ad59096aeef698ec6c5fff5/frontend/src/components/CarCard.jsx#L10-L40), [CarDetailPage.jsx#L58-L62](https://github.com/fabix29/DealerAuto/blob/2b14dcf72a58f7652ad59096aeef698ec6c5fff5/frontend/src/pages/CarDetailPage.jsx#L58-L62), [NotFoundPage.jsx#L5](https://github.com/fabix29/DealerAuto/blob/2b14dcf72a58f7652ad59096aeef698ec6c5fff5/frontend/src/pages/NotFoundPage.jsx#L5) | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md](https://github.com/fabix29/DealerAuto/blob/main/README.md), [ai-log/etapa-08.md](https://github.com/fabix29/DealerAuto/blob/main/ai-log/etapa-08.md) | read |
| S8-R8 | commit "Stage 8" pushed | [commit](https://github.com/fabix29/DealerAuto/commits/main/) | commit history |

## Stage 9: own backend
json-server is gone. The API is an Express server in `backend/`, with REST
routes, server side validation and CORS. Data is still kept in memory and
resets on restart.
 
Routes: `GET /cars`, `GET /cars/:id`, `POST /cars`, `PATCH /cars/:id`, `DELETE /cars/:id`
and `GET /health`. Errors have the form `{ "error": "..." }`. Quick check with curl (Git Bash):
```
curl -s -w ' -> %{http_code}\n' http://localhost:3001/cars
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/cars -H "Content-Type: application/json" -d '{"title":"From curl","fuel":"diesel"}'
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/cars -H "Content-Type: application/json" -d '{"title":""}'
curl -s -w ' -> %{http_code}\n' http://localhost:3001/cars/999
curl -s -w ' -> %{http_code}\n' -X DELETE http://localhost:3001/cars/6
```
## How to run
```
cd backend && npm install && npm run dev    # terminal 1, port 3001
cd frontend && npm install && npm run dev   # terminal 2, port 5173
```
Copy `backend/.env.example` to `backend/.env` if you want other values for the port or for CORS.
## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Claude | Generating initial README structure; drafting the HTML/CSS (stage 1), the JavaScript functions (stage 2) and the React files (stages 3 to 8), the Express backend (stage 9). |
 
Details per stage: see the ai-log/ folder.
 
## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [ ] Stage 10: MariaDB and full CRUD

## Verification table: Stage 9

| ID | Requirement | Where (permalink) | How to check |
| -- | ----------- | ----------------- | ------------ |
| S9-R1 | npm run dev in backend/ starts the API on 3001 | [backend/package.json](https://github.com/fabix29/DealerAuto/blob/main/backend/package.json), [server.js](https://github.com/fabix29/DealerAuto/blob/main/backend/src/server.js), [app.js#L14-L16](https://github.com/fabix29/DealerAuto/blob/a0a9a37567622d983d01f74f72e68423b4771bfd/backend/src/app.js#L14-L16) (/health) | run it, open /health |
| S9-R2 | all five routes answer with the right codes | [routes/cars.js#L30-L71](https://github.com/fabix29/DealerAuto/blob/a0a9a37567622d983d01f74f72e68423b4771bfd/backend/src/routes/cars.js#L30-L71) | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [validation.js#L8-L51](https://github.com/fabix29/DealerAuto/blob/a0a9a37567622d983d01f74f72e68423b4771bfd/backend/src/validation.js#L8-L51), [routes/cars.js#L43-L47](https://github.com/fabix29/DealerAuto/blob/a0a9a37567622d983d01f74f72e68423b4771bfd/backend/src/routes/cars.js#L43-L47) | POST with empty title |
| S9-R4 | React app works with json-server removed | [frontend/package.json](https://github.com/fabix29/DealerAuto/blob/main/frontend/package.json), [api.js#L10-L14](https://github.com/fabix29/DealerAuto/blob/a0a9a37567622d983d01f74f72e68423b4771bfd/frontend/src/api.js#L10-L14) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [app.js#L7-L9](https://github.com/fabix29/DealerAuto/blob/a0a9a37567622d983d01f74f72e68423b4771bfd/backend/src/app.js#L7-L9) (cors) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md](https://github.com/fabix29/DealerAuto/blob/main/README.md), [ai-log/etapa-09.md](https://github.com/fabix29/DealerAuto/blob/main/ai-log/etapa-09.md) | read |
| S9-R7 | commit "Stage 9" pushed | [commit](https://github.com/fabix29/DealerAuto/commits/main/) | commit history |

## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables (`users`, `body_types`, `cars`), with foreign keys,
parameterized queries and a JOIN that brings the body type name with every
car. Editing and deleting are done on the detail page.
 
The fixed values of the fuel are the same in `database/schema.sql` (ENUM), `backend/src/validation.js`
and `frontend/src/constants.js`: `gas`, `diesel`, `electric`.
## How to run
```
cp .env.example .env                  # then change the passwords
docker compose up -d                  # the database, port 3306
cd backend && cp .env.example .env    # the same values as in the root .env
cd backend && npm install && npm run dev    # terminal 1, port 3001
cd frontend && npm install && npm run dev   # terminal 2, port 5173
```
Reset the database to the test data: `docker compose down -v`, then `docker compose up -d`.
## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Claude | Generating initial README structure; drafting the HTML/CSS (stage 1), the JavaScript functions (stage 2) and the React files (stages 3 to 8), the Express backend (stage 9), the SQL schema and the database code (stage 10). |
 
Details per stage: see the ai-log/ folder.
 
## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [ ] Stage 11: authentication with JWT

## Verification table: Stage 10

| ID | Requirement | Where (permalink) | How to check |
| -- | ----------- | ----------------- | ------------ |
| S10-R1 | three tables with primary and foreign keys | [database/schema.sql#L17-L43](https://github.com/fabix29/DealerAuto/blob/ccfaf540173bd187c13a02ab947724ffd57d2349/database/schema.sql#L17-L43) | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml#L17-L21](https://github.com/fabix29/DealerAuto/blob/ccfaf540173bd187c13a02ab947724ffd57d2349/docker-compose.yml#L17-L21) (volume) | restart, refresh |
| S10-R3 | list shows the body type name via JOIN | [routes/cars.js#L11-L16](https://github.com/fabix29/DealerAuto/blob/ccfaf540173bd187c13a02ab947724ffd57d2349/backend/src/routes/cars.js#L11-L16) (SELECT_CAR) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [CarDetailPage.jsx#L42-L56](https://github.com/fabix29/DealerAuto/blob/ccfaf540173bd187c13a02ab947724ffd57d2349/frontend/src/pages/CarDetailPage.jsx#L42-L56), [CarDetailPage.jsx#L85-L144](https://github.com/fabix29/DealerAuto/blob/ccfaf540173bd187c13a02ab947724ffd57d2349/frontend/src/pages/CarDetailPage.jsx#L85-L144) | try each |
| S10-R5 | no SQL built from client values | [routes/cars.js#L24-L109](https://github.com/fabix29/DealerAuto/blob/ccfaf540173bd187c13a02ab947724ffd57d2349/backend/src/routes/cars.js#L24-L109) (all queries use ?) | search for ${ in queries |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore](https://github.com/fabix29/DealerAuto/blob/main/.gitignore), [backend/.env.example](https://github.com/fabix29/DealerAuto/blob/main/backend/.env.example), [docker-compose.yml#L13-L14](https://github.com/fabix29/DealerAuto/blob/ccfaf540173bd187c13a02ab947724ffd57d2349/docker-compose.yml#L13-L14) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml](https://github.com/fabix29/DealerAuto/blob/main/docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md](https://github.com/fabix29/DealerAuto/blob/main/README.md), [ai-log/etapa-10.md](https://github.com/fabix29/DealerAuto/blob/main/ai-log/etapa-10.md) | read |
| S10-R9 | commit "Stage 10" pushed | [commit](https://github.com/fabix29/DealerAuto/commits/main/) | commit history |

## Stage 11: authentication
Register and login with hashed passwords (bcrypt) and JWT. Every car belongs to a
user, and the user id always comes from the token, never from the request
body. Demo accounts: `ana@dealerauto.local` and `bogdan@dealerauto.local`,
password `parola123`.
 
The routes `POST /auth/register` (fields `nume`, `email`, `parola`), `POST /auth/login`
(`email`, `parola`) and `GET /auth/me` are public or need a token, and everything under
`/cars` needs `Authorization: Bearer <token>`. The token is kept in `localStorage`
(simple, but any script in the page could read it; real apps prefer httpOnly cookies).
## How to run
```
cp .env.example .env                  # then change the passwords
docker compose up -d                  # the database, port 3306
cd backend && cp .env.example .env    # the same DB values as in the root .env, and a real JWT_SECRET
cd backend && npm install && npm run dev    # terminal 1, port 3001
cd frontend && npm install && npm run dev   # terminal 2, port 5173
```
Generate the secret for `backend/.env` (at least 32 characters):
`node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.
 
Reset the database to the test data (also needed when `schema.sql` changes):
`docker compose down -v`, then `docker compose up -d`.
 
## AI usage
| Tool | Used for |
| -------------- | ----------------------------------------- |
| Claude | Generating initial README structure; drafting the HTML/CSS (stage 1), the JavaScript functions (stage 2) and the React files (stages 3 to 8), the Express backend (stage 9), the SQL schema and the database code (stage 10), the authentication code (stage 11). |
 
Details per stage: see the ai-log/ folder.
 
## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose

## Verification table: Stage 11

| ID | Requirement | Where (permalink) | How to check |
| -- | ----------- | ----------------- | ------------ |
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [routes/auth.js#L26-L54](https://github.com/fabix29/DealerAuto/blob/eed373973c6cd8b2b865b40317925a3a9c91f3ed/backend/src/routes/auth.js#L26-L54) | SELECT parola_hash FROM users |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [routes/auth.js#L56-L74](https://github.com/fabix29/DealerAuto/blob/eed373973c6cd8b2b865b40317925a3a9c91f3ed/backend/src/routes/auth.js#L56-L74) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [app.js#L23-L24](https://github.com/fabix29/DealerAuto/blob/eed373973c6cd8b2b865b40317925a3a9c91f3ed/backend/src/app.js#L23-L24), [middleware/auth.js#L1-L20](https://github.com/fabix29/DealerAuto/blob/eed373973c6cd8b2b865b40317925a3a9c91f3ed/backend/src/middleware/auth.js#L1-L20) | curl without header |
| S11-R4 | two users see different lists | [routes/cars.js#L46-L53](https://github.com/fabix29/DealerAuto/blob/eed373973c6cd8b2b865b40317925a3a9c91f3ed/backend/src/routes/cars.js#L46-L53) (req.user.id), [database/schema.sql#L49-L61](https://github.com/fabix29/DealerAuto/blob/eed373973c6cd8b2b865b40317925a3a9c91f3ed/database/schema.sql#L49-L61) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [routes/cars.js#L31-L43](https://github.com/fabix29/DealerAuto/blob/eed373973c6cd8b2b865b40317925a3a9c91f3ed/backend/src/routes/cars.js#L31-L43) (loadCar) | curl with Ana's token on Bogdan's id |
| S11-R6 | user_id comes only from req.user.id | [routes/cars.js#L7-L8](https://github.com/fabix29/DealerAuto/blob/eed373973c6cd8b2b865b40317925a3a9c91f3ed/backend/src/routes/cars.js#L7-L8), [routes/cars.js](https://github.com/fabix29/DealerAuto/blob/main/backend/src/routes/cars.js) | search for DEMO_USER_ID, req.body.user_id |
| S11-R7 | refresh keeps the session, logout closes it | [AuthContext.jsx#L7-L44](https://github.com/fabix29/DealerAuto/blob/eed373973c6cd8b2b865b40317925a3a9c91f3ed/frontend/src/auth/AuthContext.jsx#L7-L44) | refresh, then Log out |
| S11-R8 | README Stage 11 section + AI log | [README.md](https://github.com/fabix29/DealerAuto/blob/main/README.md), [ai-log/etapa-11.md](https://github.com/fabix29/DealerAuto/blob/main/ai-log/etapa-11.md) | read |
| S11-R9 | commit "Stage 11" pushed | [commit](https://github.com/fabix29/DealerAuto/commits/main/) | commit history |