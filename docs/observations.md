# Lab 1 Observations

## Objective

Establish a foundational DevOps workflow using GitHub and Jenkins with
automated build, test, and deployment stages.

## Architecture

```text
Developer
   |
   | git push
   v
GitHub
   |
   v
Jenkins
   |
   +--> Checkout
   +--> Build
   +--> Test
   +--> Deploy
   |
   v
Deployment Artifact
```

## Stage Observations

### Checkout
Jenkins obtains the source code from the configured GitHub repository.

### Build
The pipeline executes `npm install` to install application dependencies.

### Test
The pipeline executes `npm test` using Node's built-in test runner.

### Deploy
The pipeline creates a `deploy/` directory and copies the application source
and package manifest into it.

## Record Actual Results

- Build result: __________________
- Test result: ___________________
- Deploy result: _________________
- Jenkins build number: __________
- Execution date: ________________

## Screenshots

Put actual screenshots in `docs/screenshots/`.

Recommended evidence:

1. GitHub repository
2. Ubuntu/tool versions
3. Git history
4. Jenkins installation
5. Jenkins configuration
6. Jenkinsfile
7. Pipeline stages
8. Console output
9. Deployment result

## Practices Demonstrated

- Git-based source control
- Meaningful commits
- Declarative Jenkins pipeline
- Automated dependency installation
- Automated testing
- Automated deployment
- Pipeline-as-code
- Reproducible setup
- Documented evidence
