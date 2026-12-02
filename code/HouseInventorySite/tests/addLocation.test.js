var inventory = require('../app');

/**
 * Tests adding a location to the inventory
 */
test('Add a location', function() {
    inventory.addLocation('Bathroom');
    expect(inventory.locations.length).toBe(1);
    expect(inventory.locations[0]).toBe('Bathroom');
});

/**
 * Testing adding an empty location
 */
test('Add an empty location', function() {
    inventory.locations.length = 0;
    inventory.addLocation('');
    expect(inventory.locations.length).toBe(0);
});

/**
 * Testing adding a location containing only spaces.
 */
test('Add a location with only spaces', function() {
    inventory.locations.length = 0;
    inventory.addLocation('   ');
    expect(inventory.locations.length).toBe(0);
});