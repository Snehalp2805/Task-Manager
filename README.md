# Task Manager Application

## Project Description
A simple Task Manager application developed using Java, Spring Boot, HTML, CSS and JavaScript.

## Features
- Add new tasks
- View all tasks
- Mark tasks as completed
- Delete tasks
- Validate blank task titles
- Store tasks permanently using a JSON file

## Technologies Used
- Java 17
- Spring Boot
- Maven
- HTML
- CSS
- JavaScript
- JSON

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /tasks | Get all tasks |
| POST | /tasks | Add a task |
| PATCH | /tasks/{id} | Update task status |
| DELETE | /tasks/{id} | Delete a task |

## How to Run

1. Install Java 17.
2. Install Eclipse IDE.
3. Import this project as an Existing Maven Project.
4. Wait for Maven dependencies to download.
5. Run TaskManagerApplication.java.
6. Open http://localhost:8080 in your browser.

## Data Storage
Tasks are stored in the `tasks.json` file.

## Developer
Java Spring Boot Task Manager Assessment Project.