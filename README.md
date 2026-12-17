# Chatify — Real-Time Chat Application

A real-time one-to-one and group chat application built with **Java**, **Spring Boot**, **WebSocket (STOMP)**, **Spring Data JPA / Hibernate**, and **MySQL**.

## Features
- Real-time one-to-one messaging via WebSocket (STOMP)
- Group chat rooms
- Persistent message storage with MySQL and JPA/Hibernate

## Tech Stack
- **Backend:** Java, Spring Boot, WebSocket (STOMP), Spring Data JPA (Hibernate)
- **Database:** MySQL
- **Frontend:** HTML, CSS, JavaScript

## Getting Started

1. Clone the repository:
   ```bash
   git clone [https://github.com/sonu-vishwa/Chatify.git](https://github.com/sonu-vishwa/Chatify.git)
   ```

2. Create a MySQL database and update `Chatify/src/main/resources/application.properties` with your database URL, username, and password.

3. Navigate into the project folder and run the application:
   ```bash
   cd Chatify/Chatify
   ./mvnw spring-boot:run
   ```
