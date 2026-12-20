# Requirements Analysis

## 1. Purpose

This document consolidates business requirements, stakeholder
clarifications, business rules, and acceptance criteria for
the ShopFlow Commerce QA simulation.

The objective is to establish a clear and testable requirements
baseline to support risk assessment, test design, and automation.

## 2. Requirements Context

ShopFlow Commerce is a fictional e-commerce business used
to simulate a professional software development environment.

The requirements documented here were developed through
a simulated backlog refinement process involving the roles
of Product Owner and QA Engineer.

Automation Exercise is the external application selected
for functional testing.

The requirements defined in this document are simulated
business specifications and do not represent official
Automation Exercise requirements.

## 3. Identification Standards

| Prefix | Description |
| --- | --- |
| US | User Story |
| F | Feature |
| BR | Business Rule |
| AC | Acceptance Criterion |
| Q | Refinement Question |

## 4. User Stories Overview

| ID | User Story | Functional Area |
| --- | --- | --- |
| US-001 | Customer Registration | Account Management |
| US-002 | Shopping Cart Management | Shopping Cart |
| US-003 | Order Completion | Checkout and Payment |

---

## 5. US-001 — Customer Registration

### 5.1 User Story

As a new customer,
I want to create an account
so that I can purchase products from the online store.

### 5.2 Related Features

| Feature ID | Feature |
| --- | --- |
| F-001 | User Registration |
| F-002 | Login |

### 5.3 Initial Business Requirements

- Customers must provide a name, email address, and password.
- Email addresses must be valid.
- Passwords must meet security requirements.
- Duplicate accounts must be prevented.
- Customers must be able to access their accounts after registration.

### 5.4 Requirements Refinement

| ID | QA Question | Product Owner Clarification |
| --- | --- | --- |
| Q-001-01 | How should customer names be collected? | First name and last name must be separate required fields. |
| Q-001-02 | Which characters are allowed in names? | Letters, accented characters, internal spaces, apostrophes, and hyphens. |
| Q-001-03 | Can customers have identical names? | Yes. Each customer receives a unique internal identifier. |
| Q-001-04 | What determines a valid email address? | The address must satisfy the defined format rules and length limit. |
| Q-001-05 | What are the password requirements? | Passwords must contain between 15 and 128 characters. |
| Q-001-06 | How should invalid credentials be handled? | Authentication must be rejected without creating an authenticated session. |
| Q-001-07 | What determines a duplicate registration? | The normalized email address must be unique. |
| Q-001-08 | Where should customers be redirected after login? | The home page or the checkout flow, depending on the original journey. |
| Q-001-09 | How should successful authentication be indicated? | The customer's first name and logout option must be displayed. |

### 5.5 Refined Business Rules

| ID | Business Rule |
| --- | --- |
| BR-001-01 | First name is mandatory and must contain between 1 and 50 characters. |
| BR-001-02 | Last name is mandatory and must contain between 1 and 100 characters. |
| BR-001-03 | Names must accept letters, accented characters, internal spaces, apostrophes, and hyphens. |
| BR-001-04 | Leading and trailing spaces must be removed from name fields. |
| BR-001-05 | Email addresses must contain no more than 254 characters. |
| BR-001-06 | Email addresses must be normalized to lowercase and trimmed before duplicate validation. |
| BR-001-07 | Duplicate email addresses must be rejected. |
| BR-001-08 | Customers with identical names must be allowed to register using different email addresses. |
| BR-001-09 | Each customer must receive a unique internal identifier. |
| BR-001-10 | Passwords must contain between 15 and 128 characters. |
| BR-001-11 | Common and compromised passwords must be rejected. |
| BR-001-12 | Mandatory password character composition rules must not be imposed. |
| BR-001-13 | Registration data must be validated on both client and server sides. |
| BR-001-14 | Invalid credentials must not create an authenticated session. |
| BR-001-15 | Authentication failures must not disclose whether an email address is registered. |
| BR-001-16 | Email verification is not mandatory for this release. |
| BR-001-17 | Email addresses must satisfy the agreed format validation rules. |
| BR-001-18 | Duplicate accounts must be prevented even during concurrent registration requests. |

### 5.6 Acceptance Criteria

