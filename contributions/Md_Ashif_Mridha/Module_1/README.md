# ShadowTrace — Module 1 Contribution

**Student:** Md. Ashif Mridha  
**Student ID:** 232-35-270  
**Course:** SE331 · **Lab:** C2 · **Semester:** Fall 2026 · **Group:** 05

## Assigned contribution
**Module 1: User Login and Session Management**

This package keeps the original project paths and includes the login/session-related source files from the supplied integrated project.

### Included login/session files
- `frontend/src/pages/Login.jsx` — login page UI
- `frontend/src/context/AuthContext.jsx` — frontend authentication state and login/logout flow (registration function excluded)
- `frontend/src/services/api.js` — API client and cookie credential configuration
- `frontend/src/components/ProtectedRoute.jsx` — route protection
- `backend/controllers/authController.js` — login/logout and current-session handlers only
- `backend/routes/authRoutes.js` — login/logout/current-session endpoints only (registration route excluded)
- `backend/utils/token.js` — JWT signing and HTTP-only cookie helpers
- `backend/middleware/authMiddleware.js` — verifies the login session
- `backend/models/User.js` — password comparison and safe user representation used during login
- `backend/utils/asyncHandler.js` — shared async controller helper

## Scope boundary
Ashif's assigned item is **User login and session management**. Registration, profile management, role-based access control, and Module 3 dashboard work are not claimed as his assigned tasks. Some shared files are included because the login/session flow depends on them.

## Security note
Create local `.env` files from the provided `.env.example` files when running the project. Never upload real `.env` files, JWT secrets, database credentials, or passwords.

## GitHub
Upload the contents of this folder while preserving the `backend/` and `frontend/` paths. Suggested commit message:

`Add Md Ashif Mridha Module 1 login and session management contribution`
