# Cypress E-commerce Automation

[![Project status: In Development](https://img.shields.io/badge/Status-In_Development-2563EB?style=flat-square)](#project-status)
[![License: MIT](https://img.shields.io/badge/License-MIT-15803D?style=flat-square)](LICENSE)

Which parts of an online purchase should we automate first?
This QA portfolio project uses a simulated risk assessment to prioritize cart operations,
order totals, checkout, and payment confirmation for a planned Cypress suite.

**Start here** · [Review the risk assessment](docs/initial-risk-assessment.md) · [Explore the requirements](docs/requirements-analysis.md)

## Project Status

**Test analysis and automation planning.** The repository contains five QA documents.
Cypress setup, automated tests, and continuous integration are still planned.

- [x] Map the customer journey and refine requirements
- [x] Assess risks and define testing priorities
- [x] Document the proposed repository structure
- [ ] Implement and run the Cypress suite

## Table of Contents

- **Overview** · [Status](#project-status) · [Business context](#business-context) · [Application](#application-under-test) · [Objectives](#project-objectives)
- **Testing** · [Strategy](#testing-strategy) · [Scope](#testing-scope) · [Risks](#risk-based-testing) · [QA documents](#quality-documentation)
- **Implementation** · [Technology](#technology-stack) · [Repository](#repository-structure) · [Test data](#test-data-management)
- **More** · [Limitations](#known-limitations) · [Roadmap](#roadmap) · [License](#license) · [Author](#author)

## Business Context

ShopFlow Commerce is a fictional retailer. A broken checkout can cost a sale.
An incorrect total can lead to a dispute even when the customer receives an order confirmation.
These consequences guide the choice of regression scenarios.

## Application Under Test

[Automation Exercise](https://automationexercise.com/) is the training application for this project.
ShopFlow’s business rules are part of the simulation. When observed behavior differs from
a proposed rule, the first step is to check which requirement applies before reporting a defect.

## Project Objectives

- Connect business requirements to failure scenarios and test priorities.
- Design independent tests with repeatable setup and clear expected results.
- Document what each check can establish and which risks remain open.

[↑ Back to Table of Contents](#table-of-contents)

## Testing Strategy

Exploratory testing will help clarify ambiguous behavior. The planned regression suite
will combine browser tests for customer journeys with selected API checks.
Automation candidates depend on business impact, execution frequency, feasibility,
and maintenance effort.

**Example scenario for R-007** · Add two units of a product and one unit of another.
Calculate the expected total from unit prices and quantities. Remove the second product,
then verify that the first quantity stays at two and the total drops by the removed item's price.

## Testing Scope

| Area | Planned checks |
| --- | --- |
| Account | Registration, login, logout, and invalid credentials |
| Catalog | Search results, browsing, and product details |
| Cart | Product addition, removal, quantities, and totals |
| Checkout | Eligibility, order review, simulated payment, and confirmation |
| API | Selected requests, response data, and error handling |

**Outside the current scope** · Load and stress testing, penetration testing, comprehensive
accessibility and device compatibility audits, direct database checks, real transactions,
and third-party payment provider validation.

## Risk-Based Testing

The assessment uses **simulated** defect history and release assumptions.
Each score equals likelihood × impact, with both factors rated from 1 to 5.
Scores from 20 to 25 are critical in this model.

| Risk | Potential failure | Likelihood | Impact | Score |
| --- | --- | ---: | ---: | ---: |
| R-005 | A customer cannot add an available product | 5 | 5 | 25 |
| R-007 | The cart shows an incorrect subtotal or total | 4 | 5 | 20 |
| R-008 | An eligible customer cannot start checkout | 5 | 5 | 25 |
| R-009 | A payment is incorrect or duplicated | 5 | 5 | 25 |

**Why score alone does not determine priority** · R-010 scores 10/25.
A session that stays active after logout could expose customer data on a shared device,
so logout deserves earlier testing than its score alone suggests.

## Quality Documentation

| Document | What you can review |
| --- | --- |
| [Project Overview](docs/project-overview.md) | Business assumptions, scope, and constraints |
| [Functional Mapping](docs/functional-mapping.md) | Customer actions and feature IDs |
| [Requirements Analysis](docs/requirements-analysis.md) | User stories, business rules, acceptance criteria, and open questions |
| [Initial Risk Assessment](docs/initial-risk-assessment.md) | Risk scores, rationale, mitigation, and testing priorities |
| [Repository Structure](docs/repository-structure.md) | Directory responsibilities and naming conventions |

[↑ Back to Table of Contents](#table-of-contents)

## Technology Stack

| Technology | Role | Status |
| --- | --- | --- |
| Git | Version control | In use |
| GitHub | Repository hosting | In use |
| Markdown | QA documentation | In use |
| JavaScript | Test logic and helpers | Planned |
| Cypress | Browser and API tests | Planned |
| Node.js | Runtime for project tooling | Planned |
| npm | Dependencies and scripts | Planned |
| GitHub Actions | Continuous integration | Planned |

## Repository Structure

<details>
<summary><strong>Current repository files</strong></summary>

```text
cypress-ecommerce-automation/
├── docs/
│   ├── functional-mapping.md
│   ├── initial-risk-assessment.md
│   ├── project-overview.md
│   ├── repository-structure.md
│   └── requirements-analysis.md
├── .gitignore
├── LICENSE
└── README.md
```

</details>

<details>
<summary><strong>Planned automation directories</strong></summary>

| Directory | Responsibility |
| --- | --- |
| `cypress/e2e/` | End-to-end specifications by feature |
| `cypress/pages/` | Shared page interactions and selectors |
| `cypress/fixtures/` | Static, non-sensitive test data |
| `cypress/support/` | Shared setup and custom commands |
| `cypress/utils/` | Helpers and data generation |
| `.github/workflows/` | Continuous integration workflows |

</details>

## Test Data Management

Tests will use synthetic data and generate unique values when needed.
Fixtures will contain only reusable, non-sensitive data. Credentials and tokens will stay
outside version control. Cleanup will target only records created by the tests, where supported.
Screenshots, logs, and reports will be reviewed for sensitive information before sharing.

[↑ Back to Table of Contents](#table-of-contents)

## Known Limitations

The training site is externally maintained. Availability, shared data, and interface
changes can affect results. The project has no direct access to source code,
database records, or payment provider logs.

**Payment evidence** · A confirmation page can show that the browser reached the end of
checkout. Proving that a retry generated only one charge would require transaction records
from an authorized payment test environment. R-009 therefore remains only partially
addressable through the planned browser checks.

## Roadmap

<details>
<summary><strong>View the implementation plan</strong></summary>

| Phase | Expected deliverable |
| --- | --- |
| 1. Setup | Reproducible local Cypress environment |
| 2. Test design | Scenarios linked to requirements and risk IDs |
| 3. Browser tests | Independent checks for critical customer journeys |
| 4. API tests | Checks for selected interactions and failure conditions |
| 5. Continuous integration | GitHub Actions workflow for regression runs |
| 6. Reporting | Execution evidence and documented coverage gaps |
| 7. Maintenance | Review of unstable tests and changing requirements |

</details>

## License

Released under the [MIT License](LICENSE).

## Author

**Bruno Benitte** · Software Quality Assurance · [GitHub](https://github.com/brunobenitte)

[↑ Back to Table of Contents](#table-of-contents)