| ID | Acceptance Criterion | Related Rules |
| --- | --- | --- |
| AC-001-01 | A customer providing valid and unique registration data can successfully create an account. | BR-001-01 to BR-001-10, BR-001-17 |
| AC-001-02 | Registration is rejected when a required field is empty. | BR-001-01, BR-001-02, BR-001-10, BR-001-17 |
| AC-001-03 | Registration is rejected when an existing email address is submitted. | BR-001-06, BR-001-07 |
| AC-001-04 | An existing email address entered with different capitalization or external spaces is recognized as a duplicate. | BR-001-06, BR-001-07 |
| AC-001-05 | Customers with identical names and distinct valid email addresses can create separate accounts. | BR-001-08, BR-001-09 |
| AC-001-06 | Passwords shorter than 15 characters or longer than 128 characters are rejected. | BR-001-10 |
| AC-001-07 | Common or compromised passwords are rejected. | BR-001-11 |
| AC-001-08 | An invalid email format prevents registration. | BR-001-17 |
| AC-001-09 | Invalid credentials result in a generic authentication error without creating a session. | BR-001-14, BR-001-15 |
| AC-001-10 | Concurrent registration requests using the same email address result in at most one account being created. | BR-001-07, BR-001-18 |

### 5.7 Security Considerations

- Customer credentials must be protected against disclosure.
- Passwords must be stored using appropriate password hashing.
- Sensitive information must not appear in application logs.
- Registration validation must be enforced on the server side.
- Authentication errors must avoid unnecessary account disclosure.
- Automated tests must use synthetic customer information.

### 5.8 Outstanding Clarifications

- Which email validation specification will be adopted?
- How will compromised passwords be identified?
- What is the expected behavior when registration is interrupted?
- Should an authenticated session be created automatically
  after successful registration?
- How should duplicate registration errors be communicated
  without unnecessary account disclosure?

These questions require additional stakeholder clarification
before the corresponding expected results can be finalized.
---

## 6. US-002 — Shopping Cart Management

### 6.1 User Story

As a customer,
I want to add and manage products in my shopping cart
so that I can purchase multiple items in a single order.

### 6.2 Related Features

| Feature ID | Feature |
| --- | --- |
| F-014 | Add Products |
| F-015 | View Cart |
| F-016 | Remove Products |
| F-017 | Price Calculation |
| F-027 | Update Quantity |

### 6.3 Initial Business Requirements

- Customers must be able to add products to the cart.
- Customers must be able to select product quantities.
- The cart must display updated order totals.
- Customers must be able to remove products.
- Cart contents must persist during navigation.

### 6.4 Requirements Refinement

| ID | QA Question | Product Owner Clarification |
| --- | --- | --- |
| Q-002-01 | From which pages can customers add products? | Home, product listing, search results, category, brand, and product details pages. |
| Q-002-02 | Is authentication required to add products? | No. Guests can manage their carts. Authentication is required to proceed with checkout. |
| Q-002-03 | Where can customers select the initial quantity? | On the product details page. Other entry points add one unit per action. |
| Q-002-04 | Can quantities be modified directly in the cart? | Yes. Customers can increase or decrease quantities before checkout. |
| Q-002-05 | Can customers remove individual products? | Yes. Removing one product must preserve all remaining items. |
| Q-002-06 | When must order totals be recalculated? | After every successful operation that changes cart contents. |
| Q-002-07 | When should cart contents be preserved? | During navigation, page refreshes, authentication, and browser reopening within the validity period. |
| Q-002-08 | How should repeated product additions be handled? | Quantities must be combined without exceeding product limits or available stock. |

### 6.5 Refined Business Rules

