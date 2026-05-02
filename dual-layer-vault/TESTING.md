# Testing & Validation

## 1. Overview

In this section, I describe how the application was tested to make sure it works correctly and behaves as expected.

The testing was mainly done manually by going through different scenarios and checking if the system responds properly. The focus was on the most important parts of the application, such as logging in, accessing protected data, and managing entries.

The main areas tested were:

- user authentication
- access control (standard vs protected mode)
- creating and managing entries
- session behaviour (auto-lock)
- basic API security

---

## 2. Testing Approach

I used a simple manual testing approach, where I interacted with the system as a normal user and checked how it behaves.

Each test case includes:

- what is being tested
- steps to reproduce
- expected result
- actual result

This approach is enough for this level of project, as the goal is to show that the system works correctly and that key features are validated.

---

## 3. Test Cases

---

### T01 – User Login (Valid Credentials)

**Description:** Check if the user can log in with correct details.

**Steps:**

1. Open login page
2. Enter correct email and password
3. Click login

**Expected Result:**  
User is redirected to dashboard.

**Actual Result:**  
User logged in and redirected correctly.

**Status:** PASS

---

### T02 – User Login (Invalid Credentials)

**Description:** Check if the system blocks incorrect login.

**Steps:**

1. Enter wrong password
2. Click login

**Expected Result:**  
Error message is shown.

**Actual Result:**  
Error message displayed.

**Status:** PASS

---

### T03 – Access Protected Entry Without PIN

**Description:** Make sure protected data cannot be accessed without PIN.

**Steps:**

1. Log in
2. Do not enter PIN
3. Try to open protected entry

**Expected Result:**  
Access is denied.

**Actual Result:**  
Access correctly blocked.

**Status:** PASS

---

### T04 – Access Protected Entry With PIN

**Description:** Check access after entering correct PIN.

**Steps:**

1. Log in
2. Enter correct PIN
3. Open protected entry

**Expected Result:**  
Protected data is visible.

**Actual Result:**  
Data displayed correctly.

**Status:** PASS

---

### T05 – Vault Auto-Lock

**Description:** Check if the system locks after inactivity.

**Steps:**

1. Enter protected mode
2. Wait around 3 minutes
3. Try to access protected data

**Expected Result:**  
Vault is locked and PIN is required again.

**Actual Result:**  
Vault locked as expected.

**Status:** PASS

---

### T06 – Create Entry

**Description:** Check if user can add new entry.

**Steps:**

1. Click "Add entry"
2. Fill the form
3. Save

**Expected Result:**  
Entry appears in the list.

**Actual Result:**  
Entry created successfully.

**Status:** PASS

---

### T07 – Delete Entry

**Description:** Check if entries can be deleted.

**Steps:**

1. Select entry
2. Click delete
3. Confirm

**Expected Result:**  
Entry is removed.

**Actual Result:**  
Entry deleted successfully.

**Status:** PASS

---

### T08 – Unauthorized API Access

**Description:** Check if API is protected.

**Steps:**

1. Try to call `/api/entries` without being logged in

**Expected Result:**  
Request is rejected (401).

**Actual Result:**  
401 returned.

**Status:** PASS

---

## 4. Summary

All main features were tested and worked as expected.

The system correctly:

- handles login and authentication
- blocks access to protected data without PIN
- allows access after verification
- supports creating and deleting entries
- prevents unauthorized API access

Overall, the application behaves reliably in normal usage scenarios.

---

## 5. Limitations

There are some limitations to this testing:

- tests were done manually (no automation)
- only basic scenarios were tested
- no advanced security testing (e.g. penetration testing)

However, for a BSc level project, this level of testing is enough to show that the system works correctly and meets its main goals.
