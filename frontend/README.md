# 🎨 Issue Tracker Frontend

This is the frontend for the Issue Tracker application, built with **Angular 15+** and **Angular Material**. It provides a responsive, user-friendly interface for managing issues with a clean, modern design.

## ✨ Features

- 🎨 **Modern UI** - Beautiful, responsive interface built with Angular Material
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- ⚡ **Real-time Updates** - See changes immediately without page refresh
- 🔍 **Advanced Filtering** - Filter issues by status, priority, assignee, and more
- 🔎 **Powerful Search** - Full-text search across issue titles and descriptions
- 🔄 **Sorting & Pagination** - Handle large datasets with ease
- 📝 **Intuitive Forms** - Create and edit issues with a clean, user-friendly form
- 🚀 **Performance Optimized** - Lazy loading, change detection strategies, and more
- 🛡 **Type Safety** - Built with TypeScript for better developer experience
- 🧪 **Tested** - Comprehensive test coverage with Jasmine and Karma

## 🛠 Tech Stack

- **Framework**: [Angular](https://angular.io/) 15+
- **UI Components**: [Angular Material](https://material.angular.io/)
- **State Management**: [RxJS](https://rxjs.dev/)
- **Build Tool**: [Angular CLI](https://angular.io/cli)
- **Testing**: [Jasmine](https://jasmine.github.io/) + [Karma](https://karma-runner.github.io/)
- **Linting**: [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/)
- **Package Manager**: npm

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) 16+ and npm 8+
- [Angular CLI](https://angular.io/cli) (for development)
- Backend API (see [backend README](../backend/README.md))
- Git (for version control)

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/issue-tracker.git
   cd issue-tracker/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure the API URL**
   Update the API URL in `src/environments/environment.ts` to point to your backend:
   ```typescript
   export const environment = {
     production: false,
     apiUrl: 'http://localhost:8000'  // Replace with your backend URL
   };
   ```

4. **Start the development server**
   ```bash
   ng serve
   ```
   The application will be available at `http://localhost:4200`

## 🏗 Project Structure

```
src/
├── app/
│   ├── components/           # Reusable UI components
│   │   ├── issue-list/       # Issue listing with filtering and sorting
│   │   ├── issue-form/       # Create/Edit issue form
│   │   └── issue-detail/     # Detailed issue view
│   │
│   ├── services/             # Data services
│   │   ├── issue.service.ts  # API service for issues
│   │   └── notification.service.ts  # User notifications
│   │
│   ├── models/               # TypeScript interfaces/types
│   │   └── issue.model.ts    # Issue data model
│   │
│   ├── pipes/                # Custom pipes
│   │   ├── truncate.pipe.ts  # Truncate long text
│   │   └── filter.pipe.ts    # Custom filtering
│   │
│   ├── guards/               # Route guards
│   │   └── auth.guard.ts     # Authentication guard
│   │
│   ├── interceptors/         # HTTP interceptors
│   │   ├── auth.interceptor.ts  # Add auth tokens
│   │   └── error.interceptor.ts # Handle HTTP errors
│   │
│   ├── utils/                # Utility functions
│   │   └── helpers.ts        # Helper functions
│   │
│   ├── app.routes.ts         # Application routes
│   ├── app.component.ts      # Root component
│   └── app.module.ts         # Root module
│
├── assets/                   # Static assets (images, fonts, etc.)
│   ├── images/               # Image assets
│   └── styles/               # Global styles
│
├── environments/             # Environment configurations
│   ├── environment.ts        # Development environment
│   └── environment.prod.ts   # Production environment
│
├── styles.scss               # Global styles
└── main.ts                   # Application entry point
```

## 🛠 Development

### Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

### Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

### Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

### Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via [Protractor](http://www.protractortest.org/).

### Code scaffolding

Generate components, services, and more with Angular CLI:

```bash
# Generate a new component
ng generate component component-name

# Generate a new service
ng generate service service-name

# Generate a new module
ng generate module module-name

# Generate a new pipe
ng generate pipe pipe-name

# Generate a new directive
g ng generate directive directive-name
```

## 📦 Dependencies

### Main Dependencies
- `@angular/*` - Angular framework
- `@angular/material` - Angular Material components
- `@angular/cdk` - Angular Component Dev Kit
- `rxjs` - Reactive Extensions for JavaScript
- `typescript` - TypeScript language support

### Development Dependencies
- `@angular/cli` - Angular CLI
- `@angular-devkit/build-angular` - Angular build tools
- `@types/*` - TypeScript type definitions
- `jasmine` - Testing framework
- `karma` - Test runner
- `eslint` - Linting
- `prettier` - Code formatting

## 📝 Environment Configuration

### Development Environment
```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000',
  enableDebug: true
};
```

### Production Environment
```typescript
// src/environments/environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.yourdomain.com',
  enableDebug: false
};
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Angular](https://angular.io/) - The web framework used
- [Angular Material](https://material.angular.io/) - UI component library
- [RxJS](https://rxjs.dev/) - Reactive programming library
- [FastAPI](https://fastapi.tiangolo.com/) - Backend framework

### Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

### Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

### Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice.

## Styling Guidelines

- Use Angular Material components when possible
- Follow the [Angular Style Guide](https://angular.io/guide/styleguide)
- Keep components small and focused
- Use SCSS for styling with BEM methodology
- Mobile-first responsive design

## Environment Configuration

Environment-specific settings can be found in:
- `src/environments/environment.ts` (development)
- `src/environments/environment.prod.ts` (production)

## Production Build

To build the application for production:

```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## Deployment

For production deployment, you can use:
- **Static Hosting**: Netlify, Vercel, GitHub Pages
- **Containerization**: Docker + Nginx
- **Cloud Platforms**: AWS S3 + CloudFront, Firebase Hosting

Example deployment to Netlify:
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
ng build --prod

# Deploy
netlify deploy --dir=dist/issue-tracker
```

## Troubleshooting

### Common Issues

1. **API Connection Issues**
   - Verify the backend server is running
   - Check CORS settings on the backend
   - Verify the API URL in environment files

2. **Dependency Issues**
   ```bash
   # Delete node_modules and reinstall
   rm -rf node_modules
   npm install
   ```

3. **Build Errors**
   - Make sure all TypeScript errors are resolved
   - Check for version conflicts in package.json

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

## Support

For support, please open an issue in the GitHub repository.
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
