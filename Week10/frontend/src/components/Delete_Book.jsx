import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function DeleteBook() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [isDeleting, setIsDeleting] = useState(false);

    // Delete the selected book
    const handleDelete = async () => {

        if (isDeleting) return;

        setIsDeleting(true);

        try {

            const res = await axios.post(
                "http://localhost:5000/deleteBook/" + id
            );

            console.log(res.data);

            alert("Book deleted successfully!");

            // Return to the book list
            navigate("/allbooks", { replace: true });

        } catch (error) {

            console.error(error);

            alert("Failed to delete book. Please try again.");

        } finally {

            setIsDeleting(false);

        }
    };

    // Cancel the deletion
    const handleCancel = () => {
        navigate("/allbooks", { replace: true });
    };

    return (

        <div className="container mt-4 text-center">

            <h3 className="text-danger">
                Delete Book
            </h3>

            <div className="alert alert-warning mt-4">

                <h5>Confirm Deletion</h5>

                <p>
                    Are you sure you want to delete this book?
                </p>

                <p>
                    This action cannot be undone.
                </p>

            </div>

            <button
                className="btn btn-danger me-3"
                onClick={handleDelete}
                disabled={isDeleting}
            >
                {isDeleting ? "Deleting book..." : "Delete Book"}
            </button>

            <button
                className="btn btn-secondary"
                onClick={handleCancel}
                disabled={isDeleting}
            >
                Cancel
            </button>

        </div>
    );
}