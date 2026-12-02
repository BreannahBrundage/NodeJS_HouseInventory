//setup express to handle routing and rendering
var express = require('express');
var app = express();
app.set('view engine', 'ejs');

//store inventory locations
var locations = [];

//store inventory items
var items =[];

//setup bodyparser to extract data from form posts
var bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: true })); 


/**
 * Determines if an item matches the search.
 * @param item The inventory item.
 * @param search The search text entered by the user.
 * @return The item matches the search or not.
 */
function searchItem(item, search) {
    return item.name.toLowerCase().includes(search.toLowerCase());
}

/**
 * Displays the homepage with searches for locations and items by input.
 * @param req The request containing the search text.
 * @param res The response used to display the homepage.
 */
app.get('/', function(req, res) {
    var search = req.query.search || '';
    res.render('page/index', {
        locations: locations,
        items: items,
        search: search,
        searchItem: searchItem
    });
});

/**
 * Displays the Add Location page.
 * @param req The request to open the Add Location page.
 * @param res The response used to display the page UI.
 */
app.get('/add-location', function(req, res) {
    res.render('page/add-location');
});


/**
 * Adds a valid location to the inventory.
 * @param location The name of the location.
 */
function addLocation(location) {
    if (location && location.trim() !== '') {
        locations.push(location.trim());
    }
}

/**
 * Validates and adds a new location to the inventory.
 * @param req The request containing the location name.
 * @param res The response used to redirect to the homepage when finished.
 */
app.post('/add-location', function(req, res) {
    addLocation(req.body.location);
    res.redirect('/');
});

/**
 * Displays the Add Item page with previously added locations.
 * @param req The request to open the Add Item page.
 * @param res The response used to display the page for tbe user.
 */
app.get('/add-item', function(req, res) {
    res.render('page/add-item', { locations: locations });
});

/**
 * Adds a valid item to the inventory.
 * @param item The item being added.
 */
function addItem(item) {
    if (item.name.trim() !== '' && item.quantity >= 1 && locations.includes(item.location)) {
        items.push(item);
    }
}

/**
 * Validates and adds a new item to the inventory list.
 * @param req The request containing the new items information.
 * @param res The response used to redirect to the homepage.
 */
app.post('/add-item', function(req,res) {
    var item = {
        name: req.body.name,
        quantity: req.body.quantity,
        location: req.body.location,
        details: req.body.details
    };
    addItem(item);
    res.redirect('/');
});

/**
 * Retrieves the selected item from the inventory.
 * @param index The index of the selected item.
 * @return The selected item.
 */
function viewItem(index) {
    return items[index];
}

/**
 * Displays the information of the selected inventory item.
 * @param req The request containing the selected items index.
 * @param res The response used to the display the item to the user.
 */
app.get('/view-item', function(req, res) {
    var item = viewItem(req.query.selectedItem);
    if (item) {
        res.render('page/view-item', {item: item });
    } else {
        res.redirect('/');
    }
});

/**
 * Displays the Edit Item page with the selected items information available to modify.
 * @param req The request containing the selected items index.
 * @param res The response used to display the Edit Item page to the user.
 */
app.get('/edit-item', function(req, res) {
    var index = req.query.selectedItem;
    var item = items[index];

    if (item) {
        res.render('page/edit-item',  {
            item: item, 
            index: index, 
            locations: locations
        });
    } else {
        res.redirect('/');
    }
});

/**
 * Validates and updates an existing inventory item.
 * @param index The index of the selected item.
 * @param item The updated item information.
 */
function editItem(index, item) {
    if (items[index] && item.name.trim() !== '' &&
        item.quantity >= 1 && locations.includes(item.location)) {
        items[index] = item;
        }
}

/**
 * Validates and saves changes made to the selected item.
 * @param req The request containing the updated items information.
 * @param res The response used to redirect back to the homepage.
 */
app.post('/edit-item', function(req, res) {
    var index = req.body.index;

    var item = {
        name: req.body.name,
        quantity: req.body.quantity,
        location: req.body.location,
        details: req.body.details
    };
    editItem(index, item);
    res.redirect('/');
});

/**
 * Removes the selected item from the inventory.
 * @param index The index of the selected item.
 */
function removeItem(index) {
    if (items[index]) {
        items.splice(index, 1);
    }
}

/**
 * Removes the selected item from the inventory list.
 * @param req The request containing the selected item.
 * @param res The response used the redirect the user.
 */
app.post('/remove-item', function(req, res){
    var index = req.body.selectedItem;

    removeItem(index);
    res.redirect('/');
});

//starts the web application on port 8080
if (require.main === module) {
    app.listen(8080, function () {
        console.log("App listening on port 8080!");
    });
}

//export the application for testing
module.exports = {
    app: app,
    addLocation: addLocation,
    locations: locations,
    addItem: addItem,
    items: items,
    viewItem: viewItem,
    editItem: editItem,
    removeItem: removeItem,
    searchItem: searchItem
};


