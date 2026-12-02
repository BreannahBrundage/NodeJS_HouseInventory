var inventory = require('../app');

/**
 * Tests editing and existing item in inventory
 */
test('Edit an existing inventory item', function() {
    inventory.addLocation('Kitchen');
    inventory.addLocation('Dining Room');

    var item = {
        name: 'Plates',
        quantity: 4, 
        location: 'Kitchen',
        details: 'Red Plates'
    };
    inventory.addItem(item);
    var updatedItem = {
        name: 'Bowls',
        quantity: 6,
        location: 'Dining Room',
        details: 'Blue'
    };

    inventory.editItem(0, updatedItem);
    expect(inventory.items.length).toBe(1);
    expect(inventory.items[0].name).toBe('Bowls');
    expect(inventory.items[0].quantity).toBe(6);
    expect(inventory.items[0].location).toBe('Dining Room');
    expect(inventory.items[0].details).toBe('Blue');
});


/**
 * Tests editing an item with an empty name
 */
test('Edit item with empty name', function() {
    inventory.items.length = 0;
    inventory.addLocation('Kitchen');
    inventory.addLocation('Dining Room');

    var item = {
        name: 'Plates',
        quantity: 4, 
        location: 'Kitchen',
        details: 'Red Plates'
    };

    inventory.addItem(item);
    var updatedItem = {
        name: '',
        quantity: 6,
        location: 'Dining Room',
        details: 'Blue'
    };

    inventory.editItem(0, updatedItem);
    expect(inventory.items.length).toBe(1);
    expect(inventory.items[0].name).toBe('Plates');
});

/**
 * Tests editing an item with an invalid quantity
 */
test('Edit item with invalid quantity', function() {
    inventory.items.length = 0;
    inventory.addLocation('Kitchen');

    var item = {
        name: 'Plates',
        quantity: 4, 
        location: 'Kitchen',
        details: 'Red Plates'
    };

    inventory.addItem(item);
    var updatedItem = {
        name: 'Plates',
        quantity: 0,
        location: 'Kitchen',
        details: 'Red Plates'
    };

    inventory.editItem(0, updatedItem);
    expect(inventory.items.length).toBe(1);
    expect(inventory.items[0].quantity).toBe(4);
});

/**
 * Tests editing an item with a location that does not exist
 */
test('Edit item with an item with a location that does not exist', function() {
    inventory.items.length = 0;
    inventory.locations.length = 0;
    inventory.addLocation('Kitchen');

    var item = {
        name: 'Plates',
        quantity: 4, 
        location: 'Kitchen',
        details: 'Red Plates'
    };

    inventory.addItem(item);
    var updatedItem = {
        name: 'Plates',
        quantity: 4,
        location: 'Garage',
        details: 'Red Plates'
    };

    inventory.editItem(0, updatedItem);
    expect(inventory.items.length).toBe(1);
    expect(inventory.items[0].location).toBe('Kitchen');
});

/**
 * Tests editing an item that does not exist
 */
test('Edit item that does not exist', function() {
    inventory.items.length = 0;
    inventory.addLocation('Kitchen');

    var updatedItem = {
        name: 'Plates',
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };

    inventory.editItem(0, updatedItem);
    expect(inventory.items.length).toBe(0);
});