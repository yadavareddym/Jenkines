# OrangeHRM Login Test Plan

## Application Overview

Professional login-module test plan for the live OrangeHRM 4.10.1 application. Covers positive, negative, UI, keyboard, session, security, and blocked boundary scenarios. Credentials are referenced only as approved environment variables.

Automated scenarios are implemented in `tests/Login.spec.ts`; logout-to-login coverage is also in `tests/Logout.spec.ts`.

## Test Scenarios

### 1. Login Page UI

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC_LOGIN_001 Username field visibility

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Open the application login URL in a fresh Chromium context.
    - expect: LOGIN Panel is visible.
    - expect: A single visible username textbox is present.
    - expect: The username field is usable and accepts text.
  2. Inspect its accessible name and placeholder.
    - expect: The control is identifiable as Username.
    - expect: No assumed Stock Accounting placeholder or title is asserted.

#### 1.2. TC_LOGIN_002 Password field visibility and masking

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Open the login page and enter synthetic text in the password field.
    - expect: The password textbox is visible.
    - expect: The field uses password masking.
    - expect: Entered text is not visibly disclosed.

#### 1.3. TC_LOGIN_003 Login button visibility and enabled state

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Open the login page and inspect the LOGIN button.
    - expect: The button is visible and enabled.
    - expect: The button has the accessible name LOGIN.
    - expect: Clicking it submits or validates the login form.

#### 1.4. TC_LOGIN_004 Login page labels and accessibility

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Inspect the login panel and Tab through interactive controls.
    - expect: LOGIN Panel, Username, Password, LOGIN, and Forgot your password controls are discoverable.
    - expect: Tab order is logical.
    - expect: Visible keyboard focus is available.

#### 1.5. TC_LOGIN_005 Forgot-password link

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Select Forgot your password? without entering credentials.
    - expect: The password-reset route opens.
    - expect: No authentication session is created.
    - expect: The reset page remains usable for navigation back.

### 2. Authentication

**Seed:** `tests/seed.spec.ts`

#### 2.1. TC_LOGIN_006 Valid login

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Open login and submit approved username and password from environment variables.
    - expect: The login succeeds.
    - expect: The URL redirects to /symfony/web/index.php/dashboard.
    - expect: Authenticated dashboard content is visible.
    - expect: No credentials appear in the report or screenshots.

#### 2.2. TC_LOGIN_007 Dashboard navigation after login

**File:** `tests/Login.spec.ts`

**Steps:**
  1. After valid login, inspect the dashboard and top navigation.
    - expect: Dashboard content loads.
    - expect: OrangeHRM modules such as Dashboard and available menu links are visible.
    - expect: Any linked module opens a valid destination.
  2. Do not assert stock accounting ERP navigation or financial values.
    - expect: Only application elements observed on the live dashboard are verified.
    - expect: No ERP business records are modified.

#### 2.3. TC_LOGIN_008 Invalid username

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Submit a synthetic invalid username with the approved password.
    - expect: Authentication fails.
    - expect: No dashboard is shown.
    - expect: An invalid-credentials message is displayed.

#### 2.4. TC_LOGIN_009 Invalid password

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Submit the approved username with a synthetic invalid password.
    - expect: Authentication fails.
    - expect: No dashboard is shown.
    - expect: An invalid-credentials message is displayed.
    - expect: Password text is not disclosed.

#### 2.5. TC_LOGIN_010 Both fields empty

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Leave Username and Password empty and submit LOGIN.
    - expect: Authentication is rejected.
    - expect: The live message is Username cannot be empty.
    - expect: The user remains on login.

#### 2.6. TC_LOGIN_011 Username empty

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Enter a synthetic password and submit with Username empty.
    - expect: Authentication is rejected.
    - expect: The live message is Username cannot be empty.
    - expect: No protected content is opened.

#### 2.7. TC_LOGIN_012 Password empty

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Enter a synthetic username and submit with Password empty.
    - expect: Authentication is rejected.
    - expect: The live message is Password cannot be empty.
    - expect: No protected content is opened.

#### 2.8. TC_LOGIN_013 Invalid credential combinations

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Run synthetic invalid/invalid and invalid/valid combinations.
    - expect: No combination creates a session.
    - expect: Results remain on login or show invalid credentials.
    - expect: No lockout or security threshold is assumed.

#### 2.9. TC_LOGIN_014 Enter-key login

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Enter valid approved credentials and press Enter from the password field.
    - expect: Valid credentials navigate to the dashboard.
    - expect: If credentials are invalid or empty, the same validation behavior applies as button submission.

### 3. Keyboard and Equivalence Testing

**Seed:** `tests/seed.spec.ts`

#### 3.1. TC_LOGIN_015 Keyboard Tab navigation

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Use Tab from the browser start position until all login controls are reached.
    - expect: Username and Password receive visible focus.
    - expect: LOGIN and Forgot password are reachable.
    - expect: Keyboard operation can submit or open the related action.

#### 3.2. TC_LOGIN_016 Equivalence partition validation

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Classify credentials into valid, invalid-username, invalid-password, empty, and unknown combinations.
    - expect: Representative values from each partition follow the expected authenticated or rejected behavior.
    - expect: No unsupported partition assumption is made.

### 4. Session and Security

**Seed:** `tests/seed.spec.ts`

#### 4.1. TC_LOGIN_017 Password not exposed

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Enter a synthetic password and inspect field rendering and browser text.
    - expect: Password characters are masked in the field.
    - expect: The password is not exposed as visible page text.
    - expect: A valid password is not written to reports or logs.

#### 4.2. TC_LOGIN_018 Logout clears session

**File:** `tests/Login.spec.ts` (session enforcement); `tests/Logout.spec.ts` (logout redirect)

**Steps:**
  1. Authenticate, open the Welcome menu, and select Logout.
    - expect: The browser redirects to login.
    - expect: Protected dashboard content is unavailable in the same session.
    - expect: No credential is persisted by the test.

#### 4.3. TC_LOGIN_019 Browser Back after logout

**File:** `tests/Login.spec.ts`

**Steps:**
  1. After logout, use the browser Back button.
    - expect: Authenticated dashboard content is not restored.
    - expect: The application shows login or an authorization state.

#### 4.4. TC_LOGIN_020 Direct protected-page access

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Use a fresh browser context to open /symfony/web/index.php/dashboard directly.
    - expect: Dashboard content is not exposed.
    - expect: The browser redirects to login or returns an authorization denial.

#### 4.5. TC_LOGIN_021 Boundary values blocked

**File:** `tests/Login.spec.ts`

**Steps:**
  1. Check official requirements for username and password minimum and maximum lengths.
    - expect: Scenario is BLOCKED until field constraints are documented.
    - expect: No boundary values are invented.
    - expect: Only if requirements exist, test 0, 1, N-1, N, and N+1 values.
