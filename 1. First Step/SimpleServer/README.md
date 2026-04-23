# GitHub Actions Test Project

A simple Node.js project designed for testing CI/CD pipelines with GitHub Actions.

## Overview

This project demonstrates a basic setup for continuous integration and continuous deployment (CI/CD) using GitHub Actions. It includes:

- A simple Node.js HTTP server
- Basic test suite
- GitHub Actions workflow configuration

## Project Structure

```
.
├── .github/
│   └── workflows/
│       └── ci-cd.yml          # GitHub Actions workflow configuration
├── .gitignore                 # Git ignore file
├── index.js                   # Main application
├── test.js                    # Test file
├── package.json              # Project configuration
└── README.md                 # This file
```

## Getting Started

### Prerequisites

- Node.js 14.x or higher
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd 1.\ First\ Step
```

2. Install dependencies:

```bash
npm install
```

### Running the Application

Start the server:

```bash
npm start
```

The server will run on `http://127.0.0.1:3000`

### Running Tests

Run the test suite:

```bash
npm test
```

## GitHub Actions Workflow

The CI/CD pipeline is configured in `.github/workflows/ci-cd.yml` and:

- **Triggers**: On push to `main` or `develop`, and on pull requests to `main`
- **Matrix Testing**: Tests against Node.js versions 14.x, 16.x, and 18.x
- **Steps**:
  1. Checks out the code
  2. Sets up Node.js environment
  3. Installs dependencies
  4. Runs tests
  5. Verifies the application starts successfully

## What's Included

### index.js

A simple HTTP server that responds with a welcome message.

### test.js

A basic test suite that verifies:

- Module loads without errors
- Basic math operations work
- String validation works

### ci-cd.yml

GitHub Actions workflow that automates testing on code changes.

## License

MIT

## Notes

This is a minimal setup for learning GitHub Actions. Feel free to expand it with:

- More comprehensive tests
- Linting (ESLint)
- Code coverage reporting
- Deployment steps
- Environment-specific configurations
