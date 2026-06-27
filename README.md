# Issue-App

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.3.12.

## Description

The project serves to create issues, display the details of a issue, and provide an overview of all issues.

## Technologies

- Angular Version 17.3.12
- Angular Material Version 17.3.10

## Structure

- dashboard.component.ts: Dashboard component that displays all issues for the current user. It loads the issues from the backend and allows navigation to the issue detail view or the new issue form.
- issue.detail.ts: Issue Detail Component that displays the details of a specific issue. It retrieves the issue ID from the route and loads the corresponding issue from the backend service.
- issue.form.ts: Issue Form Component that is responsible for creating a new issue. It provides a form for users to enter issue data and submits new issues to the backend service.
- issue.model.ts: The issue model that holds the information of a issue.
- error-handler.service.ts: Service for handling HTTP errors across the application. It distinguishes between client-side and server-side errors.
- issue-service.ts: Issue Service for handling API calls related to issues. Provides methods to fetch, create and check issues.

## Build

Run `ng serve --open` to build and serve the project, rebuilding on file changes.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
