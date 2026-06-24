# Admin Portal Documentation

## Overview
This is the administration panel for the TechbyHIT website. It allows authorized users to manage projects, clients, payments, content, and system users.

## Access
- **Login URL**: `/admin-login.html`
- **Default Credentials**:
    - Username: `admin`
    - Password: `TechbyHIT@2024`

> **Note**: These credentials create a default "Super Admin" user in your browser's Local Storage on first load. You should create your own user and delete the default one if this was a production environment.

## Features

### 1. User Management
- **Add User**: Create new admins with specific roles (Super Admin, Admin, Manager).
- **Edit/Delete**: Manage existing users.
- **Roles**:
    - *Super Admin*: Full access.
    - *Admin*: Can manage content and projects.
    - *Manager*: Read-only access to sensitive settings (simulated).

### 2. Project Management
- Track projects with status (Active, Pending, Completed).
- Assign clients and services.
- Set budgets and due dates.

### 3. Client Management
- specifics database of clients.
- formatting for phone and email.

### 4. Mock Data Persistence
- All data is stored in the browser's `localStorage`.
- **Warning**: Clearing your browser cache will remove all created users and data!

## Troubleshooting
- **Login not working?** Clear your browser's application data/local storage for this site and reload to reset the default admin user.
- **Mobile Menu**: Use the "Menu" button on smaller screens to access navigation.

## Feedback
For issues or feature requests, use the "Messages" section or contact the development team.
