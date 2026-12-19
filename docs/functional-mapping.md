# Functional Mapping

## 1. Purpose

This document identifies and organizes the functional areas
of the e-commerce application under test.

The functional mapping provides a foundation for requirements
analysis, risk assessment, test design, automation planning,
and requirements traceability.

## 2. Application Under Test

| Attribute | Description |
| --- | --- |
| Application | Automation Exercise |
| URL | https://automationexercise.com/ |
| Business Domain | E-commerce |
| Project Context | ShopFlow Commerce — QA Simulation |

## 3. Verification Status

| Status | Description |
| --- | --- |
| Confirmed | Feature verified in the target application. |
| Pending Verification | Feature awaiting verification. |
| Specification Gap | Observed behavior differs from the simulated specification. |
| Not Supported | Feature confirmed as unavailable in the target application. |

Verification status describes functional availability and
alignment with the specification.

It does not represent individual test execution results.

## 4. Functional Inventory

### 4.1 Account Management

| Feature ID | Module | Feature | Description | Verification Status |
| --- | --- | --- | --- | --- |
| F-001 | Account | User Registration | Allow new customers to create an account. | Pending Verification |
| F-002 | Account | Login | Allow registered customers to authenticate. | Pending Verification |
| F-003 | Account | Logout | Allow customers to end their authenticated sessions. | Pending Verification |
| F-004 | Account | Account Deletion | Allow customers to delete their accounts. | Pending Verification |

### 4.2 Navigation and Home Page

| Feature ID | Module | Feature | Description | Verification Status |
| --- | --- | --- | --- | --- |
| F-005 | Navigation | Global Navigation | Allow users to navigate between application pages. | Pending Verification |
| F-006 | Home | Featured Products | Display featured products. | Pending Verification |
| F-007 | Home | Promotional Carousel | Display promotional content and navigation links. | Pending Verification |

### 4.3 Product Catalog

| Feature ID | Module | Feature | Description | Verification Status |
| --- | --- | --- | --- | --- |
| F-008 | Products | Product Listing | Display available products. | Pending Verification |
| F-009 | Products | Product Search | Allow users to search for products. | Pending Verification |
| F-010 | Products | Category Navigation | Allow users to browse products by category. | Pending Verification |
| F-011 | Products | Brand Navigation | Allow users to browse products by brand. | Pending Verification |
| F-012 | Products | Product Details | Display detailed product information. | Pending Verification |
| F-013 | Products | Product Reviews | Allow users to submit product reviews. | Pending Verification |

### 4.4 Shopping Cart

| Feature ID | Module | Feature | Description | Verification Status |
| --- | --- | --- | --- | --- |
| F-014 | Cart | Add Products | Allow users to add products to the shopping cart. | Pending Verification |
| F-015 | Cart | View Cart | Display products added to the shopping cart. | Pending Verification |
| F-016 | Cart | Remove Products | Allow users to remove individual products. | Pending Verification |
| F-017 | Cart | Price Calculation | Calculate and display subtotals and order totals. | Pending Verification |
| F-027 | Cart | Update Quantity | Allow users to modify product quantities directly in the cart. | Pending Verification |

### 4.5 Checkout and Payment

| Feature ID | Module | Feature | Description | Verification Status |
| --- | --- | --- | --- | --- |
| F-018 | Checkout | Checkout Initiation | Allow customers to initiate the checkout process. | Pending Verification |
| F-019 | Checkout | Order Review | Display order details and customer addresses. | Pending Verification |
| F-020 | Checkout | Order Comments | Allow customers to provide additional order instructions. | Pending Verification |
| F-021 | Checkout | Payment | Allow customers to submit simulated payment information. | Pending Verification |
| F-022 | Checkout | Order Confirmation | Display confirmation of a successfully completed order. | Pending Verification |
| F-023 | Checkout | Invoice Download | Allow customers to download an order invoice. | Pending Verification |

### 4.6 Contact and Subscription

| Feature ID | Module | Feature | Description | Verification Status |
| --- | --- | --- | --- | --- |
| F-024 | Contact | Contact Form | Allow users to submit contact requests. | Pending Verification |
| F-025 | Contact | File Attachment | Allow users to attach files to contact requests. | Pending Verification |
| F-026 | Subscription | Newsletter Subscription | Allow users to subscribe to the newsletter. | Pending Verification |

## 5. Functional Summary

| Functional Area | Identified Features |
| --- | ---: |
| Account Management | 4 |
| Navigation and Home Page | 3 |
| Product Catalog | 6 |
| Shopping Cart | 5 |
| Checkout and Payment | 6 |
| Contact and Subscription | 3 |
| **Total** | **27** |

## 6. Expected Functional Dependencies

| Feature ID | Feature | Dependency |
| --- | --- | --- |
| F-002 | Login | Existing customer account |
| F-003 | Logout | Active authenticated session |
| F-004 | Account Deletion | Active authenticated session |
| F-014 | Add Products | Available product |
| F-016 | Remove Products | Existing cart item |
| F-017 | Price Calculation | Product prices and quantities |
| F-019 | Order Review | Valid cart and authenticated customer |
| F-021 | Payment | Valid checkout information |
| F-022 | Order Confirmation | Successful payment processing |
| F-023 | Invoice Download | Completed order |
| F-027 | Update Quantity | Existing cart item |

These dependencies are preliminary and will be validated
during functional exploration and test design.

## 7. Security Considerations

Security-related considerations include:

- Authentication and session management.
- Access control for customer-specific resources.
- Protection of customer information.
- Integrity of product prices and order totals.
- Protection against unauthorized account operations.
- Prevention of unintended duplicate transactions.

These considerations represent potential risk areas,
not confirmed vulnerabilities.

## 8. Scope and Limitations

This inventory includes observed and proposed features.

The presence of a feature in this document does not guarantee
that it is supported by the target application or selected
for automation.

The final automation scope will be determined through
functional verification, risk assessment, and technical
feasibility analysis.