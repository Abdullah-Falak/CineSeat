# CineSeat Business Rules

This document outlines the core business logic and validation rules for the CineSeat Cinema and Bus booking system. These rules are adapted from the QuickBite guide for STQA testing scenarios.

## 1. User Account Rules
- **Registration**: Requires a valid Name, Email (must contain @), and Password (min 6 characters).
- **User Types**: Regular, Student, and Member.
- **Authentication**: Login requires matching email and password.

## 2. Cinema Booking Rules
- **Seat Categories**:
  - Silver: Rs. 500
  - Gold: Rs. 800
  - Platinum: Rs. 1200
- **Booking Limit**: Maximum 6 tickets per booking.
- **Discounts**:
  - **Coupon `SAVE10`**: 10% discount if the total subtotal is >= Rs. 2,000.
  - **Member Discount**: Additional 5% discount for registered Members.
  - **Student Discount**: 15% discount for students (requires student ID verification, simulated).
- **Availability**: Seats cannot be double-booked.

## 3. Bus Booking Rules
- **Bus Types**:
  - AC Bus: Base Price + 20%
  - Non-AC Bus: Base Price
- **Age-Based Discount**:
  - Senior Citizen (Age > 60): 15% discount on the ticket price.
- **Booking Limit**: Maximum 4 tickets per booking.
- **Routes**: Fixed prices based on distance (e.g., City A to B: Rs. 1,000).

## 4. Testing Scenarios (STQA Focus)
- **Equivalence Partitioning (EP)**:
  - Ticket quantity (0, 1-6, >6).
  - Age for discounts (0-5, 6-60, >60).
- **Boundary Value Analysis (BVA)**:
  - Subtotal for `SAVE10` (Rs. 1,999, 2,000, 2,001).
  - Password length (5, 6, 7).
- **Decision Table**:
  - Membership + Coupon + Student status combinations.
- **Error Handling**:
  - Invalid email format.
  - Booking more seats than available.
  - Using expired or invalid coupons.

## 5. UI/UX Requirements
- **Theme**: Dark Red (#8B0000) and Gold (#D4AF37).
- **Responsiveness**: Mobile-first design, works on both phone and desktop.
