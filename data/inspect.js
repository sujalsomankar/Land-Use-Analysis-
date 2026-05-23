const fs = require('fs');

// Get unique LULC types
const lulc = JSON.parse(fs.readFileSync('lulc.geojson', 'utf-8'));
const lulcTypes = {};
lulc.features.forEach(f => {
  const t = f.properties.DISCR || 'unknown';
  lulcTypes[t] = (lulcTypes[t] || 0) + 1;
});
console.log('=== LULC Types (DISCR) ===');
console.log(JSON.stringify(lulcTypes, null, 2));

// Get unique Road types
const roads = JSON.parse(fs.readFileSync('roads.geojson', 'utf-8'));
const roadTypes = {};
roads.features.forEach(f => {
  const t = f.properties.ROAD_TYPE || 'unknown';
  roadTypes[t] = (roadTypes[t] || 0) + 1;
});
console.log('\n=== Road Types ===');
console.log(JSON.stringify(roadTypes, null, 2));

// Get district properties sample
const districts = JSON.parse(fs.readFileSync('districts.geojson', 'utf-8'));
console.log('\n=== District sample properties ===');
console.log(JSON.stringify(districts.features[0].properties, null, 2));

// Get taluka sample
const talukas = JSON.parse(fs.readFileSync('talukas.geojson', 'utf-8'));
console.log('\n=== Taluka sample properties ===');
console.log(JSON.stringify(talukas.features[0].properties, null, 2));

// Get village sample 
const villages = JSON.parse(fs.readFileSync('villages.geojson', 'utf-8'));
console.log('\n=== Village sample properties ===');
console.log(JSON.stringify(villages.features[0].properties, null, 2));

console.log('\n=== Counts ===');
console.log('Districts:', districts.features.length);
console.log('Talukas:', talukas.features.length);
console.log('Villages:', villages.features.length);
console.log('Roads:', roads.features.length);
console.log('LULC:', lulc.features.length);
