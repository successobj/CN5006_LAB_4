# CN5006 Web and Mobile Application Development Portfolio

**Student Name:** Chibuike Success Obijuru

## Week 1 - Introduction to JavaScript and Node.js

### Lab Activities

During the Week 1 lab, I completed a series of introductory JavaScript exercises using Visual Studio Code and Node.js. I created and executed my first JavaScript program using `console.log()`, performed addition using variables, and installed and used the `prompt-sync` package to accept user input. I also used `if`, `else if`, and `else` statements to determine whether a number entered by the user was positive, negative, or zero.

Evidence of the completed exercises is provided in the Week 1 screenshots.

### Portfolio Exercise

For the Week 1 portfolio exercise, I developed an interactive JavaScript program that accepts two numbers from the user and performs four arithmetic operations: addition, subtraction, multiplication, and division.

The program was successfully executed using Node.js and produced the expected results for the test values 10 and 5.

Evidence:![Week1_Exercise1](image.png),![Week1_Exercise2](image-1.png),![Week1_Exercise3](image-2.png),![Week1_Portfolio](image-3.png)
### Reflection

During Week 1, I learned how to create and run basic JavaScript programs using Visual Studio Code and Node.js. I started by checking that Node.js was installed correctly and then created an `index.js` file. My first exercise used `console.log()` to display simple messages in the terminal. I then progressed to using variables and arithmetic operators to add two numbers.

I also learned how to use the `prompt-sync` package to accept input from a user. Using `if`, `else if`, and `else` statements, I created a program that determined whether an entered number was positive, negative, or zero. This helped me understand how conditional statements control the flow of a JavaScript program.

For the portfolio exercise, I created an interactive arithmetic program that accepts two numbers from the user and performs addition, subtraction, multiplication, and division. This allowed me to apply variables, user input, arithmetic operators, and terminal output within one program.

One challenge I encountered was understanding how external packages such as `prompt-sync` are used in a Node.js program. I learned that the package first needs to be installed using npm before it can be imported with `require()`. I also learned the importance of working in the correct directory before running `node index.js`.

Overall, Week 1 improved my understanding of the basic JavaScript and Node.js development process. My main learning point was that a program can take user input, process it using variables, operators and conditional logic, and then display the result to the user.

---

## Week 2

### Lab Activities
During Week 2, I worked with MongoDB Compass to develop my understanding of NoSQL databases and how data can be stored, queried and analysed using MongoDB.

I connected to MongoDB using Week2LABConnection and worked with the PeopleDB database and People collection. The collection contained 200 documents with fields including first name, last name, gender, age, email, education, salary and marital status.

The screenshot below shows the PeopleDB database and the 200 documents contained in the People collection.

I practised CRUD operations by inserting my own document into the collection. I then used the firstName field to search for the document. This helped me understand the Create and Read operations in MongoDB.

I then edited the document by changing the salary value. This demonstrated the Update operation and showed me how an existing MongoDB document can be modified.

Finally, I deleted the document. After deletion, the collection returned to 200 documents and searching for the record produced no results. This demonstrated the Delete operation and completed my practice of CRUD operations.

#### Update Document

I updated the document that I previously inserted into the People collection. I changed the salary value from 5000 to 6000 using the edit function in MongoDB Compass. This demonstrated how an existing document can be modified without creating a new document.

![Week 2 Update Document](Week2_UpdateDocument.png)
#### Delete Document

I deleted the document that I had previously inserted and updated in the People collection. After deleting the document, I searched again using the filter `{ firstName: "Success" }` and MongoDB Compass returned no results. The total number of documents also returned from 201 to the original 200 records.

![Week 2 Delete Document](Week2_DeleteDocument.png)

### Portfolio Exercise
I also used MongoDB aggregation pipelines to analyse the data contained in the People collection.

I used $match to filter documents and $group to perform calculations on the filtered records. For example, I filtered records where education was Master and grouped the results according to marital status. I calculated the average, minimum and maximum age and salary for each group.
![alt text](Week2_Aggregation1_Master.png)

I also used aggregation to analyse salary according to age. This helped me understand how $group can perform calculations such as $avg, $min and $max, while $sort can organise the resulting age groups
.![alt text](Week2_Aggregation1_Master.png)

