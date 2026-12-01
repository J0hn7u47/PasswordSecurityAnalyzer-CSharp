
# Tonzie PassGuard

### Password Security Analyzer & Generator

**Analyze. Generate. Protect.**

![Language](https://img.shields.io/badge/Language-C%23-512BD4)
![Backend](https://img.shields.io/badge/Backend-ASP.NET_Core-512BD4)
![Frontend](https://img.shields.io/badge/Frontend-React_Native-61DAFB)
![Expo](https://img.shields.io/badge/Expo-SDK_58-000020)
![Testing](https://img.shields.io/badge/Recorded_Tests-112_Passed-success)
![Status](https://img.shields.io/badge/Status-Academic_Prototype-blue)

---

## 1. Project Overview

Tonzie PassGuard is a password security analysis and
generation application developed as a CSC 461 Track 1
academic software project.

The application evaluates password strength, identifies
common password weaknesses, provides improvement
recommendations, and generates randomized passwords
using cryptographically secure random number generation.

The system combines a reusable C# implementation,
an ASP.NET Core REST API, and a React Native mobile
application built with Expo.

## 2. Project Objectives

- Develop a reusable password analysis component in C#.
- Evaluate passwords using multiple security criteria.
- Identify common passwords and predictable patterns.
- Provide meaningful password improvement suggestions.
- Generate passwords using cryptographically secure randomness.
- Integrate the C# implementation with a mobile application.
- Apply automated testing and software security practices.
- Demonstrate communication between frontend and backend components.

## 3. Key Features

### Password Analyzer

- Weak, Moderate, and Strong password classifications.
- Password strength score from 0 to 100.
- Password length evaluation.
- Uppercase and lowercase character detection.
- Numeric and special character detection.
- Common password detection.
- Sequential and repeated character detection.
- Password improvement recommendations.
- Password visibility controls.
- Clear password and analysis results.

### Password Generator

- Cryptographically secure random number generation.
- Adjustable mobile password length from 12 to 32 characters.
- Uppercase and lowercase letters.
- Numbers and special characters.
- Randomized character ordering.
- Copy generated passwords to the clipboard.
- Transfer generated passwords to the analyzer.

### Mobile Application

- Dark-themed mobile interface.
- Dedicated Analyze and Generate tabs.
- Visual password strength indicators.
- Character requirement indicators.
- Loading and error handling.
- Configurable backend API address.
- Android emulator and physical device testing.

## 4. Technology Stack

| Component | Technology |
|---|---|
| Core implementation | C# |
| Backend | ASP.NET Core |
| Frontend | React Native |
| Mobile framework | Expo SDK 58 |
| Frontend language | TypeScript |
| API communication | HTTP and JSON |
| Automated testing | xUnit |
| Random generation | RandomNumberGenerator |
| Version control | Git and GitHub |
| Development environment | Visual Studio Code |

## 5. System Architecture

The application uses a layered architecture that
separates the mobile interface, API communication,
and core password security logic.

```mermaid
flowchart TD
    A[React Native Mobile Application]
    B[ASP.NET Core REST API]
    C[Password Analyzer]
    D[Password Generator]
    E[Strength Score and Recommendations]
    F[RandomNumberGenerator]

    A <-->|HTTP and JSON| B
    B --> C
    B --> D
    C --> E
    D --> F
```

### Presentation Layer

Provides the mobile user interface, input validation,
password strength visualization, and user interaction.

### API Layer

Receives requests from the mobile application,
validates parameters, invokes the core implementation,
and returns JSON responses.

### Core Logic Layer

Contains the password analysis and password generation
algorithms independently of the mobile interface.

## 6. Repository Structure

```text
PasswordSecurityAnalyzer/
|
|-- PasswordAnalyzer.cs
|-- PasswordGenerator.cs
|-- Program.cs
|-- PasswordSecurityAnalyzer.csproj
|
|-- PasswordSecurityAnalyzer.Api/
|   |-- Program.cs
|   |-- PasswordSecurityAnalyzer.Api.csproj
|
|-- PasswordSecurityAnalyzer.Tests/
|   |-- UnitTest1.cs
|   |-- PasswordSecurityAnalyzer.Tests.csproj
|
|-- PasswordSecurityAnalyzerMobile/
|   |-- App.tsx
|   |-- app.json
|   |-- package.json
|   |-- package-lock.json
|   |-- tsconfig.json
|   |-- .env.example
|   |-- assets/
|
|-- .gitignore
|-- README.md
```
### 7. Prerequisites

The project was developed and tested using the following environment:

| Software | Tested Version |
|---|---|
| .NET SDK | 10.0.102 |
| Node.js | 24.20.0 |
| npm | 11.19.0 |
| Git | 2.51.0.windows.1 |
| Expo SDK | 58 |
| Operating System | Windows |

Additional requirements:

- .NET 10 SDK
- Expo Go for physical mobile device testing
- Android Studio (optional, for Android emulator testing)
- Visual Studio Code or another compatible code editor
- A trusted private network for physical device testing

All three C# projects target .NET 10.0 (net10.0).



## 8. REST API Documentation

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API status |
| POST | /analyze | Analyze password strength |
| GET | /generate | Generate a password |
| GET | /generate?length=24 | Generate a custom-length password |

### Analyze Password

Request:

```http
POST /analyze
Content-Type: application/json
```

```json
{
  "password": "Tonzie@2026!"
}
```

The response includes:

- Password strength classification
- Strength score
- Security suggestions
- Uppercase character status
- Lowercase character status
- Numeric character status
- Special character status

### Generate Password

```http
GET /generate?length=16
```

The API supports password lengths from 12 to 32
characters and defaults to 16 characters.

Invalid password lengths return an HTTP 400 response.

## 9. Password Strength Evaluation

The password analyzer evaluates several factors:

| Criterion | Purpose |
|---|---|
| Password length | Encourages longer passwords |
| Uppercase letters | Evaluates character diversity |
| Lowercase letters | Evaluates character diversity |
| Numbers | Evaluates character diversity |
| Special characters | Evaluates character diversity |
| Common passwords | Identifies predictable passwords |
| Sequential patterns | Identifies predictable sequences |
| Repeated characters | Identifies repetitive patterns |

The resulting score is limited to a range of 0 to 100.

Password strength classifications:

- Weak
- Moderate
- Strong

The score is a heuristic estimate and does not
guarantee resistance against password attacks.

## 10. Application Screenshots

### Password Analyzer

| Analyzer Home | Weak Password | Strong Password |
|:---:|:---:|:---:|
| <img src="screenshots/analyzer-home.jpeg" width="240"> | <img src="screenshots/weak-password.jpeg" width="240"> | <img src="screenshots/strong-password.jpeg" width="240"> |

### Password Generator

| Generator Interface | Generated Password |
|:---:|:---:|
| <img src="screenshots/generator-home.jpeg" width="240"> | <img src="screenshots/generated-password.jpeg" width="240"> |

All screenshots were captured during physical mobile device testing of Tonzie PassGuard on an iPhone.

## 11. Testing and Quality Assurance

The project was evaluated using automated unit tests,
manual API tests, mobile functionality tests,
security tests, and end-to-end system tests.

### Recorded Test Results

| Testing Category | Passed | Total |
|---|---:|---:|
| Core C# unit tests | 23 | 23 |
| Backend API tests | 15 | 15 |
| Mobile UI tests | 12 | 12 |
| Mobile functionality tests | 18 | 18 |
| Security and edge-case tests | 20 | 20 |
| Physical device regression tests | 10 | 10 |
| Final system tests | 14 | 14 |
| **Total** | **112** | **112** |

These results represent recorded test executions
during project development, including regression
and repeated end-to-end verification.

### Run Automated Tests

From the repository root:

```bash
dotnet test PasswordSecurityAnalyzer.Tests/PasswordSecurityAnalyzer.Tests.csproj
```

### Verify Mobile TypeScript

```bash
cd PasswordSecurityAnalyzerMobile
npx tsc --noEmit
```

### Verify Expo Compatibility

```bash
npx expo install --check
```

## 12. Security Considerations

The application incorporates the following practices:

- Cryptographically secure random number generation.
- Password input masking by default.
- Common password and pattern detection.
- API parameter validation.
- Error handling for unavailable backend connections.
- No intentional persistent password storage.
- Configurable backend network address.
- Dependency vulnerability auditing.
- Exclusion of local environment configuration from Git.

### Dependency Security Audit

The C# core, backend, and testing projects reported
no vulnerable packages during the NuGet audit.

The initial mobile dependency audit reported six
vulnerabilities, including one critical vulnerability.

Compatible dependency updates reduced the reported
vulnerabilities to three moderate reports and
eliminated the critical vulnerability.

The remaining reports originate from the Expo
dependency chain involving minimatch.

A forced Expo downgrade was avoided to preserve
application compatibility.

## 13. Known Limitations

- The development API uses unencrypted HTTP.
- Three moderate npm vulnerability reports remained
  at the time of the final dependency audit.
- Password strength evaluation is heuristic.
- The application does not check external breached
  password databases.
- The mobile application requires a reachable backend.
- Generated passwords copied to the clipboard are
  not automatically cleared by the application.

This application is an academic prototype and is
not intended for production password management.

Use fictional passwords when demonstrating or
testing the application.

## 14. Future Improvements

- HTTPS communication.
- API rate limiting.
- Improved password entropy estimation.
- Expanded common password detection.
- Privacy-preserving breached password checking.
- Automatic clipboard clearing.
- Improved accessibility.
- Additional automated integration tests.
- Production-ready mobile deployment.
- Continued dependency security maintenance.

## 15. Project Status

The core implementation, backend API, mobile
application, and recorded system testing have
been completed.

The project has been tested using both an Android
emulator and a physical mobile device.

## 16. Author

**John Akuila**

Computer Science

South Dakota State University

CSC 461 - Track 1

GitHub: https://github.com/J0hn7u47

---

**Tonzie PassGuard — Analyze. Generate. Protect.**