| ID | Business Rule |
| --- | --- |
| BR-002-01 | Guests and authenticated customers can add products to the cart. |
| BR-002-02 | The default product quantity is 1. |
| BR-002-03 | Product quantities must be positive integers. |
| BR-002-04 | The maximum quantity per product is 99 units. |
| BR-002-05 | Product quantities must not exceed available stock. |
| BR-002-06 | Adding an existing product must increase its current quantity. |
| BR-002-07 | Invalid quantity updates must be rejected without modifying the previous cart state. |
| BR-002-08 | Customers must be able to modify quantities directly in the cart. |
| BR-002-09 | Removing an item must not affect other cart items. |
| BR-002-10 | Removing the final item must result in an empty cart. |
| BR-002-11 | Empty carts must not be eligible for checkout. |
| BR-002-12 | Item subtotals must equal the unit price multiplied by the quantity. |
| BR-002-13 | The cart total must equal the sum of all item subtotals. |
| BR-002-14 | Cart totals must be recalculated after every successful cart modification. |
| BR-002-15 | Cart contents must persist during navigation and page refreshes. |
| BR-002-16 | Guest carts must remain available for 7 days. |
| BR-002-17 | Authenticated carts must remain available for 30 days after their last update. |
| BR-002-18 | Guest and authenticated carts must be merged upon login, subject to quantity and stock restrictions. |
| BR-002-19 | Authenticated cart contents must remain available across devices after authentication. |
| BR-002-20 | Logout must not expose account-specific cart contents to subsequent users. |
| BR-002-21 | Successfully purchased items must be removed from the cart. |
| BR-002-22 | Declined payments must preserve cart contents. |
| BR-002-23 | Shipping is free for the current release. |
| BR-002-24 | Coupons, additional taxes, and payment-based discounts are outside the current release scope. |
| BR-002-25 | Initial quantity selection is available on the product details page. |
| BR-002-26 | Other supported product entry points must add one unit per action. |

### 6.6 Acceptance Criteria

| ID | Acceptance Criterion | Related Rules |
| --- | --- | --- |
| AC-002-01 | A guest can successfully add an available product to an empty cart. | BR-002-01 |
| AC-002-02 | Adding a product without selecting a quantity adds one unit. | BR-002-02, BR-002-26 |
| AC-002-03 | Adding 3 units of an available product results in 3 units in an initially empty cart. | BR-002-03, BR-002-25 |
| AC-002-04 | Adding 3 units of a product that already has 2 units results in 5 units when sufficient stock exists. | BR-002-06 |
| AC-002-05 | Quantities of zero, negative values, and decimal values are rejected. | BR-002-03, BR-002-07 |
| AC-002-06 | A quantity of 99 units is accepted when sufficient stock exists. | BR-002-04, BR-002-05 |
| AC-002-07 | An attempt to exceed 99 units is rejected and the previous quantity is preserved. | BR-002-04, BR-002-07 |
| AC-002-08 | An attempt to exceed available stock is rejected without partially adding products. | BR-002-05, BR-002-07 |
| AC-002-09 | Updating a product quantity directly in the cart recalculates the corresponding subtotal and cart total. | BR-002-08, BR-002-12, BR-002-14 |
| AC-002-10 | Removing one product preserves the quantities of all remaining products. | BR-002-09 |
| AC-002-11 | Removing the final product displays an empty cart message and makes checkout unavailable. | BR-002-10, BR-002-11 |
| AC-002-12 | The displayed cart total matches the sum of all product subtotals. | BR-002-12, BR-002-13 |
| AC-002-13 | Navigating between pages and refreshing the browser preserves cart contents. | BR-002-15 |
| AC-002-14 | A guest cart remains available after reopening the browser within its validity period. | BR-002-16 |
| AC-002-15 | An authenticated customer can retrieve the same cart on another device within its validity period. | BR-002-17, BR-002-19 |
| AC-002-16 | Logging in combines guest and existing account cart items when sufficient stock and quantity limits permit. | BR-002-18 |
| AC-002-17 | Logging out prevents subsequent users from viewing the previous customer's account-specific cart contents. | BR-002-20 |
| AC-002-18 | A successful purchase removes purchased products from the cart. | BR-002-21 |
| AC-002-19 | A declined payment preserves the original cart contents. | BR-002-22 |
| AC-002-20 | The order total does not include shipping fees, additional taxes, or discounts in the current release. | BR-002-23, BR-002-24 |

### 6.7 Security Considerations

- Product prices must be validated against trusted server-side data.
- Product quantity restrictions must be enforced on the server.
- Customers must not access carts belonging to other accounts.
- Cart operations must preserve financial data integrity.
- Invalid operations must not produce unintended partial updates.
- Account-specific cart information must not remain accessible
  after logout.
- Sensitive information must not be exposed in test artifacts.

These considerations describe security expectations and do
not represent confirmed vulnerabilities in the target application.

### 6.8 Outstanding Clarifications

- What happens when merging carts would exceed the quantity limit?
- How should cart merging handle insufficient stock?
- What happens when a product price changes after it has been added?
- Should unavailable products remain visible in the cart?
- How should simultaneous cart updates from different devices
  be handled?