I repeated the aggregation process for gender-based analysis, which helped reinforce how $match can select a particular set of documents before the data is passed to $group.
![alt text](Week2_Aggregation2_Female.png) 
![alt text](Week2_Aggregation3_Male.png)

Finally, I grouped the whole collection according to both gender and marital status and used $sum to count the number of people in each group. The results showed 48 married females, 60 single females, 50 married males and 42 single males.![alt text](Week2_Aggregation4_GenderMaritalStatus.png)

These results totalled 200, which matched the total number of documents in the collection. This also helped me verify that my aggregation pipeline was working correctly.

### Reflection
This week's practical work improved my understanding of how MongoDB stores and manages data. I learned that MongoDB stores information as documents within collections rather than using the traditional table and row structure of a relational database.

Practising CRUD operations helped me understand the basic lifecycle of data. By inserting my own document, searching for it, changing its salary and eventually deleting it, I was able to see how Create, Read, Update and Delete operations work in practice.

The aggregation exercises were more challenging at first. I initially had to understand how the different pipeline stages worked together. Through the exercises, I learned that $match filters the documents that should continue through the pipeline, $group groups those documents and performs calculations, and $sort organises the resulting output.

I also encountered some difficulty when working with stages in the MongoDB Compass interface. In particular, changing and adding stages initially caused some confusion about how the stages were being displayed. Working through this helped me understand that an aggregation pipeline is a sequence in which the output of one stage becomes the input for the next stage.

The final gender and marital-status aggregation was particularly useful because I could verify my result mathematically: 48 + 60 + 50 + 42 = 200, which matched the total number of documents in the collection.

Overall, Week 2 gave me practical experience using MongoDB Compass for CRUD operations and data aggregation. I now have a clearer understanding of how MongoDB can be used to store, retrieve, modify and analyse data. This provides a useful foundation for using MongoDB with Node.js later in the module.

---
## Week 3

### Lab Activities

#### Exercise 1 - Employee Information Function

In this exercise, I created an EmployeeInfo function that accepts a name and salary as parameters. I used the function to display my name and monthly salary in the terminal.

![Week 3 Exercise 1 Employee Information](Week3_Exercise1_EmployeeInfo.png)

#### Exercise 2 - Arrow Function

In this exercise, I created an arrow function called EmpSkills. I used parameters to display my name, student ID, programming skill and lab group in the terminal.

![Week 3 Exercise 2 Arrow Function](Week3_Exercise2_ArrowFunction.png)

#### Exercise 3 - Local Modules

In this exercise, I worked with local Node.js modules using StudentInfo.js and Person.js. I exported information and functions from these files and imported them into index.js using require(). The output displayed my student information, campus, date of birth, grade and person information.

![Week 3 Exercise 3 Local Modules](Week3_Exercise3_LocalModules.png)

#### Exercise 4 - Node.js OS Core Module

In this exercise, I used the Node.js OS core module to retrieve information about my computer. The output displayed the operating system, architecture, hostname, total memory, free memory and home directory.

![Week 3 Exercise 4 OS Module](Week3_Exercise1_OSModule.png)

### Portfolio Exercise

For the portfolio task, I created PortfolioTask.js and used Node.js to display my student name, student ID and lab group. I also used the Date object to display the current date and time, the OS module to display the operating system and an arrow function to generate a verification number.

![Week 3 Portfolio Task](Week3_PortfolioTask.png)

### Reflection

This week helped me understand how functions and modules work in Node.js. I started by creating a function that accepted information through parameters and then learned how to rewrite a function using arrow function syntax. I also learned how to create my own local modules, export information from one JavaScript file and import it into another file using require().

I also used the Node.js OS core module to retrieve information about my computer. For the portfolio task, I combined some of what I learned by displaying my student details, date and time, operating system and a generated verification number. Overall, this week helped me understand how Node.js modules can be used to organise code into separate files and reuse functions and information in a program.

## Week 4 Reflection

### MongoDB and Mongoose

In Week 4, I learned how to connect a Node.js application to MongoDB using Mongoose and perform different database operations. I worked with a Person schema containing fields such as name, age, gender and salary.

