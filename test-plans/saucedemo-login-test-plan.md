# SauceDemo Login Test Plan

## Application Overview

## Scope
Functional and boundary testing of the SauceDemo login page at https://www.saucedemo.com/. No automation scripts are included.

## Observed page and workflow (live browser inspection)
- Initial page title: `Swag Labs`; initial URL: `https://www.saucedemo.com/`.
- Visible login controls: a `Username` text input (`#user-name`), a `Password` password input (`#password`), and a `Login` submit input/button (`#login-button`). The password control has `type=password`. No other input or button was visible on the initial login page.
- The page displays the sample usernames `standard_user`, `locked_out_user`, `problem_user`, `performance_glitch_user`, `error_user`, and `visual_user`, and the shared password `secret_sauce`.
- After a failed submission, an alert is shown with a `Dismiss error` button. Clicking it removes the alert while leaving the form on the login page.
- Observed responses: empty username + empty password -> `Epic sadface: Username is required`; populated username + empty password -> `Epic sadface: Password is required`; unknown username or incorrect password -> `Epic sadface: Username and password do not match any user in this service`; locked-out sample account -> `Epic sadface: Sorry, this user has been locked out.`
- `standard_user` + `secret_sauce` submitted with either Login or Enter navigated to `/inventory.html` (page title `Swag Labs`).
- Boundary behavior observed: a whitespace-only username and a case-variant username (`STANDARD_USER`) were rejected with the generic mismatch message. A password padded with leading/trailing spaces was rejected with the generic mismatch message. DOM inspection confirmed the entered whitespace remained in the relevant input after submission.

## Observed facts vs. test expectations
The observations above were directly verified in the live browser. Each test's expected result below is a target based on those observations. Where a scenario is exploratory or where no product requirement was provided, the expectation is explicitly marked as a proposed acceptance criterion to confirm, not as verified product behavior.

## Preconditions and execution
Run every test independently from a fresh login-page state with no authenticated session. Use only the publicly displayed sample credentials. For error scenarios, verify the alert text and that the browser remains on the login page. For successful authentication, verify arrival at `/inventory.html`. Do not infer behavior for untested sample accounts or undisclosed credential limits.

## Test Scenarios

### 1. Login page controls and validation

**Seed:** `tests/seed.spec.ts`

#### 1.1. QA-LOGIN-001 — Verify login controls and displayed sample credentials

**File:** `tests/login/login-page-controls.md`

**Steps:**
  1. Open https://www.saucedemo.com/ in a fresh browser state.
    - expect: The page title is `Swag Labs` and the URL is the login page.
  2. Inspect the visible login form and the sample-credential area.
    - expect: A Username text field, a Password field that masks input, and a Login submit control are present.
    - expect: The displayed sample usernames include standard_user, locked_out_user, problem_user, performance_glitch_user, error_user, and visual_user; the displayed shared password is secret_sauce.

#### 1.2. QA-LOGIN-002 — Submit with both fields empty

**File:** `tests/login/empty-fields.md`

**Steps:**
  1. From a fresh login page, leave Username and Password empty and click Login.
    - expect: An alert displays `Epic sadface: Username is required`.
    - expect: The browser remains on the login page.

#### 1.3. QA-LOGIN-003 — Submit with an empty username

**File:** `tests/login/empty-username.md`

**Steps:**
  1. From a fresh login page, enter `secret_sauce` in Password and leave Username empty; click Login.
    - expect: An alert displays `Epic sadface: Username is required`.
    - expect: The browser remains on the login page.

#### 1.4. QA-LOGIN-004 — Submit with an empty password

**File:** `tests/login/empty-password.md`

**Steps:**
  1. From a fresh login page, enter `standard_user` in Username and leave Password empty; click Login.
    - expect: An alert displays `Epic sadface: Password is required`.
    - expect: The browser remains on the login page.

#### 1.5. QA-LOGIN-005 — Dismiss a login validation error

**File:** `tests/login/dismiss-error.md`

**Steps:**
  1. From a fresh login page, submit the form with both fields empty.
    - expect: The Username required alert is displayed with a Dismiss error button.
  2. Click Dismiss error.
    - expect: The alert and Dismiss error button disappear.
    - expect: The login form remains visible on the login page.

### 2. Authentication outcomes

**Seed:** `tests/seed.spec.ts`

#### 2.1. QA-LOGIN-006 — Log in with displayed standard credentials using Login

**File:** `tests/login/valid-login-click.md`

**Steps:**
  1. From a fresh login page, enter `standard_user` and `secret_sauce`; click Login.
    - expect: The browser navigates to `https://www.saucedemo.com/inventory.html`.
    - expect: The destination page title is `Swag Labs`.

#### 2.2. QA-LOGIN-007 — Submit valid credentials with Enter

**File:** `tests/login/valid-login-enter.md`

**Steps:**
  1. From a fresh login page, enter `standard_user` in Username and `secret_sauce` in Password; focus Password and press Enter.
    - expect: The browser navigates to `https://www.saucedemo.com/inventory.html`.

#### 2.3. QA-LOGIN-008 — Reject an unknown username

**File:** `tests/login/unknown-username.md`

**Steps:**
  1. From a fresh login page, enter `invalid_user` and `secret_sauce`; click Login.
    - expect: An alert displays `Epic sadface: Username and password do not match any user in this service`.
    - expect: The browser remains on the login page.

#### 2.4. QA-LOGIN-009 — Reject an incorrect password for a displayed username

**File:** `tests/login/incorrect-password.md`

**Steps:**
  1. From a fresh login page, enter `standard_user` and `wrong_password`; click Login.
    - expect: An alert displays `Epic sadface: Username and password do not match any user in this service`.
    - expect: The browser remains on the login page.

#### 2.5. QA-LOGIN-010 — Reject the displayed locked-out account

**File:** `tests/login/locked-out-user.md`

**Steps:**
  1. From a fresh login page, enter `locked_out_user` and `secret_sauce`; click Login.
    - expect: An alert displays `Epic sadface: Sorry, this user has been locked out.`
    - expect: The browser remains on the login page.

### 3. Credential boundary behavior

**Seed:** `tests/seed.spec.ts`

#### 3.1. QA-LOGIN-011 — Reject a whitespace-only username

**File:** `tests/login/whitespace-username.md`

**Steps:**
  1. From a fresh login page, enter three spaces as Username and `secret_sauce` as Password; click Login.
    - expect: Observed: the submission is rejected with `Epic sadface: Username and password do not match any user in this service`.
    - expect: Observed: the username input retains the whitespace value after submission; it is not treated as an empty username.

#### 3.2. QA-LOGIN-012 — Check username case sensitivity

**File:** `tests/login/case-variant-username.md`

**Steps:**
  1. From a fresh login page, enter `STANDARD_USER` and `secret_sauce`; click Login.
    - expect: Observed: the submission is rejected with `Epic sadface: Username and password do not match any user in this service`.
    - expect: The browser remains on the login page.

#### 3.3. QA-LOGIN-013 — Check password with leading and trailing spaces

**File:** `tests/login/padded-password.md`

**Steps:**
  1. From a fresh login page, enter `standard_user` and ` secret_sauce ` (one leading and one trailing space); click Login.
    - expect: Observed: the submission is rejected with `Epic sadface: Username and password do not match any user in this service`.
    - expect: Observed: the password input retains the entered leading and trailing spaces after submission.
