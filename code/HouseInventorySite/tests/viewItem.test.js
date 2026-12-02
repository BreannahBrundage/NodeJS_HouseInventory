var inventory = require('../app');

/**
 * Tests viewing an existing item
 */
test('View an existing item', function() {
    inventory.addLocation('Kitchen');

    var item = {
        name: 'Plates',
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };

    inventory.addItem(item);
    var selectedItem = inventory.viewItem(0);
    expect(selectedItem.name).toBe('Plates');
    expect(selectedItem.quantity).toBe(4);
    expect(selectedItem.location).toBe('Kitchen');
    expect(selectedItem.details).toBe('Red Plates');
});

/**
 * Tests viewing an item that does not exist
 */
test('Viewing an item that does not exist', function() {
    inventory.items.length = 0;
    var selectedItem = inventory.viewItem(0);
    expect(selectedItem).toBeUndefined();
});