### Inserting a Document

![Insert One Document](Week_4/insertone.png)

The screenshot above shows how I inserted a new person record into MongoDB.

### Retrieving All Documents

![Find All Documents](Week_4/findall.png)

The screenshot above shows the retrieval of all person records from the database using the find() method.

### Counting Documents

![Count Documents](Week_4/countdocuments.png)

The screenshot above shows how I used the countDocuments() method to determine the number of records in the collection.

### Filtering Documents

![Female Persons Over 30](Week_4/femaleover30.png)

In this exercise, I retrieved female persons above the age of 30 by applying multiple conditions to the database query.

### Updating Documents

![Update Persons](Week_4/updatepersons.png)

The screenshot above shows how I updated existing person records in the database.

### Deleting Documents

![Delete Persons](Week_4/deletpersons.png)

The screenshot above shows how I performed a delete operation to remove selected person records from MongoDB.

### Reflection

This week's lab helped me understand how Mongoose allows a Node.js application to communicate with MongoDB. I learned how to define a schema and perform CRUD operations, including inserting, retrieving, updating and deleting documents.

I also learned how to apply conditions when querying a database. Retrieving female persons above the age of 30 helped me understand how multiple conditions can be combined to obtain specific results.

Initially, I found it challenging to understand the relationship between MongoDB, Mongoose schemas and JavaScript functions. However, completing each exercise helped me understand how these components work together.

Overall, this lab improved my understanding of database management and prepared me for developing backend applications that interact with MongoDB.

## Week 5 Reflection

### Express.js and REST API Development

In Week 5, I learned how to develop a web server using Express.js and connect it to MongoDB. The lab focused on creating routes, handling HTTP requests and performing CRUD operations through a REST API.

### Creating an Express Server

![Express Server](Week_5/expressserver.png)

The screenshot above shows the Express server created and tested during the practical exercise.

### Retrieving Student Information

![Student ID 1](Week_5/getstudentid_1.png)

![Student ID 2](Week_5/getstudentid_2.png)

![Student ID 3](Week_5/getstudentid_3.png)

![Student ID 4](Week_5/getstudentid_4.png)

The screenshots above show how I tested the retrieval of student information using different student IDs. This exercise helped me understand how route parameters can be used to retrieve specific information.

### Student Registration Form

![Student Registration Form](Week_5/student%20registrationform.png)

The screenshot above shows the student registration form used to collect information from the user.

![Student Form POST Response](Week_5/Student_Form_POST_Response.png)

The screenshot above shows the response returned by the server after submitting the student registration form using a POST request.

### Connecting Express to MongoDB

After completing the Express routing exercises, I connected the server to MongoDB and developed REST API endpoints to perform CRUD operations on person records.

### Retrieving All Persons

![Retrieve All Persons](Week_5/MongoDB_GET_All_Persons.png)

The screenshot above shows the retrieval of person records from MongoDB through a GET request.

### Retrieving a Person by ID

![Retrieve Person by ID](Week_5/getpersonbyid.png)

The screenshot above shows how I retrieved an individual person record using its unique MongoDB ID.

### Adding a New Person

![POST Person](Week_5/postperson.png)

The screenshot above shows how I sent a POST request to add a new person record to the database.

![Verify New Person](Week_5/verifynewperson.png)

The screenshot above shows the verification of the newly added person record.

### Updating a Person

![Verify Updated Person](Week_5/verifyupdatedperson.png)

The screenshot above shows the verification of the updated person record after performing a PUT request.

### Deleting a Person

![Delete Person](Week_5/deleteperson.png)

The screenshot above shows how I performed a DELETE request to remove a person record from the database.

![Verify Deleted Person](Week_5/verifydeletedperson.png)

The screenshot above shows the verification carried out after deleting the person record.

### Reflection

This week's lab helped me understand how Express.js is used to develop web servers and REST APIs. I learned how to create different routes and use HTTP methods such as GET, POST, PUT and DELETE to communicate with a database.

I also learned how route parameters are used to retrieve specific records and how req.body allows the server to access information submitted through HTTP requests.

