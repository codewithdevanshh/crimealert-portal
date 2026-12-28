# CrimeAlert | Complaint Tracking Portal

[![CrimeAlert checks](https://github.com/codewithdevanshh/crimealert-portal/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/codewithdevanshh/crimealert-portal/actions/workflows/checks.yml)

A full-stack demo of how a citizen and a reviewing officer follow the same complaint. A citizen marks the incident on a map, describes it and optionally attaches a file. An officer reviews the report and updates its status. The citizen can then check the outcome from their dashboard.

**React 19 · Vite · Leaflet · Java 21 · Spring Boot 3 · Spring Security · MySQL**

> This is an educational project. Use fictional reports and sample documents only. The portal is independent of emergency services and government reporting systems.

[Walk through a case](#walk-through-a-case) · [Architecture](#architecture) · [Local setup](#local-setup) · [API guide](#api-guide) · [Troubleshooting](#troubleshooting)

## Get the source

```bash
git clone https://github.com/codewithdevanshh/crimealert-portal.git
cd crimealert-portal
```

This is a public snapshot of a collaborative project. It includes the web client and API. Local uploads, account data and earlier Git history are excluded. Follow [Local setup](#local-setup) before trying the walkthrough.

## Walk through a case

Try a fictional report titled **Lost backpack at the park**. Use two browser profiles so the citizen and officer sessions stay separate.

| Step | What to do | What to check |
| --- | --- | --- |
| 1. Report | Register a citizen at `/citizenRegister`. Sign in and open the [complaint form](Frontend/src/Components/Citizen/RegisterComplaint.jsx). | Select a sample location and submit the description. The form starts the case as **Pending**. |
| 2. Review | In the second profile, use `/lawEnforcementRegister` and `/lawEnforcementLogin`. Open the [case list](Frontend/src/Components/LawEnforcement/GetAllComplaints.jsx). | Locate the same case by ID and review its details. |
| 3. Update | Open the [officer view](Frontend/src/Components/LawEnforcement/GetDetailedComplaint.jsx) and change the status to **In-Progress**. | Refresh the citizen dashboard and compare the status across both views. |
| 4. Close | Mark the fictional case **Solved**. | Check that the dashboard statistics reflect the change. The API groups Solved and Rejected cases as resolved. |

## Architecture

```mermaid
flowchart TD
  A["Citizen dashboard"] --> C["Spring Security"]
  B["Officer dashboard"] --> C
  C --> D["Complaint API"]
  D --> E["Service and JPA repositories"]
  E --> F[("MySQL")]
  C --> G["File upload API"]
  G --> H["Local media directory"]
```

- **Client** — [React Router](Frontend/src/App.jsx) separates the two dashboards. The [location picker](Frontend/src/Components/Citizen/LocationPicker.jsx) uses Leaflet and OpenStreetMap tiles.
- **Authentication** — The [JWT filter](Backend/src/main/java/com/authenticator/JwtAuthenticationFilter.java) reads the `auth_token` cookie. [Spring Security](Backend/src/main/java/com/config/SecurityConfig.java) checks authorities for protected routes.
- **Case data** — [HomeController](Backend/src/main/java/com/controller/HomeController.java) handles complaints, updates and statistics. [ComplaintServiceImpl](Backend/src/main/java/com/service/impl/ComplaintServiceImpl.java) works with the persistence layer.
- **Attachments** — The [upload endpoint](Backend/src/main/java/com/controller/FileUploadController.java) saves files under `media/` in the API working directory. The complaint stores a path to the file.

## Design decisions

| Area | Implementation | Why it matters |
| --- | --- | --- |
| Navigation | [Lazy routes](Frontend/src/App.jsx) split the dashboards, form and map into separate bundles. | The home screen does not need to download Leaflet. |
| Dashboard counts | [JPA projections](Backend/src/main/java/com/repository/ComplaintRepository.java) aggregate citizen totals and group officer counts by status. | Dashboards receive a few numbers instead of every case description. |
| Identity | The server checks a signed role and looks up one account. The browser uses an HTTP-only cookie. | A matching email in another role does not select that role. |
| Case ownership | The API assigns the signed-in citizen as the reporter and checks access to details, history and files. | The client cannot select another reporter when creating a case. |
| Uploads | [Document storage](Backend/src/main/java/com/controller/FileUploadController.java) checks the extension and header, then generates a filename scoped to the citizen. | User filenames stay out of storage paths. Only PDF, PNG and JPEG files up to 5 MB are accepted. |

## Local setup

Use JDK 21, Maven, MySQL, Node.js 22.12+ and npm. Start MySQL on port 3306 and create an empty development database.

```sql
CREATE DATABASE IF NOT EXISTS crimeAlerto;
```

Give a local development user access to that database. Hibernate updates the schema at startup. Use a disposable database and keep all credentials out of Git.

### 1. Start the API

In PowerShell, run the following from the repository root. The prompts collect local database credentials, and Node generates a temporary signing key for this session.

```powershell
Set-Location Backend
$env:SPRING_DATASOURCE_USERNAME = Read-Host "Local MySQL username"
$dbPassword = Read-Host "Local MySQL password" -AsSecureString
$env:SPRING_DATASOURCE_PASSWORD = [System.Net.NetworkCredential]::new("", $dbPassword).Password
$env:JWT_SECRET = node -p "require('node:crypto').randomBytes(32).toString('base64')"
mvn spring-boot:run
```

On macOS or Linux, export the same three variables in your shell and run `mvn spring-boot:run` inside `Backend/`. Use `openssl rand -base64 32` for a fresh signing key. Changing the key invalidates existing sessions.

### 2. Start the web client

In another terminal at the repository root, run the following.

```bash
cd Frontend
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). The [Vite proxy](Frontend/vite.config.js) forwards relative `/api` paths to Spring Boot on **9090**. Use `npm run preview` after building to check the bundle on port **4173**. A separate hosting environment needs equivalent API routing. Run `npm run build` inside `Frontend/` to create the client bundle.

## API guide

All paths below are relative to `http://localhost:9090`. Sign in with the appropriate demo account and retain the session cookie when testing protected routes.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/citizen/login` | Start a citizen session |
| POST | `/api/lawEnforcement/login` | Start an officer session |
| POST | `/api/logout` | Clear the session cookie |
| POST | `/api/upload` | Upload a multipart field named `file` |
| POST | `/api/complaints` | Submit a [complaint](Backend/src/main/java/com/dto/ComplaintDTO.java) |
| GET | `/api/citizen/{citizenId}/allComplaints` | Load a citizen’s case history |
| GET | `/api/complaints/summary` | Count cases by status for the officer dashboard |
| GET | `/api/complaints/all` | List cases for review |
| PUT | `/api/complaints/{complaintId}/status` | Send a JSON body such as `{"status":"Solved"}` |
| GET | `/api/citizen/{uuid}/complaintStats` | Read dashboard counts |

## Automated checks

Run `mvn verify` in `Backend/` with Java 21. The [integration suite](Backend/src/test/java/com/PortalTest.java) uses an in-memory H2 database and a temporary signing key. It covers authentication, account isolation, invalid input, the complaint lifecycle, summary counts and logout.

[GitHub Actions](.github/workflows/checks.yml) builds the Vite client and Spring Boot JAR and runs an npm audit with a high-severity threshold. A [Chrome check](scripts/smoke.cjs) uses a disposable MySQL database and separate browser sessions to submit a fictional report, mark it solved and confirm the citizen can see the outcome. The check blocks third-party network requests. It does not verify external map tiles.

## Troubleshooting

| Symptom | First check |
| --- | --- |
| API fails at startup | Check Java 21, the three shell variables and access to `crimeAlerto`. |
| Dashboard redirects after login | Use localhost consistently, check the cookie and sign in again if the key changed. |
| Map is blank | Check access to the external map tile service. |
| Attachment is missing | Check the API working directory and the file path stored on the complaint. |

## Deployment limits

Keep this prototype local. Demo officers can self-register and review all submitted cases. Before real use, require verified officer onboarding, enforce appropriate case assignments, review CSRF and session revocation, and add malware scanning and retention controls. File header checks cannot determine whether a file is safe. External map providers may receive location information. Use synthetic coordinates and fictional records only. This demo does not dispatch alerts, place emergency calls or send reports to authorities.
