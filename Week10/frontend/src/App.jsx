import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import AddBook from './components/AddBook.jsx';
import DisplayBooks from './components/DsplyBk_fncCompt.jsx';
import BookUpdate from './components/BookUpdate.jsx';
import DeleteBook from './components/Delete_Book.jsx';

function App() {
    return (
        <BrowserRouter>
            <div className="container mt-4">

                <h2 className="text-center mb-4">
                    On-Line Book Library using React
                </h2>

                <nav className="navbar navbar-dark bg-success px-3 mb-4">

                    <Link className="text-white text-decoration-none" to="/">
                        Add a Book
                    </Link>

                    <Link className="text-white text-decoration-none" to="/allbooks">
                        Display All Books
                    </Link>

                </nav>

                <Routes>
                    <Route path="/" element={<AddBook />} />
                    <Route path="/allbooks" element={<DisplayBooks />} />
                    <Route path="/edit/:id" element={<BookUpdate />} />
                    <Route path="/Delete/:id" element={<DeleteBook />} />
                </Routes>

            </div>
        </BrowserRouter>
    );
}

export default App;