Connecting Express to MongoDB helped me understand how a backend application retrieves and modifies data. I initially found it challenging to understand how the HTTP requests worked, but testing each endpoint individually helped me identify and resolve errors.

Overall, this lab improved my understanding of backend development and how REST APIs allow applications to communicate with databases. The knowledge gained will also be useful when developing the backend of my Hospital Management System coursework.

## Week 7

### Lab Activities

#### React Project Setup

![Week 7 React Setup](Week7_React_Setup.png)

#### Task 1 - Welcome Component

![Week 7 Task 1 Welcome Component](Week7_Task1_WelcomeComponent.png)

#### Task 2 - Product VAT Calculator

![Week 7 Task 2 Product VAT](Week7_Task2_ProductVAT.png)

### Portfolio Exercise
In this portfolio task, I created a React functional component called DiscountCalculator.jsx. The purpose of the component is to calculate the final price of a product after a discount has been applied. I used productName and price as props so that the product information can be passed into the component from main.jsx.

The component includes an input box where the user can enter a discount percentage. When the Calculate Discount button is clicked, the calculateDiscount function gets the percentage entered by the user and calculates the amount to subtract from the original price. For example, I used a Laptop with a price of £800 and entered a 20% discount. The final discounted price was £640. The calculated result is displayed below the button in bold blue text so that it can be clearly seen.
![Week 7 Portfolio Discount Calculator](Week7_Portfolio_DiscountCalculator.png)

### Reflection
 I learned how to create and use functional components in React. I started by setting up a React project using Vite and running it on my local server. I then created a Welcome component and learned how to use props to pass my name from main.jsx to another component. This helped me understand how information can be passed between React components.

I also created a Product component that calculated the VAT on a product using a value entered by the user. For the portfolio task, I used what I learned from the VAT example to create a Discount Calculator. The main challenge I had was setting up the React project because the automatic npm installation initially gave me an error. I solved this by installing the dependencies manually. Overall, this week helped me understand React functional components, props, user input and how functions can be used to perform calculations and display results on a webpage.
---

## Week 8 Reflection

### Task 1 – Click Counter

In this exercise, I created a Click Counter using the React useState hook. This helped me understand how state variables are used to store values and update the user interface when a button is clicked.

![Click Counter](Week_8/Week8_Task1_ClickCounter.png)

The screenshot above shows the working Click Counter application.

### Task 2 – Emoji Counter

In the second exercise, I developed an Emoji Counter with three different reactions: Love, Like and Sad. Each reaction had its own counter, which increased whenever the corresponding button was clicked.

![Emoji Counter](Week_8/Week8_Task2_EmojiCounter.png)

The screenshot above shows the Emoji Counter displaying different reaction counts.

### Portfolio Task – My Mood Weather Widget

For my portfolio task, I developed a Mood Weather Widget that allowed users to select between Happy, Sad and Excited moods. I used React state management to update the displayed mood and its corresponding weather information.

![Happy Mood](Week_8/Happy.png)

The screenshot above shows the Mood Weather Widget when the Happy mood is selected.

![Sad Mood](Week_8/Sad.png)

The screenshot above shows the application when the Sad mood is selected.

![Excited Mood](Week_8/Excited.png)

The screenshot above shows the application when the Excited mood is selected.


### Reflection

This week's lab helped me understand how React Hooks can be used to manage state within functional components.

Through the Click Counter and Emoji Counter exercises, I learned how to use the useState hook to store values and update them when users interact with buttons. I also learned how React automatically updates the user interface when the state changes.

For my portfolio task, I applied this knowledge by developing a Mood Weather Widget. This helped me understand how conditional rendering can be used to display different information depending on the user's selected mood.

One of the challenges was understanding how state variables, event handlers and JSX work together. Completing the practical exercises helped me become more comfortable with these concepts and understand how to create interactive React components.

I also gained a better understanding of how functional components can be reused and how user interactions can be handled without reloading the entire page.

Overall, this lab improved my confidence in React development and prepared me for developing more complex frontend applications that require state management and user interaction.



## Week 9 Reflection

In Week 9, I worked on building a full-stack Employee Management System using React for the frontend and Express.js, Node.js and MongoDB for the backend. I created and tested different React components for viewing employees, adding new employees and updating employee salaries. I also used React Router to navigate between the different components.

