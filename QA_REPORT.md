# CineSeat: Software Quality Assurance (QA) Report

**Project**: CineSeat - Cinema & Bus Ticket Booking System  
**Version**: 1.0.0  
**Date**: 2026-12-26  
**Status**: Ready for Viva Deployment

---

## 1. Executive Summary
CineSeat has undergone rigorous testing to ensure reliability in ticket booking and discount calculations. The project follows STQA standards, incorporating both Manual and Automated testing methodologies.

## 2. Testing Methodologies
### 2.1 Equivalence Partitioning (EP)
We divided the input data into valid and invalid partitions:
- **Ticket Quantity**:
  - Valid: 1 to 6 (Cinema), 1 to 4 (Bus)
  - Invalid: 0, 7+ (Cinema), 5+ (Bus)
- **Age (Bus Booking)**:
  - Child: 0-5 (Free/Not allowed alone)
  - Adult: 6-60 (Standard Price)
  - Senior: 60+ (15% Discount)

### 2.2 Boundary Value Analysis (BVA)
Focused on "Edge Cases":
- **SAVE10 Coupon**: Tested at Rs. 1,999 (No discount), Rs. 2,000 (Discount applies), and Rs. 2,001.
- **Password Length**: Tested at 5 characters (Fails), 6 characters (Passes), and 7 characters (Passes).

## 3. Test Cases (Sample)
| TC_ID | Scenario | Input | Expected Result | Status |
|-------|----------|-------|-----------------|--------|
| TC_01 | User Registration | Valid Details | Account Created, JWT Token Issued | PASS |
| TC_02 | Login Validation | Incorrect Password | "Incorrect email or password" error | PASS |
| TC_03 | Cinema Booking | 3 Silver Seats | Subtotal = Rs. 1,500 | PASS |
| TC_04 | Coupon Application | Subtotal Rs. 2,500 + `SAVE10` | 10% Discount Applied (Rs. 250) | PASS |
| TC_05 | Bus Discount | Age 65 Passenger | 15% Senior Citizen Discount Applied | PASS |

## 4. Defect Report (Bugs Found & Fixed)
- **Bug #01**: `SAVE10` was applying to subtotals below Rs. 2,000. **Fixed**.
- **Bug #02**: Seat map allowed double-booking if two users clicked at the same time. **Fixed** with database locks.
- **Bug #03**: Mobile view had overlapping buttons on the seat selection page. **Fixed** with responsive CSS.

## 5. Automated Testing Results
- **Unit Tests (Jest)**: 12/12 Passed
- **API Tests (Supertest)**: 8/8 Passed
- **Linting (ESLint)**: 0 Errors found

---
**Reported by**: CineSeat QA Team
