const express = require('express');
const fs = require('fs');
const mongoose = require('mongoose');
const path = require('path');

require('dotenv').config({
    path: path.join(__dirname, '.env')
});

const {
    insertOne,
    findAll,
    countDocuments,
    findFemalesOver30,
    deleteManyPersons,
    updateManyPersons
} = require('./Week4lab');

const app = express();
const PORT = 5000;

// Middleware for parsing form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI;

// Home route
app.get('/', (req, res) => {
    res.send('Hello! This is my first Express application.');
});

// About route
app.get('/about', (req, res) => {
    res.send('This is a basic Express application');
});

// Route parameters
app.get('/users/:userId/books/:bookId', (req, res) => {
    res.send(req.params);
});

// Retrieve all students
app.get('/GetStudents', (req, res) => {

    fs.readFile(
        path.join(__dirname, 'Students.json'),
        'utf8',
        (err, data) => {

            if (err) {
                return res.status(500).json({
                    status: false,
                    statusCode: 500,
                    message: 'Error reading Students.json'
                });
            }

            res.status(200).json({
                status: true,
                statusCode: 200,
                requestedAt: new Date().toISOString(),
                requestUrl: req.originalUrl,
                requestMethod: req.method,
                studentData: JSON.parse(data)
            });
        }
    );
});

// Retrieve an individual student
app.get('/GetStudent/:id', (req, res) => {

    console.log('GetStudent called');

    fs.readFile(
        path.join(__dirname, 'Students.json'),
        'utf8',
        (err, data) => {

            if (err) {
                return res.status(500).json({
                    status: false,
                    statusCode: 500,
                    message: 'Error reading Students.json'
                });
            }

            const students = JSON.parse(data);
            const student = students['Student' + req.params.id];

            console.log(student);

            if (student) {

                res.status(200).json(student);

            } else {

                res.status(404).json({
                    status: false,
                    statusCode: 404,
                    message: 'Student Not Found',
                    requestedAt: new Date().toISOString(),
                    requestUrl: req.originalUrl,
                    requestMethod: req.method
                });
            }
        }
    );
});

// Display student registration form
app.get('/studentinfo', (req, res) => {

    res.sendFile('StudentInfo.html', {
        root: __dirname
    });

});

// Process student registration form
app.post('/submit-data', (req, res) => {

    const name = req.body.firstName + ' ' + req.body.lastName;
    const age = req.body.myAge;
    const Gender = ' Gender: ' + req.body.gender;
    const qual = 'Qualification: ' + req.body.Qual;

    console.log(req.body.Qual);

    res.send({
        status: true,
        message: 'Form Details',
        data: {
            name: name,
            age: age,
            gender: Gender,
            qualification: qual
        }
    });
});

// Insert a person into MongoDB
app.post('/insertOne', async (req, res) => {

    try {

        const result = await insertOne(
            req.body.name,
            req.body.age,
            req.body.gender,
            req.body.salary
        );

        res.status(201).json({
            status: true,
            message: 'Person inserted successfully',
            data: result
        });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// Display person registration form
app.get('/Showform', (req, res) => {

    res.sendFile('Personform.html', {
        root: __dirname
    });

});

// Retrieve all persons from MongoDB
app.get('/persons', async (req, res) => {

    try {

        const result = await findAll();

        res.json(result);

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// Connect to MongoDB and start the server
async function startServer() {

    if (!MONGO_URI) {

        console.error('MONGO_URI is missing from the .env file');
        process.exit(1);
    }

    try {

        await mongoose.connect(MONGO_URI);

        console.log('Connected to MongoDB successfully');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (err) {

        console.error('MongoDB connection failed. Check your configuration.');

        process.exit(1);
    }
}

startServer();