### Employee List

I tested the **Employee List** component which uses the Fetch API to retrieve employee records from the REST API. The records stored in MongoDB were successfully displayed in a table showing the employee's name, age, gender and salary.

![**Screenshot: Week9_EmployeeList.png**](Week9/Week9_EmployeeList.png)

### Add Employee

I tested the **Add Employee** component by entering the details of a new employee called John Test. When I submitted the form, the application displayed the message **"Employee inserted successfully"**. I then checked the Employee List and confirmed that the new employee had been added to the database.

![**Screenshot: Week9_AddEmployee.png**](Week9/Week9_AddEmployee.png)

### Update Employee

I also tested the **Update Employee** component by changing the salary of all male employees to £5500. The application returned the message **"Matched 2 record(s), Updated 2 record(s)"**. I checked the Employee List afterwards and confirmed that the salaries had been updated successfully.
![Week9_UpdateEmployee.png](Week9_UpdateEmployee.png)

### Portfolio Task – Employee Counter

For the portfolio task, I created a new React functional component called EmployeeCounter. I used `useState` to store the employee count and `useEffect` to call the `/api/persons/count` REST API when the component loads. The API returns the total number of employee records stored in MongoDB, and the component displays this number on the page.

When I tested the component, it displayed **Total Employees: 3**, which matched the number of employees stored in the database.

![Week 9 Employee Count](Week9_EmployeeCount.png)

### Reflection

This week helped me understand how the frontend and backend of a web application communicate through REST APIs. I gained more experience using React components, React Router, `useState`, `useEffect` and the Fetch API. I also learned how React can retrieve data from an Express backend and display information stored in MongoDB. Building and testing the Employee Counter helped me understand more clearly how a React component can request data from an API and update the user interface with the result.


## Week 10 Reflection

### Single Page MERN Application – Online Book Library

In Week 10, I developed a full-stack Online Book Library application using MongoDB, Express, React and Node.js (MERN). The purpose of this lab was to understand how the frontend and backend of a web application communicate using Axios and REST APIs to perform CRUD operations.

I started by setting up the backend application and installing the required dependencies, including Express, Mongoose, MongoDB, CORS and dotenv. I configured my MongoDB Atlas connection using a .env file to protect my database credentials.

I also created a Mongoose schema to define the structure of the book collection, including the book title, author, publication year, topic and format.

![Book Schema](Week10/Week10_BookSchema.png)

The screenshot above shows the Mongoose schema used to define the structure of the book records stored in MongoDB.

![Backend Connection](Week10/Week10_BackendConnection.png)

The screenshot above shows the successful connection to MongoDB Atlas and the Express server running on port 5000.

### Backend REST API Testing

I configured the Express server with different routes to add, retrieve, update and delete books. Before developing the frontend, I tested the backend routes using PowerShell and the built-in browser in Visual Studio Code.

![About Route](Week10/Week10_AboutRoute.png)

The screenshot above shows the about route returning application information and the total number of books in the database using the countDocuments() method.

![Add Book](Week10/Week10_AddBook.png)

The screenshot above shows how I used a POST request in PowerShell to add a new book to MongoDB.

![Retrieve All Books](Week10/Week10_AllBooks.png)

The screenshot above shows the successful retrieval of book records from MongoDB using the allbooks endpoint.

![Retrieve Book by ID](Week10/Week10_GetBookByID.png)

I also tested how to retrieve an individual book using its unique MongoDB ID and the findById() method.

![Update Book](Week10/Week10_UpdateBookVerified.png)

The screenshot above shows the updated book details after changing the book title, publication year and format using the findByIdAndUpdate() method.

![Delete Book](Week10/Week10_DeleteBookVerified.png)

The screenshot above shows an empty array after deleting the test book, confirming that the delete operation was successful.

### Frontend Development

After completing the backend, I created the frontend application using React and Vite. I installed Axios, Bootstrap and React Router to support communication with the backend, styling and navigation between the different components.

I used five main React components in the application:

