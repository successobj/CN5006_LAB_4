const express = require('express');
const cors = require('cors');
const Books = require('./booksSchema.js');
const connectDB = require('./MongodbConnect.js');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

// Default route
app.get('/', (req, res) => {
    res.send('Online Book Library API');
});

// About the application
app.get('/about', async (req, res) => {
    try {
        const count = await Books.countDocuments();

        res.json({
            message: 'Online Book Library using MERN',
            totalBooks: count
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Retrieve all books
app.get('/allbooks', async (req, res) => {
    try {
        const books = await Books.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Retrieve a book by ID
app.get('/getbook/:id', async (req, res) => {
    try {
        const book = await Books.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.json(book);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Add a new book
app.post('/addbooks', async (req, res) => {
    try {
        const newBook = new Books(req.body);
        await newBook.save();

        res.status(201).json({
            message: 'Book added successfully',
            book: newBook
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Update an existing book
app.post('/updatebook/:id', async (req, res) => {
    try {
        const updatedBook = await Books.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedBook) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.json({
            message: 'Book updated successfully',
            book: updatedBook
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete a book
app.post('/deleteBook/:id', async (req, res) => {
    try {
        const deletedBook = await Books.findByIdAndDelete(
            req.params.id
        );

        if (!deletedBook) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.json({
            message: 'Book deleted successfully'
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Connect to MongoDB and start the server
async function startServer() {
    await connectDB();

    app.listen(5000, () => {
        console.log('Server is running on port 5000');
    });
}

startServer();