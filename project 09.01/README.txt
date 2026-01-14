# Minion Market

Minion Market is a frontend marketplace project built to simulate user authentication, point-based purchases, and basket management.  
The project is designed as a **QA and frontend logic showcase**, focusing on state handling and testability.

The application intentionally does **not** use a backend yet.  
All data is stored locally using `localStorage` to simulate real-world application flows.

---

## Project Goals

- Practice frontend application logic
- Simulate authentication and session handling
- Implement point-based transactions
- Build a testable UI suitable for QA and automation

---

## Features

### Authentication
- Sign up with email and password
- Login and logout functionality
- Session persistence using `localStorage`
- Protected user page for authenticated users

### Points System
- Users receive **100 Minion Points** on signup
- Each product has a different point cost
- Points are deducted on purchase
- Points are refunded when items are removed or the basket is cleared

### Basket
- Add items to basket
- Remove individual items
- Clear the entire basket
- Basket state persists on page refresh

### Gallery
- Grid-based gallery layout
- Buy button disabled when user is not logged in
- Placeholder images (real images planned later)

---

## Technical Overview

### Frontend
- HTML5
- CSS3 (modular structure: global styles and page-specific styles)
- Vanilla JavaScript

### State Management
- `localStorage` is used to store:
  - Registered users
  - Session information
  - Basket and point data

### No Backend (By Design)
This project intentionally avoids backend complexity to focus on:
- logic correctness
- UI state handling
- testability
