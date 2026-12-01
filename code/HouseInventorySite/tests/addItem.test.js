var inventory = require('../app');

/**
 * Tests adding an item to the inventory
 */
test('Add an item', function() {
    inventory.addLocation('Kitchen');
    var item = {
        name: 'Plates',
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };
    inventory.addItem(item);
    expect(inventory.items.length).toBe(1);
    expect(inventory.items[0].name).toBe('Plates');
    expect(inventory.items[0].quantity).toBe(4);
    expect(inventory.items[0].location).toBe('Kitchen');
    expect(inventory.items[0].details).toBe('Red Plates');
});

/**
 * Tests adding an item with an empty name
 */
test('Add an item with an empty name', function() {
    inventory.items.length = 0;
    inventory.addLocation('Kitchen');

    var item = {
        name: '',
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };
    inventory.addItem(item);
    expect(inventory.items.length).toBe(0);
});

/**
 * Tests adding an item with an invalid quantity
 */
test('Add an item with an invalid quantity', function() {
    inventory.items.length = 0;
    inventory.addLocation('Kitchen');

    var item = {
        name: 'Plates',
        quantity: 0,
        location: 'Kitchen',
        details: 'Red Plates'
    };
    inventory.addItem(item);
    expect(inventory.items.length).toBe(0);
});

/**
 * Tests adding an item with a location that does not exist
 */
test('Add an item with a location that does not exist', function() {
    inventory.items.length = 0;
    inventory.locations.length = 0;

    var item = {
        name: 'Plates',
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };
    inventory.addItem(item);
    expect(inventory.items.length).toBe(0);
});

/**
 * Tests adding an item with name only containing spaces
 */
test('Add an item with name only containing spaces', function() {
    inventory.items.length = 0;
    inventory.addLocation('Kitchen');

    var item = {
        name: '   ',
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };
    inventory.addItem(item);
    expect(inventory.items.length).toBe(0);
});

/**
 * Tests adding an item with a negative quantity
 */
test('Add an item with a negative quantity', function() {
    inventory.items.length = 0;
    inventory.addLocation('Kitchen');

    var item = {
        name: 'Plates',
        quantity: -4,
        location: 'Kitchen',
        details: 'Red Plates'
    };
    inventory.addItem(item);
    expect(inventory.items.length).toBe(0);
});

/**
 * Tests adding an item with no details
 */
test('Add an item with no details', function() {
    inventory.items.length = 0;
    inventory.addLocation('Kitchen');

    var item = {
        name: 'Plates',
        quantity: 4,
        location: 'Kitchen',
        details: ''
    };
    inventory.addItem(item);
    expect(inventory.items.length).toBe(1);
    expect(inventory.items[0].details).toBe('');
});





