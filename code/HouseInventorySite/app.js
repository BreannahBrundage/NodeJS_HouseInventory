//setup express to handle routing and rendering
var express = require('express');
var app = express();
app.set('view engine', 'ejs');

//setup bodyparser to extra data from form posts
var bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: true })); 

// route to index page
app.get('/', function(req, res) {
    res.render('page/index');
});

// display Add Location page
app.get('/add-location', function(req, res) {
    res.render('page/add-location');
});

// display Add Item page
app.get('/add-item', function(req, res) {
    res.render('page/add-item');
});

// display View Item page
app.get('/view-item', function(req, res) {
    res.render('page/view-item');
});

// display Edit Item page
app.get('/edit-item', function(req, res) {
    res.render('page/edit-item');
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

