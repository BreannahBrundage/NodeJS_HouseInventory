//setup express to handle routing and rendering
var express = require('express');
var app = express();
app.set('view engine', 'ejs');
//store inventory locations
var locations = [];
//store inventory items
var items =[];

//setup bodyparser to extra data from form posts
var bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: true })); 

/**
 * Displays the homepage and searches for items by name input.
 * @param req The request containing the search text.
 * @param res The response used to display the homepage.
 */
app.get('/', function(req, res) {
    var search = req.query.search || '';
    res.render('page/index', {
        locations: locations,
        items: items,
        search: search
    });
});

//display Add Location page
app.get('/add-location', function(req, res) {
    res.render('page/add-location');
});

//add a new location
app.post('/add-location', function(req, res) {
    var location = req.body.location;
    if (location && location.trim() !== '') {
        locations.push(location.trim());
    }
    res.redirect('/');
});

//display Add Item page
app.get('/add-item', function(req, res) {
    res.render('page/add-item', { locations: locations });
});

//add a new item
app.post('/add-item', function(req,res) {
    var item = {
        name: req.body.name,
        quantity: req.body.quantity,
        location: req.body.location,
        details: req.body.details
    };
    if (item.name.trim() !== '' && item.quantity >= 1 && locations.includes(item.location)){
        items.push(item);
    }
    res.redirect('/');
});

//display View Item page
app.get('/view-item', function(req, res) {
    var item = items[req.query.selectedItem];
    if (item) {
        res.render('page/view-item', {item: item });
    } else {
        res.redirect('/');
    }
});

//display Edit Item page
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

//save the changes to selected item
app.post('/edit-item', function(req, res) {
    var index = req.body.index;

    if (items[index] && req.body.name.trim() !== '' &&
        req.body.quantity >= 1 && locations.includes(req.body.location)) {
        items[index] = {
            name: req.body.name,
            quantity: req.body.quantity,
            location: req.body.location,
            details: req.body.details
        };
    }
    res.redirect('/');
});

/**
 * Removes the selected item from the inventory and redirected the user to the homepage.
 * @param req The request containing the selected item.
 * @param res The response used the redirect the user.
 */
app.post('/remove-item', function(req, res){
    var index = req.body.selectedItem;

    if (items[index]) {
        items.splice(index, 1);
    }
    res.redirect('/');
});

//start the web app
app.listen(8080, function () {
	console.log('App listening on port 8080!');
});

