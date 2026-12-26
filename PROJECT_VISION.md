# CineSeat: Cinema & Bus Ticket Booking System

## Overview
CineSeat is a high-end, professional MERN stack application designed for the Software Testing and Quality Assurance (STQA) lab. It integrates multiple ticketing modules with an emphasis on rigorous testing, security, and a modern user experience.

## Theme & Design
- **Primary Colors**: Dark Red (`#8B0000`) and Gold (`#D4AF37`).
- **Style**: Minimalist, professional, and responsive (Mobile & Desktop).
- **Branding**: "CineSeat" - where luxury meets convenience.

## Core Modules
### 1. Cinema Booking
- **Features**: Movie listings, dynamic seat maps, category-based pricing (Silver, Gold, Platinum).
- **Logic**: Real-time availability, booking time-outs, and multi-ticket discounts.

### 2. Bus Booking
- **Features**: Route management, AC/Non-AC selection, specific seat picking.
- **Logic**: Age-based discounts (Senior Citizens), distance-based pricing.

### 3. Integrated Transport (Coming Soon)
- **Modules**: Plane and Train ticketing.
- **Implementation**: High-fidelity "Coming Soon" pages with teaser features to maintain a full-project feel.

## STQA Integration (The Core Focus)
Every feature is built to demonstrate testing methodologies:
- **Equivalence Partitioning (EP)**: Applied to ticket quantities, age inputs, and price calculations.
- **Boundary Value Analysis (BVA)**: Crucial for password lengths, coupon limits, and seat capacities.
- **Decision Tables**: Used for complex discount logic (Member + Coupon + Student status).
- **Basis Path Testing**: Implemented in the backend controllers for reliable routing and booking logic.

## Technical Stack
- **Frontend**: React.js, Tailwind CSS (for the Red/Gold theme), Framer Motion (for smooth UI).
- **Backend**: Node.js, Express.js (REST API architecture).
- **Database**: MongoDB (User profiles, bookings, schedules).
- **Testing**: Jest (Unit/Integration), Supertest (API), ESLint (Static Analysis).

## Navigation Structure
1. **Home**: High-impact landing page with quick links to all services.
2. **Movies**: Browse and book cinema tickets.
3. **Transport**: Bus booking interface and Plane/Train leads.
4. **My Bookings**: Personal dashboard for users.
5. **Admin Portal**: Secret dashboard for managing schedules and viewing test logs.
6. **Test Lab**: A dedicated page for the Viva examiner to see automated test results and coverage.
