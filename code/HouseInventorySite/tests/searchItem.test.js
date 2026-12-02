var inventory = require('../app');

/**
 * Tests searching for an item with a matching name
 */
test('Search for an existing item', function() {
    var item = {
        name: 'Plates', 
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };
    expect(inventory.searchItem(item, 'Plates')).toBe(true);
});


/**
 * Tests searching for an item with a name that does not match
 */
test('Search for an item that does not match', function() {
    var item = {
        name: 'Plates', 
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };
    expect(inventory.searchItem(item, 'Bowls')).toBe(false);
});


/**
 * Tests searching for an item regardless of capitalization
 */
test('Search for an item using all lowercase', function() {
    var item = {
        name: 'Plates', 
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };
    expect(inventory.searchItem(item, 'plates')).toBe(true);
});


/**
 * Tests searching for an item with a partial name
 */
test('Search for an item with partial name', function() {
    var item = {
        name: 'Plates', 
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };
    expect(inventory.searchItem(item, 'Plat')).toBe(true);
});


/**
 * Tests searching for an item empty search input
 */
test('Search for an existing item with empty search input', function() {
    var item = {
        name: 'Plates', 
        quantity: 4,
        location: 'Kitchen',
        details: 'Red Plates'
    };
    expect(inventory.searchItem(item, '')).toBe(true);
});