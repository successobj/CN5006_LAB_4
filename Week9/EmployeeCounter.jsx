import { useEffect, useState } from "react";

function EmployeeCounter() {

    const [count, setCount] = useState(0);

    useEffect(() => {

        fetch("http://localhost:5000/api/persons/count")
            .then(response => response.json())
            .then(data => setCount(data.totalDocuments))
            .catch(error => console.error(error));

    }, []);

    return (
        <div>

            <h2>Employee Count</h2>

            <p>Total Employees: {count}</p>

        </div>
    );
}

export default EmployeeCounter;