var express = require("express");
var fs = require("fs");
var bodyParser = require("body-parser");

var app = express();

// Middleware for body parsing
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Optional: trim leading/trailing spaces in URLs
app.use((req, res, next) => {
    req.url = req.url.trim();
    next();
});

// Home route
app.get('/', function (req, res) {
    res.send("Hello, I am Swastik Adhikari. This is my first Express application.");
});

// About route
app.get('/about', function (req, res) {
    res.send("This is a basic Express application.");
});

// Route with parameters
app.get('/users/:userid/books/:bookid', function (req, res) {
    res.send(req.params);
});

// Get all students
app.get('/getstudents', function (req, res) {
    fs.readFile(__dirname + "/Student.json", 'utf8', function (err, data) {
        if (err) {
            res.status(500).json({ status: false, message: "Error reading file" });
            return;
        }
        res.json({
            status: true,
            Status_Code: 200,
            requested_at: new Date().toISOString(),
            requrl: req.url,
            request_method: req.method,
            studentdata: JSON.parse(data)
        });
    });
});

// Get student by ID
app.get('/getstudentid/:id', function (req, res) {
    fs.readFile(__dirname + "/Student.json", 'utf8', function (err, data) {
        if (err) {
            res.status(500).json({ status: false, message: "Error reading file" });
            return;
        }

        var students = JSON.parse(data);
        var student = students["Student" + req.params.id];

        if (student) {
            res.json(student);
        } else {
            res.json({
                status: true,
                Status_Code: 200,
                requested_at: new Date().toISOString(),
                requrl: req.url,
                request_method: req.method,
                studentdata: students
            });
        }
    });
});

// Serve the HTML form
app.get('/studentinfo', function(req, res) {
    res.sendFile('StudentInfo.html', { root: __dirname });
});

// Handle form submission
app.post('/submit-data', function (req, res) {
    // Validate required fields
    if (!req.body.firstName || !req.body.lastName || !req.body.myAge) {
        return res.status(400).send({ status: false, message: "Missing required fields" });
    }

    // Combine first and last name
    const name = req.body.firstName + ' ' + req.body.lastName;

    // Combine age and gender
    const ageGender = 'Age: ' + req.body.myAge + ', Gender: ' + (req.body.gender || "Not specified");

    // Handle qualifications (checkboxes)
    let qualification = req.body.Qual;
    if (Array.isArray(qualification)) {
        qualification = qualification.join(', '); // multiple selections
    } else if (!qualification) {
        qualification = 'None';
    }

    console.log("Form data received:");
    console.log("Name:", name);
    console.log("Age and Gender:", ageGender);
    console.log("Qualification:", qualification);

    // Send JSON response
    res.send({
        status: true,
        message: 'Form Details Received',
        data: {
            name: name,
            ageGender: ageGender,
            qualification: qualification
        }
    });
});

// Start server
app.listen(5000, function () {
    console.log("Server is running on port 5000");
});
