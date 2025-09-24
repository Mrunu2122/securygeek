# 🚀 Issue Tracker

A modern, full-stack issue tracking application built with Angular and FastAPI. This application helps teams track, manage, and resolve issues efficiently with a clean, intuitive interface and powerful backend API.

![Issue Tracker Screenshot](screenshot.png)

## ✨ Features

### Backend (FastAPI)
- **RESTful API** - Full CRUD operations for issues
- **Advanced Filtering** - Filter by status, priority, assignee, and more
- **Search** - Full-text search across issue titles and descriptions
- **Pagination** - Handle large datasets with ease
- **Input Validation** - Robust validation using Pydantic models
- **Documentation** - Interactive API documentation with Swagger UI and ReDoc
- **Type Safety** - Built with Python type hints and Pydantic
- **CORS** - Cross-Origin Resource Sharing support
- **In-memory Storage** - Simple storage for development (can be extended to use a database)

### Frontend (Angular)
- **Responsive Design** - Works on desktop and mobile devices
- **Modern UI** - Built with Angular Material components
- **Real-time Updates** - See changes immediately
- **Advanced Filtering & Sorting** - Find issues quickly with powerful filtering options
- **Clean Architecture** - Well-structured, maintainable codebase
- **Type Safety** - Built with TypeScript
- **Lazy Loading** - Optimized performance with lazy-loaded feature modules
- **Error Handling** - User-friendly error messages and loading states

## 🛠 Tech Stack

### Frontend
- **Framework**: [Angular](https://angular.io/) 15+
- **UI Components**: [Angular Material](https://material.angular.io/)
- **State Management**: [RxJS](https://rxjs.dev/)
- **Build Tool**: [Angular CLI](https://angular.io/cli)
- **Testing**: [Jasmine](https://jasmine.github.io/) + [Karma](https://karma-runner.github.io/)

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/)
- **Language**: Python 3.8+
- **Validation**: [Pydantic](https://pydantic-docs.helpmanual.io/)
- **API Documentation**: [OpenAPI](https://swagger.io/specification/)
- **Server**: [Uvicorn](https://www.uvicorn.org/)

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm 8+
- Python 3.8+
- Angular CLI (for frontend development)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/issue-tracker.git
   cd issue-tracker
   ```

2. **Set up the Backend**
   ```bash
   cd backend
   # Create and activate virtual environment
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On Unix or MacOS:
   source venv/bin/activate
   
   # Install dependencies
   pip install -r requirements.txt
   
   # Run the development server
   uvicorn main:app --reload
   ```

3. **Set up the Frontend**
   ```bash
   cd ../frontend
   # Install dependencies
   npm install
   
   # Start the development server
   ng serve
   ```

4. **Access the Application**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs
   - Alternative API docs: http://localhost:8000/redoc

## 🏗 Project Structure

```
issue-tracker/
├── backend/                 # FastAPI backend
│   ├── main.py             # Main application file
│   ├── requirements.txt    # Python dependencies
│   ├── models/             # Pydantic models
│   ├── routers/            # API route handlers
│   ├── services/           # Business logic
│   └── README.md           # Backend documentation
│
├── frontend/               # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/     # Reusable components
│   │   │   ├── services/       # Data services
│   │   │   ├── models/         # TypeScript interfaces
│   │   │   ├── pipes/          # Custom pipes
│   │   │   └── app.*           # Root component and module
│   │   ├── assets/             # Static assets
│   │   └── environments/       # Environment configurations
│   ├── angular.json           # Angular CLI config
│   ├── package.json           # Frontend dependencies
│   └── README.md              # Frontend documentation
│
└── README.md                 # This file
```

## 📚 API Documentation

The API is fully documented using OpenAPI (Swagger). You can access the interactive documentation at:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### Main Endpoints

| Method | Endpoint       | Description                     |
|--------|----------------|---------------------------------|
| GET    | /health        | Health check                    |
| GET    | /issues        | List all issues (with filters)  |
| POST   | /issues        | Create a new issue              |
| GET    | /issues/{id}   | Get issue by ID                 |
| PUT    | /issues/{id}   | Update an issue                 |
| DELETE | /issues/{id}   | Delete an issue                 |

### Query Parameters for GET /issues

| Parameter  | Type    | Description                                    |
|------------|---------|------------------------------------------------|
| status     | string  | Filter by status (open, in_progress, resolved) |
| priority   | string  | Filter by priority (low, medium, high)         |
| assignee   | string  | Filter by assignee email                       |
| search     | string  | Search in title and description                |
| sort_by    | string  | Field to sort by (default: updated_at)         |
| sort_order | string  | Sort order (asc/desc, default: desc)           |
| page       | integer | Page number (default: 1)                       |
| page_size  | integer | Items per page (default: 10, max: 100)         |

## Development

### Backend Development
```bash
cd backend
uvicorn main:app --reload
```

### Frontend Development
```bash
cd frontend
ng serve
```

## Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
ng test
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Prerequisites

- Python 3.8+
- Node.js 14+
- npm or Yarn
- Angular CLI (for development)

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: .\venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run the backend server:
   ```bash
   uvicorn main:app --reload
   ```

5. The API will be available at `http://localhost:8000`
6. API documentation (Swagger UI) is available at `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   ng serve
   ```

4. Open your browser and navigate to `http://localhost:4200`

## Project Structure

```
.
├── backend/               # FastAPI backend
│   ├── main.py           # Main application file
│   └── requirements.txt  # Python dependencies
├── frontend/             # Angular frontend
│   ├── src/
│   │   ├── app/         # Angular application code
│   │   └── assets/      # Static assets
│   └── package.json     # Node.js dependencies
└── README.md            # This file
```

## API Endpoints

- `GET /health` - Health check
- `GET /issues` - List all issues with filtering and pagination
- `POST /issues` - Create a new issue
- `GET /issues/{id}` - Get a specific issue
- `PUT /issues/{id}` - Update an issue

## Development

### Backend
- The backend uses FastAPI with automatic API documentation
- The development server automatically reloads when code changes
- For production, consider using a production ASGI server like Uvicorn with Gunicorn

### Frontend
- The frontend is built with Angular and Angular Material
- The development server supports hot module replacement
- Run `ng build --prod` for an optimized production build

## Testing

### Backend Tests
To run the backend tests:
```bash
cd backend
pytest
```

### Frontend Tests
To run the frontend tests:
```bash
cd frontend
ng test
```

## Deployment

### Backend
For production deployment, you might want to:
1. Use a production-grade ASGI server like Uvicorn with Gunicorn
2. Set up a proper database (e.g., PostgreSQL, MongoDB)
3. Configure environment variables for sensitive information
4. Set up proper CORS configuration

### Frontend
For production deployment:
1. Build the application: `ng build --prod`
2. Deploy the contents of the `dist/frontend` directory to your web server
3. Configure the API URL in the environment files

## License

This project is licensed under the MIT License.