- When does the guest cart expiration period begin?
- What happens when a cart expires during checkout?
- Which currency precision and rounding rules must be applied?

These scenarios require additional stakeholder clarification
before their expected results can be finalized.
---

## 7. US-003 — Order Completion

### 7.1 User Story

As a customer,
I want to complete my purchase
so that I can receive the products I selected.

### 7.2 Related Features

| Feature ID | Feature |
| --- | --- |
| F-002 | Login |
| F-015 | View Cart |
| F-017 | Price Calculation |
| F-018 | Checkout Initiation |
| F-019 | Order Review |
| F-020 | Order Comments |
| F-021 | Payment |
| F-022 | Order Confirmation |
| F-023 | Invoice Download |

### 7.3 Initial Business Requirements

- Only authenticated customers can complete purchases.
- Customers must have products in their shopping carts.
- Payment information must be validated.
- Customers must receive an order confirmation.
- Customers must not be charged more than once for the same order.

### 7.4 Requirements Refinement

| ID | QA Question | Product Owner Clarification |
| --- | --- | --- |
| Q-003-01 | Can unauthenticated customers complete a purchase? | No. Authentication must be enforced on both the client and server sides. |
| Q-003-02 | Can customers complete an order with an empty cart? | No. At least one valid product is required. |
| Q-003-03 | How should invalid or incomplete payment information be handled? | Invalid submissions must be rejected with appropriate validation messages. |
| Q-003-04 | Which payment methods are supported? | Simulated credit card payments only. |
| Q-003-05 | Does the payment method affect the final order amount? | No. Payment-based discounts and additional charges are outside the current release scope. |
| Q-003-06 | What information must be displayed after a successful purchase? | Order identifier, payment status, payment method, total amount, shipping address, and estimated delivery information. |
| Q-003-07 | How should duplicate payments be prevented? | The backend must enforce idempotent payment processing and prevent additional successful charges for the same order. |

### 7.5 Refined Business Rules

| ID | Business Rule |
| --- | --- |
| BR-003-01 | Customers must be authenticated before completing a purchase. |
| BR-003-02 | Authentication and authorization must be enforced by the backend. |
| BR-003-03 | Checkout requires at least one valid cart item. |
| BR-003-04 | Cart contents must be validated before payment processing. |
| BR-003-05 | Customers must be able to review their selected products before payment. |
| BR-003-06 | Customers must be able to review shipping and billing addresses. |
| BR-003-07 | Customers may provide additional order instructions. |
| BR-003-08 | Only simulated credit card payments are supported in the current release. |
| BR-003-09 | Cardholder name is mandatory. |
| BR-003-10 | A valid test card number is mandatory. |
| BR-003-11 | Payment expiration information must be valid and unexpired. |
| BR-003-12 | The security code must meet the requirements of the supported card type. |
| BR-003-13 | Incomplete or invalid payment information must prevent payment submission. |
| BR-003-14 | The final payment amount must match the amount confirmed during order review. |
| BR-003-15 | Declined payments must not result in confirmed orders. |
| BR-003-16 | Customers may retry payment after a definitive payment decline. |
| BR-003-17 | Communication failures must not automatically be interpreted as payment declines. |
| BR-003-18 | Pending payment transactions must be reconciled before allowing additional payment attempts. |
| BR-003-19 | A single order must not generate multiple successful charges. |
| BR-003-20 | Repeated requests for the same payment attempt must be handled idempotently. |
| BR-003-21 | Successful payments must result in order confirmation. |
| BR-003-22 | Each confirmed order must have a unique order identifier. |
| BR-003-23 | Order confirmation must display the payment status, payment method, total amount, shipping address, and estimated delivery information. |
| BR-003-24 | Sensitive payment information must be appropriately masked. |
| BR-003-25 | Confirmed orders must remain confirmed if email notification delivery fails. |
| BR-003-26 | Confirmed orders must provide access to an order invoice. |
| BR-003-27 | Successfully purchased items must be removed from the shopping cart. |
| BR-003-28 | Failed or declined payments must preserve cart contents. |

### 7.6 Acceptance Criteria

