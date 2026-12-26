# CineSeat Test Lab

This page is designed for the examiner to quickly verify the testing logic implemented in CineSeat.

## 1. Cinema Logic (Equivalence Partitioning)
- **Category Pricing**:
  - `Silver`: Rs. 500
  - `Gold`: Rs. 800
  - `Platinum`: Rs. 1200
- **Validation**: Booking more than 6 seats will trigger a "Maximum limit reached" error.

## 2. Bus Logic (Boundary Value Analysis)
- **Senior Citizen Discount**:
  - Age 59: Standard Price
  - Age 60: Standard Price
  - Age 61: 15% Discount Applied
- **Route Pricing**: Distance-based calculation from `Base Price`.

## 3. Coupon System (Decision Table)
| Condition | Member? | Coupon `SAVE10`? | Student? | Result |
|-----------|---------|------------------|----------|--------|
| Case 1    | Yes     | No               | No       | 5% Off |
| Case 2    | No      | Yes (Subtotal 2k)| No       | 10% Off|
| Case 3    | Yes     | Yes (Subtotal 2k)| No       | 15% Off|
| Case 4    | No      | No               | Yes      | 15% Off|

## 4. Automated Tests
To run the verification suite:
1. `cd server`
2. `npm test`

The tests will simulate:
- User signup and token generation.
- Correct calculation of subtotals with multiple seat types.
- Rejection of invalid email formats.
