# API Testing Practice

![Cypress](https://img.shields.io/badge/Cypress-API_Testing-green)
![QA](https://img.shields.io/badge/QA-Automation-blue)
![REST API](https://img.shields.io/badge/REST-API-orange)

API testing practice project using Cypress and DummyJSON REST API.

## Project Objective

The goal of this project is to practice authentication flows, token validation, response validation, status code assertions, and negative testing scenarios using API requests.

## Tested Scenarios

### Authentication Testing

- Valid login
- Invalid login
- Access token validation

### API Validation

- POST request validation
- Status code validation
- Response body validation
- JSON property validation

### Negative Testing

- Invalid credentials handling
- Error message validation

## Project Structure

- `cypress/e2e/API` → API automated tests
- `screenshots` → Test execution evidence

## Tools Used

- Cypress
- REST APIs
- JavaScript
- JSON
- Git
- GitHub

## Skills Demonstrated

- API Testing
- Authentication Testing
- Status Code Validation
- Response Validation
- Negative Testing
- QA Analysis
- Request Chaining

## Test Execution Evidence

### API Tests Passed

![API Tests Passed](screenshots/api-tests-passed.png)

## How to Run the Project

Clone the repository:

```bash
git clone https://github.com/thiagoqueirozm/api-testing-practice.git
```

Access the project folder:

```bash
cd api-testing-practice
```

Install dependencies:

```bash
npm install
```

Open Cypress:

```bash
npx cypress open
```

Run the API test spec from the Cypress interface.

## Key Learnings

- Understanding REST API testing workflows
- Validating authentication flows
- Working with JSON responses
- Applying negative testing techniques
- Organizing automated API tests with Cypress

## Author

Thiago Queiroz Meneses dos Santos
