# Module 9: Web Development with FastAPI

## Introduction

FastAPI is a modern, high-performance web framework similar to Express.js but with automatic API documentation, type validation, and async support built-in.

## Table of Contents
1. [FastAPI Basics](#fastapi-basics)
2. [Path Operations & Routing](#path-operations--routing)
3. [Request Handling](#request-handling)
4. [Response Models](#response-models)
5. [Dependency Injection](#dependency-injection)
6. [Middleware & CORS](#middleware--cors)
7. [Authentication](#authentication)
8. [Database Integration](#database-integration)

---

## FastAPI Basics

### Installation

```bash
poetry add fastapi uvicorn[standard]
```

### Hello World

```javascript
// Express.js
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.json({ message: 'Hello World' });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

```python
# FastAPI
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
async def root():
    return {"message": "Hello World"}

# Run with: uvicorn main:app --reload
```

```bash
# Run development server
uvicorn main:app --reload --port 8000

# Production
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

### Automatic API Documentation

FastAPI automatically generates:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`
- **OpenAPI Schema**: `http://localhost:8000/openapi.json`

---

## Path Operations & Routing

### Basic Routes

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
async def root():
    return {"message": "GET request"}

@app.post("/items")
async def create_item():
    return {"message": "POST request"}

@app.put("/items/{item_id}")
async def update_item(item_id: int):
    return {"message": f"PUT request for item {item_id}"}

@app.delete("/items/{item_id}")
async def delete_item(item_id: int):
    return {"message": f"DELETE request for item {item_id}"}

@app.patch("/items/{item_id}")
async def patch_item(item_id: int):
    return {"message": f"PATCH request for item {item_id}"}
```

### Path Parameters

```javascript
// Express.js
app.get('/users/:userId/posts/:postId', (req, res) => {
    const { userId, postId } = req.params;
    res.json({ userId, postId });
});
```

```python
# FastAPI - with type validation!
@app.get("/users/{user_id}/posts/{post_id}")
async def get_post(user_id: int, post_id: int):
    return {"user_id": user_id, "post_id": post_id}

# Automatic validation:
# /users/123/posts/456 ✅ Works
# /users/abc/posts/456 ❌ Returns 422 validation error
```

### Path Parameter Validation

```python
from fastapi import Path

@app.get("/items/{item_id}")
async def read_item(
    item_id: int = Path(..., gt=0, le=1000, description="Item ID")
):
    """
    item_id must be > 0 and <= 1000
    """
    return {"item_id": item_id}
```

### Query Parameters

```javascript
// Express.js
app.get('/items', (req, res) => {
    const { skip = 0, limit = 10 } = req.query;
    res.json({ skip, limit });
});
```

```python
# FastAPI
@app.get("/items")
async def read_items(skip: int = 0, limit: int = 10):
    return {"skip": skip, "limit": limit}

# /items?skip=20&limit=50
```

### Query Parameter Validation

```python
from fastapi import Query

@app.get("/items")
async def read_items(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    q: str | None = Query(None, min_length=3, max_length=50)
):
    return {"skip": skip, "limit": limit, "q": q}
```

---

## Request Handling

### Request Body (Pydantic Models)

```javascript
// Express.js
app.use(express.json());

app.post('/users', (req, res) => {
    const { name, email, age } = req.body;
    // Manual validation needed
    res.json({ name, email, age });
});
```

```python
# FastAPI - automatic validation with Pydantic!
from pydantic import BaseModel, EmailStr, Field

class User(BaseModel):
    name: str = Field(..., min_length=2, max_length=50)
    email: EmailStr
    age: int = Field(..., ge=0, le=150)

@app.post("/users")
async def create_user(user: User):
    # user is validated automatically!
    return user

# Invalid data returns 422 with detailed error message
```

### Nested Models

```python
from pydantic import BaseModel

class Address(BaseModel):
    street: str
    city: str
    country: str

class UserWithAddress(BaseModel):
    name: str
    email: EmailStr
    address: Address

@app.post("/users")
async def create_user(user: UserWithAddress):
    return user

# Request:
# {
#   "name": "Vasu",
#   "email": "vasu@example.com",
#   "address": {
#     "street": "123 Main St",
#     "city": "NYC",
#     "country": "USA"
#   }
# }
```

### Optional Fields

```python
from pydantic import BaseModel

class UserUpdate(BaseModel):
    name: str | None = None
    email: EmailStr | None = None
    age: int | None = None

@app.patch("/users/{user_id}")
async def update_user(user_id: int, user: UserUpdate):
    # Only update provided fields
    return {"user_id": user_id, "updated": user.dict(exclude_unset=True)}
```

### File Uploads

```python
from fastapi import File, UploadFile

@app.post("/upload")
async def upload_file(file: UploadFile):
    contents = await file.read()
    return {
        "filename": file.filename,
        "content_type": file.content_type,
        "size": len(contents)
    }

# Multiple files
@app.post("/upload-multiple")
async def upload_files(files: list[UploadFile]):
    return [
        {"filename": file.filename, "size": len(await file.read())}
        for file in files
    ]
```

### Headers

```python
from fastapi import Header

@app.get("/items")
async def read_items(
    user_agent: str | None = Header(None),
    x_token: str = Header(..., description="Auth token")
):
    return {"user_agent": user_agent, "x_token": x_token}
```

### Cookies

```python
from fastapi import Cookie

@app.get("/items")
async def read_items(session_id: str | None = Cookie(None)):
    return {"session_id": session_id}
```

---

## Response Models

### Response Model Validation

```python
from pydantic import BaseModel

class UserIn(BaseModel):
    name: str
    email: str
    password: str

class UserOut(BaseModel):
    name: str
    email: str
    # No password in output!

@app.post("/users", response_model=UserOut)
async def create_user(user: UserIn):
    # Password is filtered out automatically
    return user
```

### Status Codes

```python
from fastapi import status

@app.post("/users", status_code=status.HTTP_201_CREATED)
async def create_user(user: User):
    return user

@app.delete("/users/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user(user_id: int):
    return None
```

### Response Classes

```python
from fastapi.responses import JSONResponse, HTMLResponse, FileResponse

@app.get("/json")
async def get_json():
    return JSONResponse(
        content={"message": "Hello"},
        status_code=200,
        headers={"X-Custom": "header"}
    )

@app.get("/html", response_class=HTMLResponse)
async def get_html():
    return "<html><body><h1>Hello</h1></body></html>"

@app.get("/file")
async def get_file():
    return FileResponse("path/to/file.pdf")
```

### Error Handling

```javascript
// Express.js
app.get('/users/:id', (req, res) => {
    const user = findUser(req.params.id);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
});
```

```python
# FastAPI
from fastapi import HTTPException

@app.get("/users/{user_id}")
async def get_user(user_id: int):
    user = find_user(user_id)
    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    return user

# Custom exception handler
from fastapi.responses import JSONResponse

class UserNotFoundException(Exception):
    def __init__(self, user_id: int):
        self.user_id = user_id

@app.exception_handler(UserNotFoundException)
async def user_not_found_handler(request, exc: UserNotFoundException):
    return JSONResponse(
        status_code=404,
        content={"message": f"User {exc.user_id} not found"}
    )

@app.get("/users/{user_id}")
async def get_user(user_id: int):
    user = find_user(user_id)
    if not user:
        raise UserNotFoundException(user_id)
    return user
```

---

## Dependency Injection

### Basic Dependencies

```python
from fastapi import Depends

def get_current_user(token: str = Header(...)):
    """Dependency that extracts user from token."""
    if token != "valid-token":
        raise HTTPException(status_code=401, detail="Invalid token")
    return {"username": "vasu", "role": "admin"}

@app.get("/users/me")
async def read_current_user(current_user: dict = Depends(get_current_user)):
    return current_user

# Token is automatically extracted from headers
```

### Class-Based Dependencies

```python
class Pagination:
    def __init__(
        self,
        skip: int = Query(0, ge=0),
        limit: int = Query(10, ge=1, le=100)
    ):
        self.skip = skip
        self.limit = limit

@app.get("/items")
async def read_items(pagination: Pagination = Depends()):
    return {"skip": pagination.skip, "limit": pagination.limit}
```

### Nested Dependencies

```python
from fastapi import Depends

def get_db():
    db = Database()
    try:
        yield db
    finally:
        db.close()

def get_current_user(db: Database = Depends(get_db), token: str = Header(...)):
    user = db.get_user_by_token(token)
    if not user:
        raise HTTPException(status_code=401)
    return user

def require_admin(current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Admin required")
    return current_user

@app.get("/admin/users")
async def admin_users(admin: dict = Depends(require_admin)):
    return {"admin": admin, "users": [...]}
```

### Global Dependencies

```python
# Apply to all routes
app = FastAPI(dependencies=[Depends(verify_api_key)])

# Apply to router
from fastapi import APIRouter

admin_router = APIRouter(
    prefix="/admin",
    dependencies=[Depends(require_admin)]
)
```

---

## Middleware & CORS

### CORS

```python
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React app
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Custom Middleware

```python
from fastapi import Request
import time

@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    response.headers["X-Process-Time"] = str(process_time)
    return response
```

### Request ID Middleware

```python
import uuid
from fastapi import Request

@app.middleware("http")
async def add_request_id(request: Request, call_next):
    request_id = str(uuid.uuid4())
    request.state.request_id = request_id
    response = await call_next(request)
    response.headers["X-Request-ID"] = request_id
    return response
```

---

## Authentication

### JWT Authentication

```bash
poetry add python-jose[cryptography] passlib[bcrypt] python-multipart
```

```python
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import JWTError, jwt
from passlib.context import CryptContext
from datetime import datetime, timedelta

# Configuration
SECRET_KEY = "your-secret-key"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

# Password hashing
def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

# JWT token creation
def create_access_token(data: dict, expires_delta: timedelta | None = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=15))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

# Get current user from token
async def get_current_user(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

    user = get_user(username)  # Your user lookup function
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return user

# Login endpoint
@app.post("/token")
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    user = authenticate_user(form_data.username, form_data.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    access_token = create_access_token(
        data={"sub": user.username},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    return {"access_token": access_token, "token_type": "bearer"}

# Protected endpoint
@app.get("/users/me")
async def read_users_me(current_user: User = Depends(get_current_user)):
    return current_user
```

---

## Database Integration

### SQLAlchemy (Async)

```bash
poetry add sqlalchemy asyncpg databases
```

```python
from sqlalchemy import Column, Integer, String, create_engine
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Database URL
DATABASE_URL = "postgresql+asyncpg://user:pass@localhost/dbname"

# Create async engine
engine = create_async_engine(DATABASE_URL, echo=True)
async_session = sessionmaker(
    engine, class_=AsyncSession, expire_on_commit=False
)

Base = declarative_base()

# Model
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    name = Column(String)

# Dependency
async def get_db():
    async with async_session() as session:
        yield session

# Endpoints
@app.post("/users")
async def create_user(user: UserCreate, db: AsyncSession = Depends(get_db)):
    db_user = User(email=user.email, name=user.name)
    db.add(db_user)
    await db.commit()
    await db.refresh(db_user)
    return db_user

@app.get("/users/{user_id}")
async def get_user(user_id: int, db: AsyncSession = Depends(get_db)):
    from sqlalchemy import select

    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user
```

---

## Summary

### FastAPI vs Express.js

| Feature | Express.js | FastAPI |
|---------|-----------|---------|
| Type Validation | Manual | Automatic (Pydantic) |
| API Docs | Manual (Swagger) | Auto-generated |
| Async Support | Yes | Yes (built-in) |
| Dependency Injection | No | Yes (built-in) |
| Performance | Fast | Faster (Starlette + Pydantic) |

### Key Features

1. **Automatic validation** - Pydantic models
2. **Auto-generated docs** - Swagger UI + ReDoc
3. **Dependency injection** - Clean, reusable code
4. **Async by default** - High performance
5. **Type hints everywhere** - Better IDE support
6. **Modern Python** - Uses latest features

### Quick Reference

```python
from fastapi import FastAPI, Depends, HTTPException, status
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float

@app.get("/")
async def root():
    return {"message": "Hello"}

@app.post("/items", status_code=status.HTTP_201_CREATED)
async def create_item(item: Item):
    return item

@app.get("/items/{item_id}")
async def get_item(item_id: int, q: str | None = None):
    if item_id not in items:
        raise HTTPException(status_code=404, detail="Item not found")
    return items[item_id]

# Run: uvicorn main:app --reload
```

---

**Next Module:** [Working with APIs & HTTP](./10-apis-http.md)
