import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function Book_UpDateForm() {

    const url = "http://localhost:5000/";

    const { id } = useParams();
    const navigate = useNavigate();

    const [state, setState] = useState({
        booktitle: "",
        author: "",
        formate: "",
        Topic: "",
        PubYear: 1990
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    // Retrieve the existing book from MongoDB
    useEffect(() => {

        setIsLoading(true);
        setLoadError("");

        axios.get(url + "getbook/" + id)

            .then(res => {
                setState(res.data);
                console.log(res.data);
            })

            .catch(error => {
                console.error(error);
                setLoadError("Failed to retrieve book details.");
            })

            .finally(() => {
                setIsLoading(false);
            });

    }, [id]);

    // Handle changes to the form fields
    const handleChange = (e) => {
        setState({
            ...state,
            [e.target.name]: e.target.value
        });
    };

    // Submit updated book details
    const OnSubmit = async (e) => {

        e.preventDefault();

        if (isSubmitting || isLoading || loadError) return;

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
                url + "updatebook/" + id,
                bookdata
            );

            console.log(res.data);

            alert("Book updated successfully!");

            // Return to the book list
            navigate("/allbooks");

        } catch (error) {

            console.error(error);

            alert("Failed to update book. Please try again.");

        } finally {

            setIsSubmitting(false);

        }
    };

    if (isLoading) {
        return <h3>Loading book details...</h3>;
    }

    if (loadError) {
        return <p className="alert alert-danger">{loadError}</p>;
    }

    return (

        <div style={{ marginTop: 10 }}>

            <h3>Update Book</h3>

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

                {/* Update Button */}
                <div className="form-group text-center">

                    <input
                        type="submit"
                        value={
                            isSubmitting
                                ? "Updating book..."
                                : "Update Book"
                        }
                        className="btn btn-primary"
                        disabled={isSubmitting}
                    />

                </div>

            </form>

        </div>
    );
}

export default Book_UpDateForm;