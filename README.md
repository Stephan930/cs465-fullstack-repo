Architecture

Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).
Why did the backend use a NoSQL MongoDB database?

ExpressHTML was used to handle the basic website application as well as work with JavaScript in order to implement routes and controllers and the like throughout the website so it could be navigated. 
The SPA used Angular primarily as the way to handle the admin portion of the websites, including the creation of a login system which acted as a way to withhold permission from unauthorized parties, which includes access to some of the other features like being able to add, edit, or remove trips.
A NoSQL MongoDB database was used for its scalability and compatibility with the rest of the program, including JSON data.

Functionality

How is JSON different from Javascript and how does JSON tie together the frontend and backend development pieces?

JSON was different from Javscript as it helped create objects for the frontend and backend to pass along to one another. A trip object could be created and held in the backend and then be shown in the front end, something that Javascript did not do. This is because JSON is made for being a way to specify data while Javascript uses JSON instead as a programming language.

Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.

By using Handlebars instead of HTML, the content of each page is less static and adapts to further things being added or removed, such as trips. It's the equivalent of making a variable not a constant, so to speak.

Testing

Explain your understanding of methods, endpoints, and security in a full stack application.

The HTTP methods relevant to this project are the GET, PUT, and POST methods. The API endpoints helped to communicate these commands to the server. The GET methods retrieve trip data, the PUT methods replace trip data, and the POST methods both add new trips and function as an account system for the server to manage. The security of the application relies on this account system, making users log in in order to access certain functionalities of the SPA.


Reflection

How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?

This course helped brighten my understanding about what fullstack entails, especially the fullstack development experience. I learned how to incorporate the MEAN stack into a full fledged application as well, which could prove useful.
