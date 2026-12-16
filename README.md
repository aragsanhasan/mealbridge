# MealBridge

Get surplus food to people before it spoils.

## Problem
Restaurants and households throw away edible food because nobody knows it is available in time.

## What makes it smart
Ranks donations by how soon they expire and how many people they can feed.

## Run
```
npm start
```
Open http://localhost:3000. No dependencies to install (Node 20+).

```
npm test
```

## Structure
- `src/server` – HTTP API, validation, JSON storage
- `src/shared` – domain logic (the part worth showing judges)
- `src/client` – single-page UI

## API
| Method | Path | Does |
| --- | --- | --- |
| GET | /api/meta | field definitions |
| GET | /api/items | list with scores |
| POST | /api/items | create |
| PUT | /api/items/:id | update |
| DELETE | /api/items/:id | remove |
| GET | /api/insights | summary |

## Demo limits
No login or access control, so run it locally. Sample data is made up.

## Ideas to build next
- Map view of pickup points
- Volunteer claim and delivery flow
- SMS alerts for urgent food
