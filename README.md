# DevOps Assignment – Containerized Node.js Application with MongoDB and Redis

## Introduction

This repository contains my implementation of the DevOps assignment to containerize a Node.js application and run it alongside MongoDB and Redis using Docker Compose.

While completing this task, my goal was not only to meet the assignment requirements but also to structure the project in a way that reflects how a small backend service might be containerized and deployed in a real DevOps environment.

The project demonstrates how multiple services can be containerized, connected through Docker networking, configured through environment variables, and orchestrated using Docker Compose.

---

# Assignment Goals

The main objectives of this assignment were:

* Containerize a Node.js backend application
* Run the application alongside MongoDB and Redis
* Configure the system using environment variables
* Use Docker Compose to orchestrate multiple services
* Ensure MongoDB data persists across container restarts

---

# My Implementation Approach

When approaching this assignment, I tried to treat it as a small real-world backend service rather than only implementing the minimum requirements.

My focus was on:

* Clear service separation
* Maintainable configuration
* Demonstrating container orchestration
* Showing how caching and persistence layers interact with an application

To achieve this, the system was designed around three containers working together.

---

# System Architecture

The application runs as a multi-container setup managed by Docker Compose.

The system consists of the following services:

### Node.js Application

Handles incoming requests and interacts with both MongoDB and Redis.

### MongoDB

Acts as the primary persistent data store.

### Redis

Acts as an in-memory cache layer to reduce repeated database queries.

Application flow:

```
Browser Request
       |
       v
Node.js Application (Port 8090)
       |
       |---- MongoDB (persistent storage)
       |
       |---- Redis (cache layer)
```

Docker Compose automatically creates a network allowing containers to communicate using service names.

---

# Project Structure

The project follows the structure defined in the assignment:

```
node-devops-project
│
├── app.js
├── package.json
├── Dockerfile
├── docker-compose.yml
├── .env
└── README.md
```

---

# Application Functionality

The application exposes the following endpoints:

| Endpoint  | Method | Purpose                                               |
| --------- | ------ | ----------------------------------------------------- |
| `/`       | GET    | Displays a simple UI to interact with the application |
| `/health` | GET    | Verifies that MongoDB and Redis are reachable         |
| `/data`   | POST   | Inserts data into MongoDB                             |
| `/data`   | GET    | Retrieves stored data with Redis caching              |

The UI allows basic interaction with the system to demonstrate:

* Data insertion into MongoDB
* Data retrieval
* Redis caching behavior

---

# Environment Configuration

Application configuration is handled through environment variables stored in the `.env` file.

Example configuration:

```
APP_PORT=8090
MONGO_URI=mongodb://mongo:27017/devopsdb
REDIS_HOST=redis
REDIS_PORT=6379
```

This ensures the application can run in different environments without code changes.

---

# Dockerfile

The Dockerfile builds the container image for the Node.js application.

The image:

* Uses an official Node.js runtime
* Installs required dependencies
* Copies application files
* Exposes the application port
* Starts the Node.js server

The goal was to keep the container lightweight and focused only on running the application.

---

# Docker Compose Setup

Docker Compose is used to orchestrate the services.

Three services are defined:

### Application Container

Builds the Node.js application image and exposes port **8090**.

### MongoDB Container

Uses the official MongoDB image and mounts a Docker volume for persistent storage.

### Redis Container

Uses the official Redis image and exposes the default Redis port.

All containers run on the same Docker network created automatically by Docker Compose.

---

# Data Persistence

MongoDB data persistence is handled using Docker volumes.

```
volumes:
  mongo_data:
```

This ensures that database data remains intact even if containers are stopped or recreated.

---

# Container Health Checks

Health checks are configured for the containers to ensure that services are functioning correctly.

The Node.js container exposes a `/health` endpoint that checks connectivity with MongoDB and Redis.

Docker uses this endpoint to determine whether the container is healthy.

---

# Running the Application

To run the project:

```
docker compose up --build
```

After the containers start, the application can be accessed at:

```
http://localhost:8090
```

---

# Verifying the Setup

The following commands can be used to verify the environment:

Check running containers:

```
docker compose ps
```

View container logs:

```
docker compose logs -f
```

These commands help confirm that all services are running and communicating properly.

---

# Additional Improvements Implemented

Along with the required functionality, the following improvements were added:

* Container health checks
* Docker restart policies
* Redis caching for repeated queries
* MongoDB persistent storage using Docker volumes
* Environment-based configuration
* Simple UI to demonstrate database interaction

---

# Conclusion

This assignment demonstrates how Docker and Docker Compose can be used to run a small multi-service application in a reproducible environment.

By containerizing the Node.js application and connecting it with MongoDB and Redis, the system simulates a simple backend architecture commonly used in modern DevOps workflows.

Thank you for reviewing this implementation.

