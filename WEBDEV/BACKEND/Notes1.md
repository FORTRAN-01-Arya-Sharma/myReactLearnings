-In backend we will need a language and a database to store the data.
# Notes1
- We can use javaScript for the backend.
- We can use Node.js as the runtime environment.
- We can use Express.js as the web framework.   
- We can use MongoDB as the database.
- We can use Mongoose as the ODM (Object Data Modeling) library for MongoDB.
- We can use JWT (JSON Web Tokens) for authentication.

# WHAT IS A SERVER?
- A server is a computer or system that provides data, resources, or services to other computers, known as clients, over a network.
- Servers can host websites, applications, databases, and more.

# react is a library for building user interfaces. and it has less ristrictions than frameworks like angular or vue.

# framework vs library
- A framework is a pre-built structure that provides a foundation for building applications, enforcing certain design patterns and conventions.
- A library is a collection of reusable code that can be used to perform specific tasks, but it does not impose any particular structure or design pattern on the application.

# react is a library for building user interfaces. and it has less restrictions than frameworks like angular or vue.

# what is an API(Application programming interface)?
- An API is a set of rules and protocols that allows different software applications to communicate with each other.
- APIs define the methods and data formats that applications can use to request and exchange information.


ORM- ORM (Object-Relational Mapping) is a programming technique that allows developers to interact with a database using object-oriented programming languages.

ODM- ODM (Object Data Modeling) is similar to ORM but specifically designed for NoSQL databases like MongoDB, allowing developers to work with data as objects rather than raw database records.
# what is a database?   
- A database is an organized collection of structured information or data, typically stored electronically in a computer system.
- Databases are managed by Database Management Systems (DBMS) that allow users to create, read, update, and delete data efficiently.

# DB is always in a different continent.

# what is a web framework?
- A web framework is a software framework designed to aid the development of web applications, including web services, web resources, and web APIs.

# what is a web service?
- A web service is a standardized way of integrating web-based applications using open standards such as XML, SOAP, and REST.       

# what is a web resource?
- A web resource is any resource that can be accessed over the web, such as a webpage, image, video, or document. It is typically identified by a URL (Uniform Resource Locator).

# Express is for routing and handling HTTP requests in Node.js applications.

# Mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js, providing a straightforward way to model application data and interact with the database using schemas and models.

# file structure
- The file structure of a Node.js application typically includes directories for routes, models, controllers, and configuration files.

src file has package.jason, app.js, and server.js files. , readme.md, and .gitignore files, lint files, and other configuration files.
# package.json
- The package.json file is a manifest file that contains metadata about the project, including its name, version, dependencies, scripts, and other configurations.

# index.js
- index file is the entry point of the application, where the server is started and the application is initialized.(here database connection is established and the server is started)

# app.js
- The app.js file is where the Express application is configured, including middleware, routes, and error handling. cookies, sessions, and other configurations are also set up here.

# constants.js
- The constants.js file is used to define constant values used throughout the application, such as API endpoints or configuration settings.
- enums , db-name

# Directory Structure

# DB
 - DB is a directory that contains the database-related files and configurations.
# Models
 - Models is a directory that contains the Mongoose models, which define the structure of the data stored in the database.
# Controllers
 - Controllers is a directory that contains the business logic of the application, handling requests and responses.
# Routes
 - Routes is a directory that contains the route definitions for the application, mapping URLs to controller functions.
# Middleware
 - Middleware is a directory that contains custom middleware functions for the application, such as authentication or logging.
# Config
 - Config is a directory that contains configuration files for the application, such as database connection settings or API keys.
# Utils
 - Utils is a directory that contains utility functions and helpers used throughout the application.
# Services
 - Services is a directory that contains service classes for handling business logic and interacting with external APIs or services.


              get
COMPUTER    -------->  SERVER 
            <--------
            express

when ever we will add any extra changes   Hot reloading allows you to see the changes that you have made in the code without reloading your entire app       