# AEM Backend API

## Overview

This backend was developed using NestJS to support the AEM Dashboard application.

## Technologies Used

- NestJS
- TypeScript
- JWT Authentication
- Node.js
- NPM

## Features

- User login endpoint
- JWT Bearer Token generation
- Protected profile endpoint
- Dashboard API endpoint
- Authentication using JWT Guard

## Test Credentials

Email:
user@aemenersol.com

Password:
Test@123

## Install Dependencies

```bash
npm install
```

## Run the Server

```bash
npm run start
```

The server will run at:

```
http://localhost:3000
```

## API Endpoints

### Login

```
POST /auth/login
```

Example request:

```json
{
  "username": "user@aemenersol.com",
  "password": "Test@123"
}
```

Returns:

```json
{
  "token": "<jwt-token>"
}
```

### Dashboard

```
GET /dashboard
```

Requires:

```
Authorization: Bearer <jwt-token>
```

### Profile

```
GET /profile
```

Requires:

```
Authorization: Bearer <jwt-token>
```

## Author

Developed by **Nurzulaikha Binti Khamir** for the AEM Energy Solutions Technical Assessment.