# Gym Membership Backend

The backend API for a gym membership system is what this project provides. Gym check-ins can be recorded and payments that are simulated can be made. Memberships can be joined and plans for memberships can be viewed by an individual. Secure login and registration are also enabled within Gym Membership Backend.

MySQL, Express and Node.js were utilised to build the backend. Using bcrypt to hash passwords appears to provide safety whilst athentication is managed via JSON Web Tokens within HttpOnly cookies. Queries, middleware, routes and controllers are utilised to ensure the code remains organised. It is said that this structure can aid to maintain the systems order.

## Features

- Creating plans with admin protection
- Viewing check-ins of a user
- Gym check-ins
- Simulated payments
- Prevention of duplicate memberships
- Joining a membership plan
- Viewing plans for memberships
- Creation of membership plans
- Authentication using cookies
- Hashing of passwords
- Logout and login for users
- Registration for users

## How to Run

1. The dependencies should be installed:

```bash
npm install
```
