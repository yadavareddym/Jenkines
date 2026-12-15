# OrangeHRM Logout Test Plan

## Application Overview

Validate that an authenticated OrangeHRM user can log out and is returned to the login page. Authentication uses the project's configured QA credentials via the existing Playwright fixture; no credentials are embedded in tests.

## Test Scenarios

### 1. Logout

**Seed:** `tests/seed.spec.ts`

#### 1.1. Logout returns the user to the login page

**File:** `tests/Logout.spec.ts`

**Steps:**
  1. Use the authenticatedPage fixture to start with a signed-in user on the dashboard.
    - expect: The dashboard URL and welcome menu are visible.
  2. Open the welcome menu and select Logout.
    - expect: OrangeHRM redirects to the authentication login route.
  3. Check the login form after logout.
    - expect: Username and password fields are visible.
    - expect: The user is no longer on the dashboard.

#### 1.2. Direct dashboard navigation is denied after logout

**File:** `tests/Logout.spec.ts`

**Steps:**
  1. Log out from an authenticated dashboard session.
    - expect: The login route is shown.
  2. Navigate directly to the dashboard URL in the same browser context.
    - expect: The application redirects to login and does not render the dashboard.

#### 1.3. Browser Back does not restore authenticated dashboard after logout

**File:** `tests/Logout.spec.ts`

**Steps:**
  1. Log out from an authenticated dashboard session.
    - expect: The login route is shown.
  2. Use browser Back.
    - expect: The dashboard is not restored as an authenticated page.
