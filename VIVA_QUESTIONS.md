# CineSeat Viva Questions & Answers

Prepare for your viva with these common questions about MERN stack and STQA.

---

### **Q1: What is the MERN stack?**
**A**: MERN stands for MongoDB (Database), Express (Backend Framework), React (Frontend Library), and Node.js (Runtime Environment). It allows us to build a full-stack application using only JavaScript.

### **Q2: How did you implement "Boundary Value Analysis" in this project?**
**A**: I applied BVA to the booking logic. For example, the `SAVE10` coupon requires a minimum subtotal of Rs. 2,000. I tested values just below (1,999) and exactly at (2,000) to ensure the logic triggers correctly. I also used it for password length validation (min 6 characters).

### **Q3: What is "Equivalence Partitioning" and how is it used here?**
**A**: EP is dividing inputs into groups that should behave the same way. In CineSeat, I partitioned the "Age" field for bus bookings into: 
- 0-5 (Children)
- 6-60 (Adults)
- 60+ (Seniors)
This way, we only need to test one value from each group to verify the discount logic.

### **Q4: How do you handle user security/authentication?**
**A**: We use **JWT (JSON Web Tokens)**. When a user logs in, the server sends a token which the browser saves in `localStorage`. For every "protected" action (like booking), the browser sends this token back to the server to prove the user is logged in. Passwords are encrypted using **Bcrypt**.

### **Q5: Why did you choose React for the frontend?**
**A**: React uses a "Component-based architecture," which makes it easy to build reusable UI elements like our Seat Map or Movie Cards. It also provides a fast, modern user experience.

### **Q6: How do you test your APIs?**
**A**: We use **Jest** and **Supertest**. These tools allow us to write scripts that automatically "pretend" to be a user and send requests to our server to check if it returns the correct data.

### **Q7: What is the purpose of ESLint in your project?**
**A**: ESLint is a static analysis tool. It checks our code for errors and styling issues *without* running it. This helps catch bugs early and keeps the code clean and professional.

### **Q8: How does the "Coming Soon" page help the project?**
**A**: It demonstrates the "Scalability" of the project. While the Cinema and Bus modules are fully functional, the Plane and Train modules show that the architecture is ready to expand into a complete travel portal.
