var inventory = require('../app');

/**
 * Tests removing an existing item from the inventory
 */
test('Remove an existing item', function() {
    inventory.items.length = 0;
    inventory.addLocation('Kitchen');

    var item = {
        name: 'Plates',
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };

    inventory.addItem(item);
    expect(inventory.items.length).toBe(1);
    inventory.removeItem(0);
    expect(inventory.items.length).toBe(0);
});

/**
 * Tests removing an item that does not exist
 */
test('Remove an item that does not exist', function() {
    inventory.items.length = 0;
    inventory.addLocation('Kitchen');

    var item = {
        name: 'Plates',
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };

    inventory.addItem(item);
    inventory.removeItem(5);
    expect(inventory.items.length).toBe(1);
    expect(inventory.items[0].name).toBe('Plates');
});

