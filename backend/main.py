from fastapi import FastAPI, HTTPException, Depends, status, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
import uuid
from enum import Enum

app = FastAPI(title="Issue Tracker API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory database
issues_db = {}

# Enums
class IssueStatus(str, Enum):
    OPEN = "open"
    IN_PROGRESS = "in_progress"
    RESOLVED = "resolved"
    CLOSED = "closed"

class IssuePriority(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"

# Models
class IssueBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: Optional[str] = None
    status: IssueStatus = IssueStatus.OPEN
    priority: IssuePriority = IssuePriority.MEDIUM
    assignee: Optional[str] = None

class IssueCreate(IssueBase):
    pass

class IssueUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = None
    status: Optional[IssueStatus] = None
    priority: Optional[IssuePriority] = None
    assignee: Optional[str] = None

class Issue(IssueBase):
    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Helper functions
def get_issues_list(
    status: Optional[str] = None,
    priority: Optional[str] = None,
    assignee: Optional[str] = None,
    search: Optional[str] = None,
    sort_by: str = "updated_at",
    sort_order: str = "desc",
    page: int = 1,
    page_size: int = 10
):
    filtered_issues = list(issues_db.values())
    
    # Apply filters
    if status:
        filtered_issues = [i for i in filtered_issues if i.status == status]
    if priority:
        filtered_issues = [i for i in filtered_issues if i.priority == priority]
    if assignee:
        filtered_issues = [i for i in filtered_issues if i.assignee == assignee]
    if search:
        search = search.lower()
        filtered_issues = [
            i for i in filtered_issues 
            if search in i.title.lower() or 
               (i.description and search in i.description.lower())
        ]
    
    # Apply sorting
    reverse = sort_order.lower() == "desc"
    try:
        filtered_issues.sort(
            key=lambda x: getattr(x, sort_by, x.updated_at), 
            reverse=reverse
        )
    except AttributeError:
        # If sort_by is invalid, default to updated_at
        filtered_issues.sort(key=lambda x: x.updated_at, reverse=reverse)
    
    # Apply pagination
    total = len(filtered_issues)
    start = (page - 1) * page_size
    end = start + page_size
    paginated_issues = filtered_issues[start:end]
    
    return {
        "items": paginated_issues,
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": (total + page_size - 1) // page_size
    }

# Routes
@app.get("/health")
async def health_check():
    return {"status": "ok"}

@app.get("/issues", response_model=Dict[str, Any])
async def list_issues(
    status: Optional[str] = None,
    priority: Optional[str] = None,
    assignee: Optional[str] = None,
    search: Optional[str] = None,
    sort_by: str = "updated_at",
    sort_order: str = "desc",
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100)
):
    return get_issues_list(
        status=status,
        priority=priority,
        assignee=assignee,
        search=search,
        sort_by=sort_by,
        sort_order=sort_order,
        page=page,
        page_size=page_size
    )

@app.post("/issues", response_model=Issue, status_code=status.HTTP_201_CREATED)
async def create_issue(issue: IssueCreate):
    issue_id = str(uuid.uuid4())
    now = datetime.utcnow()
    
    db_issue = Issue(
        id=issue_id,
        **issue.dict(),
        created_at=now,
        updated_at=now
    )
    
    issues_db[issue_id] = db_issue
    return db_issue

@app.get("/issues/{issue_id}", response_model=Issue)
async def get_issue(issue_id: str):
    if issue_id not in issues_db:
        raise HTTPException(status_code=404, detail="Issue not found")
    return issues_db[issue_id]

@app.put("/issues/{issue_id}", response_model=Issue)
async def update_issue(issue_id: str, issue_update: IssueUpdate):
    if issue_id not in issues_db:
        raise HTTPException(status_code=404, detail="Issue not found")
    
    db_issue = issues_db[issue_id]
    update_data = issue_update.dict(exclude_unset=True)
    
    for field, value in update_data.items():
        setattr(db_issue, field, value)
    
    db_issue.updated_at = datetime.utcnow()
    
    issues_db[issue_id] = db_issue
    return db_issue

# Add some sample data
if __name__ == "__main__":
    import uvicorn
    
    # Add sample data
    sample_issues = [
        {
            "id": str(uuid.uuid4()),
            "title": "Fix login page styling",
            "description": "The login button is not aligned properly on mobile devices.",
            "status": IssueStatus.OPEN,
            "priority": IssuePriority.MEDIUM,
            "assignee": "alice@example.com",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "API rate limiting",
            "description": "Implement rate limiting for the public API endpoints.",
            "status": IssueStatus.IN_PROGRESS,
            "priority": IssuePriority.HIGH,
            "assignee": "bob@example.com",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Update documentation",
            "description": "Update API documentation with new endpoints.",
            "status": IssueStatus.OPEN,
            "priority": IssuePriority.LOW,
            "assignee": None,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
    ]
    
    for issue in sample_issues:
        issues_db[issue["id"]] = Issue(**issue)
    
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