- AddBook.jsx – Adds new books to the database.
- BookUpdate.jsx – Retrieves and updates existing book records.
- Delete_Book.jsx – Deletes selected book records.
- DisplayData.jsx – Displays the book records in a table.
- DsplyBk_fncCompt.jsx – Retrieves book records from the backend using Axios.

I configured the routes in App.jsx using BrowserRouter, Routes, Route and Link. This allowed users to navigate between different parts of the application without reloading the entire page.

![Frontend Interface](Week10/Week10_FrontendInterface.png)

The screenshot above shows the initial Online Book Library frontend interface developed using React and Bootstrap.

### Communication Between Frontend and Backend

I used Axios to establish communication between the React frontend running on port 5173 and the Express REST API running on port 5000.

I learned how to use axios.get() to retrieve book records and axios.post() to add, update and delete records. The data entered into the React form was stored in state variables using the useState hook and sent to the backend in JSON format.

I also used the useEffect hook to retrieve existing data from the backend and useParams to access the unique ID of a selected book when updating or deleting a record.

The Express server received the requests, while Mongoose handled the database operations in MongoDB.

### Frontend CRUD Operations

![Add Book Success](Week10/Week10_FrontendAddBookImproved.png)

The screenshot above shows the improved Add Book form with a successful submission notification, visible publication year and a disabled submission button while processing the request.

![Update Book Success](Week10/Week10_FrontendUpdateBookSuccess.png)

The screenshot above shows the successful update of an existing book through the React frontend. I also added automatic navigation back to the book list after a successful update.

![Delete Book Confirmation](Week10/Week10_FrontendDeleteConfirmation.png)

I improved the delete component by adding a confirmation screen to prevent users from accidentally deleting a book. Users can either confirm the deletion or cancel the operation.

![Delete Book Success](Week10/Week10_FrontendDeleteSuccess.png)

The screenshot above shows the success notification after deleting a book through the frontend.

![Final Book List](Week10/Week10_FrontendDeleteVerified.png)

The screenshot above shows the remaining book records after successfully completing the frontend CRUD operations.

### Challenges Encountered

During this lab, I encountered several challenges. Initially, PowerShell prevented me from running npm commands due to its execution policy. I resolved this by using npm.cmd instead.

I also experienced an error during the automatic installation of the Vite application. I resolved this by manually installing the frontend dependencies and starting the development server.

Another challenge was that the original Add Book component did not display a success notification after submitting a book. This caused me to submit the same book multiple times, creating duplicate records in the database.

To resolve this, I modified the component using async/await and try/catch to provide success and error notifications. I also added automatic form resetting and disabled the submission button while processing the request.

I applied similar improvements to the Update Book component and introduced a confirmation screen for the Delete Book component. These changes helped improve the functionality and usability of the application.

### Application to My Coursework

For my Hospital Management System group coursework, I would plan to create six main React components:

1. AddPatient.jsx – To register new patients.
2. DisplayPatients.jsx – To display patient records.
3. UpdatePatient.jsx – To update patient information.
4. DeletePatient.jsx – To delete patient records.
5. SearchPatient.jsx – To search and filter patient records.
6. DepartmentStatistics.jsx – To display aggregated patient information by department.

The components would communicate with the backend REST API using Axios and retrieve or modify patient information stored in MongoDB.

The knowledge gained from this lab will help me understand how the frontend and backend of our Hospital Management System work together.

### Reflection

This week's lab helped me develop a better understanding of full-stack web application development using the MERN stack. I learned how to configure a backend REST API, connect MongoDB to an Express server and develop a React frontend that communicates with the backend using Axios.

I also gained practical experience using React hooks, React Router, asynchronous JavaScript functions and CRUD operations. Testing the backend separately before connecting the frontend helped me understand how to identify and resolve errors more effectively.

Overall, this lab improved my confidence in developing full-stack applications and helped me understand the importance of error handling, form validation, user feedback and protecting database credentials. I was particularly pleased that I was able to improve the original application by adding success notifications, confirmation messages and other usability features.

### GitHub Repository

[Week 10 – Online Book Library Application]### GitHub Repository

[Week 10 – Online Book Library Application]
(https://github.com/successobj/CN5006_LAB_4/tree/main/Week10)



