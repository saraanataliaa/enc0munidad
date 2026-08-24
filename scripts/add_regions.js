const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../src/lib/data.json');
const db = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));

const regions = ['Northeast', 'South', 'Midwest', 'West', 'National'];

db.partners = db.partners.map((partner, index) => {
  return {
    ...partner,
    region: regions[index % regions.length]
  };
});

fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
console.log('Added region to all partners.');
