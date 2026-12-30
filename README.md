# Employee Management Dashboard

## Run locally

```sh
npm install
npm start
```

`npm start` runs Angular on port 4200 and JSON Server on port 3000. The API exposes employees, projects, tasks, attendance, departments, and notifications. Dashboard changes made through the UI are written to `db.json` and shared with the visible panels immediately.

The initial `db.json` was seeded from the six JSON files in `public/data`. To rebuild the database from those original fixtures, run `npm run seed:db`; this replaces the current `db.json` data.

If port 4200 is already occupied, stop the other Angular dev server before running `npm start`.
