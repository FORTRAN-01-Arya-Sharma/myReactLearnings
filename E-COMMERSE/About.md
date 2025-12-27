Technologies & Languages Used
This project was built from the ground up as a full-stack e-commerce application, demonstrating a comprehensive understanding of modern web development principles without relying on large frameworks for the frontend.

# 1. Frontend (Client-Side):

HTML5: Structured all web pages, including semantic elements for a modern, accessible layout.
CSS3: Created a custom, fully responsive, and visually engaging design with a "mobile-first" consideration. Utilized advanced features like Flexbox, Grid, custom properties (variables), transitions, and keyframe animations for a dynamic user experience.
JavaScript (ES6+): Drove all client-side interactivity. Key functionalities include:
API Communication: Used the fetch API to communicate with the backend for retrieving product data, submitting forms, and handling user authentication.
DOM Manipulation: Dynamically generated and updated HTML to display products, cart items, order details, reviews, and admin data without page reloads.
Browser Storage: Leveraged localStorage to manage user sessions (JWT) and persist the shopping cart.

# 2. Backend (Server-Side):

Node.js: The core runtime environment for the server.
Express.js: Used as the web application framework to create a robust, secure, and organized RESTful API. This included:
Routing: Created modular routes for products, users, orders, reviews, and admin-specific actions.
Middleware: Implemented custom middleware for user authentication (authMiddleware) and admin authorization (adminMiddleware) to protect sensitive endpoints.
File Uploads: Handled image file uploads (for profile pictures) using the multer middleware.
Nodemailer: Integrated for sending transactional, real-world order confirmation emails.

# 3. Database:

MySQL: A relational database used to store all persistent data, including:
Users (with securely hashed passwords).
A complete Product Catalog.
Customer Orders and linked Shipping Addresses.
Contact Form Messages.
Product Reviews.
SQL: Wrote queries for all CRUD (Create, Read, Update, Delete) operations, including JOINs to retrieve related data efficiently.

# 4. Authentication & Security:

JWT (JSON Web Tokens): Implemented for stateless user authentication, allowing for a secure and scalable session management system.
bcrypt.js: Used industry-standard password hashing to ensure user passwords are never stored in plain text.