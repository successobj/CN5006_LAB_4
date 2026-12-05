import React, { useState } from "react";
import axios from "axios";

export default function Book_Form() {

    const url = "http://localhost:5000/";

    const [state, setState] = useState({
        booktitle: "",
        author: "",
        formate: "",
        Topic: "",
        PubYear: 1990
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    // Handle changes to the form fields
    const handleChange = (e) => {
        setState({
            ...state,
            [e.target.name]: e.target.value
        });
    };

    // Submit book details to the backend
    const OnSubmit = async (e) => {
        e.preventDefault();

        if (isSubmitting) return;

        setIsSubmitting(true);

        const bookdata = {
            booktitle: state.booktitle,
            PubYear: Number(state.PubYear),
            author: state.author,
            Topic: state.Topic,
            formate: state.formate
        };

        try {
            const res = await axios.post(
                url + "addbooks",
                bookdata
            );

            console.log(res.data);

            alert("Book added successfully!");

            // Reset the form
            setState({
                booktitle: "",
                author: "",
                formate: "",
                Topic: "",
                PubYear: 1990
            });

        } catch (error) {
            console.error(error);

            alert("Failed to add book. Please try again.");

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{ marginTop: 10 }}>

            <h3>Add Book</h3>

            <form onSubmit={OnSubmit}>

                {/* Book Title */}
                <div className="form-group mb-3">
                    <label>Book Title:</label>

                    <input
                        className="form-control"
                        type="text"
                        name="booktitle"
                        value={state.booktitle}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Book Author */}
                <div className="form-group mb-3">
                    <label>Book Authors:</label>

                    <input
                        className="form-control"
                        type="text"
                        name="author"
                        value={state.author}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Book Topic */}
                <div className="form-group mb-3">
                    <label>Pick Book topic:</label>

                    <select
                        className="form-select"
                        name="Topic"
                        value={state.Topic}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Topic</option>

                        <option value="Computer Science">
                            Computer Science
                        </option>

                        <option value="Programming">
                            Programming
                        </option>

                        <option value="Data Science">
                            Data Science
                        </option>

                        <option value="AI">
                            AI
                        </option>

                        <option value="Engineering">
                            Engineering
                        </option>
                    </select>
                </div>

                {/* Book Format */}
                <div className="form-group mb-3">

                    <label className="me-3">Format:</label>

                    <div className="form-check form-check-inline">

                        <input
                            className="form-check-input"
                            type="radio"
                            name="formate"
                            value="Hard Copy"
                            checked={state.formate === "Hard Copy"}
                            onChange={handleChange}
                            required
                        />

                        <label className="form-check-label">
                            Hard Copy
                        </label>

                    </div>

                    <div className="form-check form-check-inline">

                        <input
                            className="form-check-input"
                            type="radio"
                            name="formate"
                            value="Electronic Copy"
                            checked={state.formate === "Electronic Copy"}
                            onChange={handleChange}
                            required
                        />

                        <label className="form-check-label">
                            Electronic Copy
                        </label>

                    </div>

                </div>

                {/* Publication Year */}
                <div className="form-group mb-3">

                    <label>
                        Publication Year (between 1980 and 2025):
                    </label>

                    <input
                        className="form-range"
                        type="range"
                        name="PubYear"
                        min="1980"
                        max="2025"
                        value={state.PubYear}
                        onChange={handleChange}
                    />

                    <strong>
                        Selected Year: {state.PubYear}
                    </strong>

                </div>

                {/* Submit Button */}
                <div className="form-group text-center">

                    <input
                        type="submit"
                        value={
                            isSubmitting
                                ? "Adding book..."
                                : "Add this book"
                        }
                        className="btn btn-primary"
                        disabled={isSubmitting}
                    />

                </div>

            </form>

        </div>
    );
}