# Module 13: Best Practices & Code Quality

## Introduction

Writing clean, maintainable Python code requires following established conventions and using the right tools. This module covers PEP 8, type hints, code organization, and production-ready patterns.

## Table of Contents
1. [PEP 8 Style Guide](#pep-8-style-guide)
2. [Type Hints & Static Analysis](#type-hints--static-analysis)
3. [Code Organization](#code-organization)
4. [Documentation](#documentation)
5. [Error Handling Best Practices](#error-handling-best-practices)
6. [Performance Optimization](#performance-optimization)
7. [Security Best Practices](#security-best-practices)

---

## PEP 8 Style Guide

### Naming Conventions

```python
# ✅ Good
class UserAccount:  # PascalCase for classes
    pass

def get_user_data():  # snake_case for functions
    pass

user_name = "vasu"  # snake_case for variables
MAX_RETRIES = 3  # UPPER_SNAKE_CASE for constants
_internal_var = "private"  # Leading underscore for internal use

# ❌ Bad
class userAccount:  # Wrong case
    pass

def GetUserData():  # Wrong case
    pass

userName = "vasu"  # camelCase (use in JavaScript, not Python)
```

### Imports

```python
# ✅ Good: Order matters
# 1. Standard library
import os
import sys
from pathlib import Path

# 2. Third-party
import pandas as pd
import numpy as np
from fastapi import FastAPI

# 3. Local application
from myapp.models import User
from myapp.utils import helper

# ❌ Bad: Mixed order, wildcard imports
from myapp import *  # Never use *
import numpy as np
import os
```

### Line Length & Formatting

```python
# Maximum line length: 79 characters (PEP 8) or 100 (modern)

# ✅ Good: Break long lines
result = some_function(
    argument1,
    argument2,
    argument3,
    keyword_arg1="value1",
    keyword_arg2="value2"
)

# ✅ Good: Long strings
message = (
    "This is a very long message that would exceed "
    "the maximum line length, so we break it up."
)

# ❌ Bad: Too long
result = some_function(argument1, argument2, argument3, keyword_arg1="value1", keyword_arg2="value2", another_very_long_keyword="value")
```

### Whitespace

```python
# ✅ Good
def func(a, b, c):
    return a + b * c

x = 5
y = 10
result = x + y

# ❌ Bad
def func( a,b,c ):  # Extra spaces
    return a+b*c  # Missing spaces

x=5  # Missing spaces around =
y =10
result=x+y
```

### Blank Lines

```python
# ✅ Good: 2 blank lines around top-level classes and functions
class UserAccount:
    pass


class ProductCatalog:
    pass


def process_data():
    pass


# Within class: 1 blank line between methods
class MyClass:
    def method1(self):
        pass

    def method2(self):
        pass
```

---

## Type Hints & Static Analysis

### Basic Type Hints

```python
from typing import List, Dict, Optional, Union

def greet(name: str) -> str:
    return f"Hello, {name}"

def process_numbers(numbers: list[int]) -> int:
    return sum(numbers)

# Optional (can be None)
def find_user(user_id: int) -> User | None:
    pass

# Multiple types (Union)
def parse_input(data: str | int) -> float:
    return float(data)

# Complex types
def get_users() -> list[dict[str, any]]:
    return [{"name": "Alice", "age": 25}]
```

### Advanced Type Hints

```python
from typing import TypedDict, Literal, Protocol, TypeVar, Generic

# TypedDict (structured dict)
class UserDict(TypedDict):
    name: str
    age: int
    email: str

def create_user(data: UserDict) -> None:
    pass

# Literal (specific values)
def set_mode(mode: Literal["dev", "prod", "test"]) -> None:
    pass

# Protocol (structural typing)
class Drawable(Protocol):
    def draw(self) -> str:
        ...

def render(obj: Drawable) -> None:
    print(obj.draw())

# Generic types
T = TypeVar("T")

class Stack(Generic[T]):
    def __init__(self) -> None:
        self.items: list[T] = []

    def push(self, item: T) -> None:
        self.items.append(item)

    def pop(self) -> T:
        return self.items.pop()
```

### mypy Configuration

```toml
# pyproject.toml
[tool.mypy]
python_version = "3.10"
warn_return_any = true
warn_unused_configs = true
disallow_untyped_defs = true
disallow_any_generics = true
check_untyped_defs = true
no_implicit_optional = true
strict_equality = true
warn_redundant_casts = true
```

```bash
# Run type checking
mypy src/
```

---

## Code Organization

### Project Structure

```
my-project/
├── src/
│   └── myproject/
│       ├── __init__.py
│       ├── main.py
│       ├── config.py
│       ├── models/
│       │   ├── __init__.py
│       │   ├── user.py
│       │   └── product.py
│       ├── services/
│       │   ├── __init__.py
│       │   ├── user_service.py
│       │   └── api_client.py
│       ├── utils/
│       │   ├── __init__.py
│       │   └── helpers.py
│       └── api/
│           ├── __init__.py
│           ├── routes.py
│           └── dependencies.py
├── tests/
│   ├── __init__.py
│   ├── test_models.py
│   ├── test_services.py
│   └── conftest.py
├── .env.example
├── .gitignore
├── pyproject.toml
├── README.md
└── requirements.txt  # Or use poetry
```

### Separation of Concerns

```python
# ❌ Bad: Everything in one file
def main():
    # Database logic
    conn = psycopg2.connect(...)
    cursor = conn.cursor()

    # Business logic
    user = process_user_data(...)

    # API logic
    response = requests.post(...)

# ✅ Good: Separated by concern

# database.py
class Database:
    def get_connection(self):
        return psycopg2.connect(...)

# models.py
from dataclasses import dataclass

@dataclass
class User:
    name: str
    email: str

# services/user_service.py
class UserService:
    def __init__(self, db: Database):
        self.db = db

    def create_user(self, user: User) -> User:
        # Business logic here
        pass

# api/routes.py
from fastapi import FastAPI, Depends

app = FastAPI()

@app.post("/users")
async def create_user(
    user: User,
    service: UserService = Depends(get_user_service)
):
    return service.create_user(user)
```

### Configuration Management

```python
# config.py
from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    app_name: str = "MyApp"
    database_url: str
    api_key: str
    debug: bool = False

    class Config:
        env_file = ".env"

@lru_cache
def get_settings() -> Settings:
    return Settings()

# Usage in other files
from config import get_settings

settings = get_settings()
print(settings.database_url)
```

---

## Documentation

### Docstrings (Google Style)

```python
def complex_function(param1: str, param2: int, param3: bool = False) -> dict:
    """
    Process data based on parameters.

    This function demonstrates Google-style docstrings which are
    readable and work well with documentation generators.

    Args:
        param1: Description of param1
        param2: Description of param2
        param3: Optional boolean flag. Defaults to False.

    Returns:
        A dictionary containing processed results with keys:
            - "status": Success/failure status
            - "data": Processed data
            - "count": Number of items processed

    Raises:
        ValueError: If param1 is empty
        TypeError: If param2 is negative

    Examples:
        >>> result = complex_function("test", 5)
        >>> result["status"]
        "success"
    """
    if not param1:
        raise ValueError("param1 cannot be empty")

    if param2 < 0:
        raise TypeError("param2 must be non-negative")

    return {
        "status": "success",
        "data": param1 * param2,
        "count": param2
    }
```

### Class Documentation

```python
class UserService:
    """
    Service for managing user operations.

    This class handles all user-related business logic including
    creation, retrieval, and updates.

    Attributes:
        db: Database connection instance
        cache: Optional cache for user data

    Examples:
        >>> service = UserService(db)
        >>> user = service.get_user(123)
    """

    def __init__(self, db: Database):
        """
        Initialize UserService.

        Args:
            db: Database connection instance
        """
        self.db = db
        self.cache = {}

    def get_user(self, user_id: int) -> User | None:
        """
        Retrieve user by ID.

        Args:
            user_id: Unique identifier for the user

        Returns:
            User object if found, None otherwise

        Raises:
            DatabaseError: If database connection fails
        """
        pass
```

### Module Documentation

```python
"""
User service module.

This module provides functionality for managing users including
creation, retrieval, updates, and deletion.

Classes:
    UserService: Main service class for user operations
    UserRepository: Data access layer for users

Functions:
    validate_email: Email validation utility
    hash_password: Password hashing utility

Typical usage example:
    >>> from services.user import UserService
    >>> service = UserService(db)
    >>> user = service.create_user(name="Alice", email="alice@example.com")
"""
```

---

## Error Handling Best Practices

### Use Specific Exceptions

```python
# ❌ Bad: Too broad
try:
    risky_operation()
except Exception:
    pass  # Catches everything!

# ✅ Good: Specific exceptions
try:
    user = get_user(user_id)
except UserNotFoundError:
    return None
except DatabaseError as e:
    logger.error(f"Database error: {e}")
    raise
```

### Custom Exceptions

```python
# ✅ Good: Exception hierarchy
class AppError(Exception):
    """Base exception for application."""
    pass

class ValidationError(AppError):
    """Raised when validation fails."""
    pass

class UserNotFoundError(AppError):
    """Raised when user is not found."""
    def __init__(self, user_id: int):
        self.user_id = user_id
        super().__init__(f"User {user_id} not found")

# Usage
def get_user(user_id: int) -> User:
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise UserNotFoundError(user_id)
    return user
```

### Context Managers for Cleanup

```python
# ✅ Good: Always use context managers
with open("file.txt") as f:
    data = f.read()

async with httpx.AsyncClient() as client:
    response = await client.get(url)

with database.transaction():
    db.update(...)
```

---

## Performance Optimization

### Use List Comprehensions

```python
# ❌ Slow
result = []
for i in range(1000):
    result.append(i * 2)

# ✅ Fast: List comprehension
result = [i * 2 for i in range(1000)]
```

### Use Generators for Large Data

```python
# ❌ Bad: Loads all into memory
def get_all_users():
    return [user for user in database.query(User).all()]

# ✅ Good: Generator (lazy evaluation)
def get_all_users():
    for user in database.query(User).yield_per(1000):
        yield user

# Use with for loop
for user in get_all_users():
    process(user)  # Memory efficient
```

### Use Built-in Functions

```python
# ❌ Slow
numbers = [1, 2, 3, 4, 5]
total = 0
for n in numbers:
    total += n

# ✅ Fast: Built-in sum
total = sum(numbers)

# ✅ Use map, filter, any, all
even_nums = list(filter(lambda x: x % 2 == 0, numbers))
has_large = any(x > 100 for x in numbers)
all_positive = all(x > 0 for x in numbers)
```

### Cache Expensive Operations

```python
from functools import lru_cache

@lru_cache(maxsize=128)
def expensive_function(n: int) -> int:
    # Expensive calculation
    return n ** 2

# First call: computed
result = expensive_function(10)

# Second call: cached!
result = expensive_function(10)
```

---

## Security Best Practices

### Never Store Secrets in Code

```python
# ❌ Bad
API_KEY = "sk-1234567890abcdef"  # Never!

# ✅ Good: Use environment variables
import os

API_KEY = os.getenv("API_KEY")
if not API_KEY:
    raise ValueError("API_KEY environment variable not set")
```

### Validate Input

```python
from pydantic import BaseModel, EmailStr, Field

class UserInput(BaseModel):
    email: EmailStr  # Validates email format
    age: int = Field(..., ge=0, le=150)  # Validates range
    password: str = Field(..., min_length=8)  # Min length

# Automatic validation
user = UserInput(email="test@example.com", age=25, password="secure123")
```

### Use Parameterized Queries

```python
# ❌ Bad: SQL injection vulnerability!
user_id = request.get("user_id")
query = f"SELECT * FROM users WHERE id = {user_id}"

# ✅ Good: Parameterized query
query = "SELECT * FROM users WHERE id = :user_id"
result = db.execute(query, {"user_id": user_id})
```

### Hash Passwords

```python
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Hash password
hashed = pwd_context.hash("my_password")

# Verify password
is_valid = pwd_context.verify("my_password", hashed)
```

---

## Summary

### Code Quality Checklist

- [ ] Follow PEP 8 style guide
- [ ] Use type hints everywhere
- [ ] Write docstrings for public functions
- [ ] Organize code by concern (models, services, api)
- [ ] Use specific exception handling
- [ ] Never commit secrets
- [ ] Validate all input
- [ ] Use parameterized SQL queries
- [ ] Write tests
- [ ] Use linters (ruff) and type checkers (mypy)

### Essential Tools

```bash
# Install tools
poetry add --group dev ruff mypy

# Format code
ruff format .

# Lint code
ruff check .
ruff check --fix .

# Type check
mypy src/
```

### Quick Reference

```python
# Good Python code example
from typing import Protocol
from pydantic import BaseModel, Field
from functools import lru_cache

class UserService(Protocol):
    def get_user(self, user_id: int) -> User:
        ...

class User(BaseModel):
    """User model with validation."""
    name: str = Field(..., min_length=2)
    email: str
    age: int = Field(..., ge=0, le=150)

@lru_cache(maxsize=128)
def expensive_operation(n: int) -> int:
    """
    Perform expensive calculation.

    Args:
        n: Input number

    Returns:
        Calculated result
    """
    return n ** 2

# Type-safe, validated, documented, cached!
```

---

**Next Module:** [Final Projects](./14-final-projects.md)
