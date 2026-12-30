import { readFile, writeFile } from 'node:fs/promises';

const collections = [
  'employees',
  'projects',
  'tasks',
  'attendance',
  'departments',
  'notifications',
];

const database = {};
for (const collection of collections) {
  const source = await readFile(`public/data/${collection}.json`, 'utf8');
  database[collection] = JSON.parse(source);
}

await writeFile('db.json', `${JSON.stringify(database, null, 2)}\n`);
console.log(`Seeded ${collections.length} collections into db.json.`);
