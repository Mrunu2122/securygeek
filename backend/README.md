# Issue Tracker API

A FastAPI-based REST API for managing issues with support for filtering, sorting, and pagination.

## Features

- **CRUD Operations**: Full support for creating, reading, updating, and deleting issues
- **Advanced Filtering**: Filter by status, priority, and assignee
- **Search**: Full-text search across titles and descriptions
- **Sorting**: Sort by any field in ascending or descending order
- **Pagination**: Control over page size and number
- **Validation**: Request validation using Pydantic models
- **Documentation**: Interactive API documentation with Swagger UI and ReDoc
- **Health Check**: Endpoint to verify API status

## Tech Stack

- **Framework**: FastAPI
- **Language**: Python 3.8+
- **Validation**: Pydantic
- **API Documentation**: OpenAPI (Swagger)
- **Development Server**: Uvicorn

## Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Git (for version control)

## Installation

1. **Clone the repository** (if you haven't already)
   ```bash
   git clone https://github.com/yourusername/issue-tracker.git
   cd issue-tracker/backend
   ```

2. **Set up a virtual environment**
   ```bash
   # Create a virtual environment
   python -m venv venv
   
   # Activate the virtual environment
   # On Windows:
   .\venv\Scripts\activate
   # On Unix or MacOS:
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the development server**
   ```bash
   uvicorn main:app --reload
   ```

5. **Access the API**
   - API: http://localhost:8000
   - Interactive API docs: http://localhost:8000/docs
   - Alternative API docs: http://localhost:8000/redoc

## API Endpoints

### Health Check
- `GET /health` - Check if the API is running

### Issues
- `GET /issues` - List all issues (with filters)
- `POST /issues` - Create a new issue
- `GET /issues/{id}` - Get a specific issue
- `PUT /issues/{id}` - Update an issue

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

## Request/Response Examples

### Create an Issue
```http
POST /issues
Content-Type: application/json

{
  "title": "Fix login issue",
  "description": "Users unable to login with correct credentials",
  "status": "open",
  "priority": "high",
  "assignee": "user@example.com"
}
```

### List Issues with Filters
```http
GET /issues?status=open&priority=high&sort_by=created_at&sort_order=desc&page=1&page_size=20
```

## Development

### Running Tests
```bash
pytest
```

### Code Formatting
```bash
# Install development dependencies
pip install black isort

# Format code
black .
isort .
```

### Linting
```bash
# Install flake8
pip install flake8

# Run linter
flake8
```

## Deployment

For production deployment, consider using:
- Gunicorn with Uvicorn workers
- Environment variables for configuration
- A proper database (currently using in-memory storage)
- HTTPS with a reverse proxy (Nginx, Traefik, etc.)

## Environment Variables

Create a `.env` file in the backend directory:

```env
# Server Configuration
HOST=0.0.0.0
PORT=8000
DEBUG=True

# CORS (if needed)
CORS_ORIGINS=http://localhost:4200,http://localhost:3000
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.


The API will be available at `http://localhost:8000`

## API Documentation

Once the server is running, you can access:

- Interactive API docs: http://localhost:8000/docs
- Alternative API docs: http://localhost:8000/redoc

## API Endpoints

- `GET /health` - Health check
- `GET /issues` - List issues with filtering, sorting, and pagination
- `POST /issues` - Create a new issue
- `GET /issues/{id}` - Get a single issue
- `PUT /issues/{id}` - Update an issue

## Example Requests

### List Issues with Filters
```
GET /issues?status=open&priority=high&assignee=user@example.com&search=login&sort_by=created_at&sort_order=desc&page=1&page_size=10
```

### Create Issue
```
POST /issues
{
  "title": "Fix login page",
  "description": "The login button is not working on mobile",
  "status": "open",
  "priority": "high",
  "assignee": "user@example.com"
}
```

### Update Issue
```
PUT /issues/{id}
{
  "status": "in_progress",
  "assignee": "developer@example.com"
}
```
