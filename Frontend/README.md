# CrimeAlert | React client

The citizen and officer dashboards share a Spring Boot API on port 9090. Start with the [project setup](../README.md#local-setup) to configure MySQL and authentication.

Use Node.js 22.12+ and npm. Run `npm ci` followed by `npm run dev` in this folder. Use localhost port 5173 or 5174. Run `npm run build` to create the production bundle.

The Vite development and preview servers proxy `/api` to `http://localhost:9090`. Client-side role checks guide navigation. Spring Security enforces access. If an existing demo session predates the cookie update, sign in again.

## Source guide

- [Routes](src/App.jsx) connect login, registration and dashboard pages.
- [Citizen form](src/Components/Citizen/RegisterComplaint.jsx) collects the case details, location and optional attachment.
- [Officer view](src/Components/LawEnforcement/GetDetailedComplaint.jsx) displays case details and updates the status.

Use the [two-session walkthrough](../README.md#walk-through-a-case) with fictional reports to check both dashboards.
