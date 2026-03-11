const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const adapter = new FileSync('db.json');
const db = low(adapter);

// default structure
db.defaults({ products: [], games: [] }).write();

// seed products if empty
if (db.get('products').size().value() === 0) {
  db.get('products').push(
    { id: 1, name: 'Xbox 360', image: '/images/xbox360.jpg', category: 'console', year: 2005 },
    { id: 2, name: 'PS5', image: '/images/ps5.jpg', category: 'console', year: 2020 },
    { id: 3, name: 'Nintendo Switch', image: '/images/switch.jpg', category: 'console', year: 2017 },
    { id: 4, name: 'DualShock 4 Controller', image: '/images/ds4.jpg', category: 'accessory', year: 2013 },
    { id: 5, name: 'Xbox Wireless Controller', image: '/images/xbox-controller.jpg', category: 'accessory', year: 2020 },
    { id: 6, name: 'VR Headset 2025', image: '/images/placeholder.png', category: 'accessory', year: 2025 }
  ).write();
}

// seed games if empty
if (db.get('games').size().value() === 0) {
  db.get('games').push(
    { id: 1, name: 'Halo 2', image: '/images/halo2.jpg', year: 2004, console: 'Xbox' },
    { id: 2, name: 'The Last of Us Part II', image: '/images/tlou2.jpg', year: 2020, console: 'PS4' },
    { id: 3, name: 'Cyberpunk 2077', image: '/images/cyberpunk.jpg', year: 2020, console: 'PC' },
    { id: 4, name: 'Zelda: Breath of the Wild', image: '/images/zelda.jpg', year: 2017, console: 'Switch' },
    { id: 5, name: 'Final Fantasy XV', image: '/images/ffxv.jpg', year: 2016, console: 'PS4' },
    { id: 6, name: 'Future Game 2025', image: '/images/placeholder.png', year: 2025, console: 'NextGen' }
  ).write();
}

module.exports = db;
