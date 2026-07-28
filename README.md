# 🏠 RealEstate — Role-Based Real Estate Management Platform

**RealEstate** is a proposed full-stack web application designed to digitize and simplify property discovery and management. The platform aims to provide dedicated portals for **Clients, Agents, and Administrators**, allowing each type of user to access features relevant to their role.

The project is planned around a **multi-client architecture**, consisting of three independent React applications connected to a centralized Node.js and Express backend.

---

## 📌 Project Overview

Traditional real estate processes often involve fragmented communication between property seekers, agents, and administrators. **RealEstate** aims to bring these interactions into a unified digital platform.

The system will provide three dedicated interfaces:

* **Client Portal** — For users to browse, search, and view property listings.
* **Agent Portal** — For real estate agents to manage property listings, interact with clients, and track leads.
* **Admin Portal** — For administrators to manage users, oversee listings, and monitor platform activities.

All three portals are planned to communicate with a centralized backend responsible for authentication, authorization, business logic, and database operations.

---

## 🎯 Objectives

### 1. Role-Based Portals

The project aims to provide specialized interfaces for three categories of users.

**Clients**

* Browse available properties
* Search and explore property listings
* View detailed property information
* Access a dedicated client interface

**Agents**

* Add and manage property listings
* Manage property-related information
* Interact with potential clients
* Track leads through an agent dashboard

**Administrators**

* Manage users and platform data
* Monitor property listings
* Oversee platform activities
* Maintain centralized administrative control

### 2. Streamlined Property Management

To create a seamless flow between property posting by agents and property discovery by clients.

### 3. Secure Authentication

To ensure secure access and data privacy using modern authentication mechanisms, including:

* JSON Web Tokens (JWT)
* Password hashing using BcryptJS
* Google OAuth
* Role-based access control

### 4. Modern User Experience

To develop a responsive and interactive user interface using modern frontend technologies, smooth animations, and intuitive navigation.

---

## ✨ Proposed Features

* Separate Client, Agent, and Admin portals
* Role-based authentication and authorization
* Google OAuth integration
* JWT-based authentication
* Secure password hashing
* Property listing and management
* Property browsing and discovery
* Agent dashboard
* Lead management
* Administrative control panel
* Centralized REST API
* MongoDB database integration
* Responsive user interface
* Smooth animations and scrolling

---

## 🏗️ Proposed System Architecture

The application is planned to follow a multi-client architecture:

```text
                ┌─────────────────────┐
                │    Client Portal    │
                │  React + TypeScript │
                └──────────┬──────────┘
                           │
                           │
                ┌──────────▼──────────┐
                │                     │
                │   Node.js/Express   │
                │      REST API       │
                │                     │
                └──────────┬──────────┘
                           │
                           ▼
                    ┌───────────┐
                    │  MongoDB  │
                    └───────────┘
                           ▲
                           │
             ┌─────────────┴─────────────┐
             │                           │
┌────────────┴────────┐       ┌──────────┴──────────┐
│    Agent Portal     │       │    Admin Portal     │
│ React + TypeScript  │       │ React + TypeScript  │
└─────────────────────┘       └─────────────────────┘
```

Each frontend application will communicate with the same backend API, while access to resources and functionality will be controlled according to the authenticated user's role.

---

## 💻 Technologies Planned

### Frontend

| Technology      | Purpose                           |
| --------------- | --------------------------------- |
| React 19        | Frontend framework                |
| TypeScript      | Type-safe application development |
| Vite            | Development and build tool        |
| Tailwind CSS v4 | Styling and responsive design     |
| React Router v7 | Client-side routing               |
| Framer Motion   | UI animations and transitions     |
| Lenis           | Smooth scrolling                  |
| Lucide React    | Icons                             |
| Google OAuth    | Google authentication             |
| ESLint          | Code quality and linting          |
| Oxlint          | JavaScript/TypeScript linting     |

### Backend

| Technology          | Purpose                            |
| ------------------- | ---------------------------------- |
| Node.js             | Server runtime                     |
| Express.js          | Backend framework and REST API     |
| TypeScript          | Type-safe backend development      |
| MongoDB             | NoSQL database                     |
| Mongoose            | MongoDB ODM                        |
| JWT                 | Authentication and authorization   |
| BcryptJS            | Password hashing                   |
| Google Auth Library | Google authentication verification |
| Nodemon             | Development server auto-reloading  |
| ts-node             | TypeScript execution               |

---

## 🔐 Proposed Authentication & Authorization

The platform is planned to support traditional credential-based authentication as well as Google OAuth.

For credential-based authentication, passwords will be hashed using **BcryptJS**, while **JWT tokens** will be used for authenticated sessions and authorization.

Google authentication is planned using `@react-oauth/google` on the frontend and Google Auth Library on the backend.

Role-based authorization will ensure that users can access only the functionality permitted for their respective roles.

```text
User Authentication
        │
        ▼
   Login / OAuth
        │
        ▼
     JWT Token
        │
        ▼
 Role Verification
    ┌───┼───┐
    ▼   ▼   ▼
 Client Agent Admin
```

---

## 🔄 Proposed Application Workflow

```text
                       RealEstate
                           │
                    Authentication
                           │
             ┌─────────────┼─────────────┐
             │             │             │
             ▼             ▼             ▼
          Client         Agent         Admin
             │             │             │
             ▼             ▼             ▼
          Browse        Manage         Manage
        Properties      Listings        Users
             │             │             │
             ▼             ▼             ▼
          Property       Leads        Platform
           Details                    Monitoring
```

The proposed workflow allows agents to publish and manage property information through the Agent Portal. Property data will be managed through the centralized backend and made accessible to clients through the Client Portal. Administrators will oversee users, listings, and platform activities through the Admin Portal.

---

## 👥 Team Members

| Name           | UID        |
| -------------- | ---------- |
| Samrat Saha    | 25MCC20059 |
| Barsha Mahajan | 25MCC20058 |
| Deepsa Baidya  | 25MCC20004 |

---

## 🚀 Future Scope

The project may later be extended with features such as:

* Advanced property search and filtering
* Personalized property recommendations
* Saved and favourite properties
* Direct client-agent communication
* Appointment scheduling for property visits
* Property comparison
* Map and location integration
* Image and media management
* Lead analytics for agents
* Administrative analytics dashboard
* Email and push notifications
* Cloud deployment and scalable storage

---

## 📚 Academic Project

This project is being developed as a **Minor Project** as part of the academic curriculum.

The project aims to demonstrate practical implementation of concepts including:

* Full-stack web development
* Multi-client web architecture
* REST API development
* Database integration
* Authentication and authorization
* Role-based access control
* Modern frontend development
* TypeScript-based application development

---

## 📄 License

This project is intended for **educational and academic purposes**.