| ID | Acceptance Criterion | Related Rules |
| --- | --- | --- |
| AC-003-01 | An unauthenticated customer cannot complete a purchase. | BR-003-01, BR-003-02 |
| AC-003-02 | An unauthenticated order submission is rejected by the backend. | BR-003-02 |
| AC-003-03 | An empty cart prevents order completion. | BR-003-03 |
| AC-003-04 | An order cannot be completed when all cart items become invalid before payment. | BR-003-04 |
| AC-003-05 | The order review displays the products, quantities, and corresponding prices. | BR-003-05 |
| AC-003-06 | Shipping and billing addresses are available for customer review. | BR-003-06 |
| AC-003-07 | Customers can proceed with checkout without entering optional order comments. | BR-003-07 |
| AC-003-08 | Payment submission is rejected when mandatory payment fields are empty. | BR-003-09, BR-003-10, BR-003-11, BR-003-12 |
| AC-003-09 | An invalid test card number prevents payment submission. | BR-003-10, BR-003-13 |
| AC-003-10 | An expired test card prevents payment submission. | BR-003-11, BR-003-13 |
| AC-003-11 | An invalid security code prevents payment submission. | BR-003-12, BR-003-13 |
| AC-003-12 | The payment amount matches the total amount confirmed during order review. | BR-003-14 |
| AC-003-13 | A declined payment does not generate an order confirmation. | BR-003-15 |
| AC-003-14 | A customer can retry payment after a confirmed decline. | BR-003-16 |
| AC-003-15 | A payment timeout results in an unresolved payment status until the transaction outcome is verified. | BR-003-17, BR-003-18 |
| AC-003-16 | A pending transaction prevents a new charge for the same order. | BR-003-18 |
| AC-003-17 | Repeated payment submissions for the same attempt result in at most one successful charge. | BR-003-19, BR-003-20 |
| AC-003-18 | A successful payment results in a confirmed order with a unique identifier. | BR-003-21, BR-003-22 |
| AC-003-19 | The confirmation page displays the required order details. | BR-003-23 |
| AC-003-20 | Full card numbers and security codes are not displayed on the order confirmation page. | BR-003-24 |
| AC-003-21 | An email delivery failure does not invalidate a confirmed order. | BR-003-25 |
| AC-003-22 | A customer can download the invoice associated with a completed order. | BR-003-26 |
| AC-003-23 | Purchased items are removed from the cart after successful order completion. | BR-003-27 |
| AC-003-24 | A declined payment preserves the original cart contents. | BR-003-28 |

### 7.7 Security Considerations

- Authentication and authorization must be enforced server-side.
- Payment amounts must be validated against trusted pricing data.
- Payment processing must prevent duplicate charges.
- Sensitive payment information must not appear in logs,
  screenshots, videos, or test reports.
- Customers must only access their own order information.
- Invoice access must be restricted to authorized customers.
- Payment failures must not expose sensitive technical information.
- All payment tests must use synthetic data and authorized
  simulation environments.

### 7.8 Outstanding Clarifications

- What happens if the customer session expires during checkout?
- How should price changes during checkout be handled?
- What happens if a product becomes unavailable during payment?
- How long can a payment remain in a pending state?
- What is the retry policy for failed payment requests?
- How should successful payments with failed order creation
  be reconciled?
- How should simultaneous checkout attempts be handled?
- What is the expected behavior when invoice generation fails?
- What is the retry policy for failed confirmation emails?

These scenarios require additional stakeholder clarification
before their expected results can be finalized.

---

## 8. Requirements Summary

| User Story | Refinement Questions | Business Rules | Acceptance Criteria |
| --- | ---: | ---: | ---: |
| US-001 — Customer Registration | 9 | 18 | 10 |
| US-002 — Shopping Cart Management | 8 | 26 | 20 |
| US-003 — Order Completion | 7 | 28 | 24 |
| **Total** | **24** | **72** | **54** |

## 9. Requirements Limitations

The requirements documented in this file represent a
simulated business specification.

Some requirements may not be supported by the external
application under test.

Requirements involving backend processing, database
integrity, payment reconciliation, concurrency, and
third-party integrations may require controlled environments
or additional technical access.

Mocked responses may be used to validate client-side
behavior where appropriate.

Mock-based testing does not establish that the corresponding
backend controls have been implemented correctly.

Requirements that cannot be verified will be documented
as coverage limitations.

## 10. Related Documentation

- [Project Overview](project-overview.md)
- [Functional Mapping](functional-mapping.md)
- [Repository Structure](repository-structure.md)