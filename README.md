# Personal Blog API

A **backend API** built with **Node.js, Express, and MongoDB** that allows users to register, log in, and manage blog posts. This project focuses on **authentication, authorization, and role-based access control**, letting public users view posts while authenticated users manage their own posts.

---

## Postman Collection

You can test all endpoints using the Postman collection:

[Open in Postman](https://anakwaprince204-9892628.postman.co/workspace/Prince-Anakwa's-Workspace~ca5f0e1c-8655-4421-84cb-a10bee3ccaf2/collection/49010749-d988e516-1e60-4d6c-95d7-fa6433a77c48?action=share&source=collection_link&creator=49010749)

---

## Features

- **User Authentication:** Register and log in securely.  
- **Role-Based Access:** Public users can view posts; authenticated users can create, update, and delete their own posts.  
- **CRUD for Blog Posts:** Full management of blog content.  
- **Public Post View:** A dedicated route for public users to see posts.  

---

## Tech Stack

- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (Mongoose)  
- **Authentication:** JWT (JSON Web Tokens)  

---

## Installation

1. **Clone the repo**
   ```bash
   git clone https://github.com/P-cyber162/Personal-Blog-API.git
   cd Personal-Blog-API
````

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create a `.env` file** in the root:

   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

4. **Start the server**

   ```bash
   npm run dev
   ```

   The API will run on `http://localhost:3000`.

---

## API Endpoints

### Authentication

| Method | Endpoint              | Description         |
| ------ | --------------------- | ------------------- |
| POST   | `/api/v1/auth/signup` | Register a new user |
| POST   | `/api/v1/auth/login`  | Log in a user       |

### Blogs

| Method | Endpoint               | Description                       |
| ------ | ---------------------- | --------------------------------- |
| GET    | `/api/v1/blogs/public` | View all posts (public)           |
| GET    | `/api/v1/blogs`        | Get all posts (authenticated)     |
| GET    | `/api/v1/blogs/:id`    | Get a single post by ID           |
| POST   | `/api/v1/blogs`        | Create a new post (auth required) |
| PATCH  | `/api/v1/blogs/:id`    | Update a post (owner only)        |
| DELETE | `/api/v1/blogs/:id`    | Delete a post (owner only)        |

---

## Author

**Prinz Cyber** – [GitHub](https://github.com/P-cyber162)

---

## License

This project is **open source** under the [MIT License](LICENSE).

```

If you want, I can also make a **more GitHub-friendly version with badges, quick start, and clean sections** that will look professional on your repo homepage. Do you want me to do that?
```
