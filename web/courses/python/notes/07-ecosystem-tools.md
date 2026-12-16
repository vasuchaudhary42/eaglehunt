# Module 7: Python Ecosystem & Advanced Tools

## Introduction

Python has a rich ecosystem of tools for development, testing, debugging, and deployment. This module covers essential tools beyond basic package management.

## Table of Contents
1. [Virtual Environments Deep Dive](#virtual-environments-deep-dive)
2. [Logging](#logging)
3. [Debugging](#debugging)
4. [Testing](#testing)
5. [Environment Variables & Configuration](#environment-variables--configuration)
6. [Performance Profiling](#performance-profiling)

---

## Virtual Environments Deep Dive

### Why Virtual Environments Matter

```bash
# ❌ Without venv - Global chaos
pip install requests==2.28.0  # Project A
pip install requests==2.31.0  # Project B - CONFLICT!

# ✅ With venv - Isolated
cd project-a && source .venv/bin/activate
pip install requests==2.28.0  # Only in project A

cd ../project-b && source .venv/bin/activate
pip install requests==2.31.0  # Only in project B
```

### Poetry Workflow (Recommended)

```bash
# New project
poetry new my-project
cd my-project

# Existing project
poetry init

# Add dependencies
poetry add fastapi uvicorn[standard]
poetry add --group dev pytest ruff mypy

# Install all dependencies
poetry install

# Run commands in venv
poetry run python main.py
poetry run pytest

# Activate shell
poetry shell  # Now all commands use project venv

# Update dependencies
poetry update

# Show dependency tree
poetry show --tree

# Export requirements.txt (for legacy systems)
poetry export -f requirements.txt --output requirements.txt
```

### Managing Multiple Python Versions

```bash
# pyenv: Install multiple Python versions
pyenv install 3.10.0
pyenv install 3.11.0
pyenv install 3.12.0

# Set global version
pyenv global 3.12.0

# Set project-specific version
cd my-project
pyenv local 3.11.0  # Creates .python-version

# Poetry with specific Python version
poetry env use 3.11
poetry env use /full/path/to/python
```

---

## Logging

### Basic Logging

```python
import logging

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

# Log messages
logging.debug("Debug message")     # Not shown (below INFO level)
logging.info("Info message")        # Shown
logging.warning("Warning message")  # Shown
logging.error("Error message")      # Shown
logging.critical("Critical!")       # Shown
```

### Log Levels

```python
DEBUG     # 10 - Detailed info for debugging
INFO      # 20 - General info
WARNING   # 30 - Warning messages
ERROR     # 40 - Error messages
CRITICAL  # 50 - Critical errors
```

### Advanced Logging Configuration

```python
import logging
from logging.handlers import RotatingFileHandler
from pathlib import Path

# Create logger
logger = logging.getLogger(__name__)
logger.setLevel(logging.DEBUG)

# Console handler (INFO and above)
console_handler = logging.StreamHandler()
console_handler.setLevel(logging.INFO)
console_formatter = logging.Formatter(
    '%(levelname)s - %(message)s'
)
console_handler.setFormatter(console_formatter)

# File handler (DEBUG and above, with rotation)
log_dir = Path("logs")
log_dir.mkdir(exist_ok=True)

file_handler = RotatingFileHandler(
    log_dir / "app.log",
    maxBytes=10_000_000,  # 10MB
    backupCount=5
)
file_handler.setLevel(logging.DEBUG)
file_formatter = logging.Formatter(
    '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
file_handler.setFormatter(file_formatter)

# Add handlers
logger.addHandler(console_handler)
logger.addHandler(file_handler)

# Usage
logger.info("Application started")
logger.error("Something went wrong", exc_info=True)  # Include traceback
```

### Structured Logging (JSON)

```python
import logging
import json
from datetime import datetime

class JSONFormatter(logging.Formatter):
    def format(self, record):
        log_data = {
            "timestamp": datetime.utcnow().isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
        }

        if record.exc_info:
            log_data["exception"] = self.formatException(record.exc_info)

        return json.dumps(log_data)

logger = logging.getLogger(__name__)
handler = logging.StreamHandler()
handler.setFormatter(JSONFormatter())
logger.addHandler(handler)

logger.info("User logged in", extra={"user_id": 123})
# {"timestamp": "2024-...", "level": "INFO", "logger": "__main__", "message": "User logged in"}
```

### Logging Best Practices

```python
import logging

logger = logging.getLogger(__name__)  # ✅ Use __name__

# ✅ Good: Log with context
logger.info("User logged in", extra={"user_id": user.id})

# ✅ Good: Log exceptions
try:
    risky_operation()
except Exception:
    logger.exception("Operation failed")  # Auto-includes traceback

# ❌ Bad: String formatting in log call
logger.info(f"Processing {len(items)} items")  # Computed even if not logged!

# ✅ Good: Lazy formatting
logger.info("Processing %d items", len(items))  # Only computed if logged

# ✅ Good: Use appropriate levels
logger.debug("Detailed debug info")  # For development
logger.info("Business event occurred")  # For tracking
logger.warning("Deprecated API used")  # For warnings
logger.error("Failed to process", exc_info=True)  # For errors
```

---

## Debugging

### Built-in Debugger (pdb)

```python
import pdb

def buggy_function(x, y):
    result = x + y
    pdb.set_trace()  # Breakpoint
    return result * 2

# Or use breakpoint() (Python 3.7+)
def buggy_function(x, y):
    result = x + y
    breakpoint()  # Same as pdb.set_trace()
    return result * 2
```

**pdb Commands:**
```
h        # Help
l        # List source code
n        # Next line
s        # Step into function
c        # Continue execution
p var    # Print variable
pp var   # Pretty print
w        # Where am I (stack trace)
q        # Quit
```

### IPython Debugger (ipdb)

```bash
# Install
poetry add --group dev ipdb

# Set PYTHONBREAKPOINT
export PYTHONBREAKPOINT=ipdb.set_trace
```

```python
# Now breakpoint() uses ipdb (better UI)
breakpoint()
```

### Post-Mortem Debugging

```python
import pdb

def buggy_code():
    x = 10
    y = 0
    return x / y  # Will raise ZeroDivisionError

try:
    buggy_code()
except:
    pdb.post_mortem()  # Enter debugger at exception point
```

### Print Debugging (Rich)

```bash
poetry add rich
```

```python
from rich import print
from rich.console import Console
from rich.table import Table

# Beautiful print
print("[bold red]Error:[/bold red] Something went wrong")

# Pretty print data structures
data = {"name": "Vasu", "age": 25, "skills": ["Python", "JS"]}
print(data)  # Colored, formatted output

# Console for advanced features
console = Console()
console.log("This is a log message with timestamp")

# Progress bars
from rich.progress import track
for item in track(range(100), description="Processing"):
    process(item)

# Tables
table = Table(title="Users")
table.add_column("Name", style="cyan")
table.add_column("Age", style="magenta")
table.add_row("Alice", "25")
table.add_row("Bob", "30")
console.print(table)
```

---

## Testing

### pytest Basics

```bash
poetry add --group dev pytest pytest-cov pytest-asyncio
```

```python
# test_calculator.py
def add(a: int, b: int) -> int:
    return a + b

def test_add():
    assert add(2, 3) == 5
    assert add(-1, 1) == 0

def test_add_strings():
    # This will fail
    assert add("2", "3") == "23"  # Type error
```

```bash
# Run tests
pytest

# Run with coverage
pytest --cov=src --cov-report=html

# Run specific test
pytest test_calculator.py::test_add

# Run with verbose output
pytest -v

# Run with print statements
pytest -s

# Run last failed tests
pytest --lf
```

### Test Organization

```
my-project/
├── src/
│   └── my_app/
│       ├── __init__.py
│       ├── calculator.py
│       └── user.py
└── tests/
    ├── __init__.py
    ├── test_calculator.py
    └── test_user.py
```

### Fixtures

```python
import pytest

@pytest.fixture
def sample_user():
    """Fixture providing a user object."""
    return {"name": "Vasu", "age": 25}

def test_user_name(sample_user):
    assert sample_user["name"] == "Vasu"

def test_user_age(sample_user):
    assert sample_user["age"] == 25

# Fixture with setup/teardown
@pytest.fixture
def database():
    # Setup
    db = connect_to_database()
    yield db  # Provide to test
    # Teardown
    db.close()

def test_query(database):
    result = database.query("SELECT * FROM users")
    assert len(result) > 0
```

### Parametrized Tests

```python
import pytest

@pytest.mark.parametrize("a,b,expected", [
    (2, 3, 5),
    (0, 0, 0),
    (-1, 1, 0),
    (100, 200, 300),
])
def test_add(a, b, expected):
    assert add(a, b) == expected
```

### Mocking

```python
from unittest.mock import Mock, patch, MagicMock

# Mock function
def test_api_call():
    mock_response = Mock()
    mock_response.status_code = 200
    mock_response.json.return_value = {"data": "test"}

    with patch('requests.get', return_value=mock_response):
        response = make_api_call()
        assert response["data"] == "test"

# Mock class
def test_database():
    mock_db = Mock()
    mock_db.query.return_value = [{"id": 1, "name": "Alice"}]

    service = UserService(mock_db)
    users = service.get_all_users()
    assert len(users) == 1
    mock_db.query.assert_called_once()
```

### Async Tests

```python
import pytest

@pytest.mark.asyncio
async def test_async_function():
    result = await async_operation()
    assert result == "success"
```

---

## Environment Variables & Configuration

### python-dotenv

```bash
poetry add python-dotenv
```

```bash
# .env file
DATABASE_URL=postgresql://localhost/mydb
API_KEY=secret-key-123
DEBUG=True
```

```python
from dotenv import load_dotenv
import os

load_dotenv()  # Load .env file

database_url = os.getenv("DATABASE_URL")
api_key = os.getenv("API_KEY")
debug = os.getenv("DEBUG", "False") == "True"
```

### Pydantic Settings

```bash
poetry add pydantic-settings
```

```python
from pydantic_settings import BaseSettings
from pydantic import Field

class Settings(BaseSettings):
    database_url: str
    api_key: str = Field(..., min_length=10)
    debug: bool = False
    max_connections: int = 10

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

# Usage
settings = Settings()
print(settings.database_url)  # Type-safe, validated!
```

### Multiple Environments

```python
from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    environment: str = "development"
    database_url: str
    api_key: str

    class Config:
        env_file = ".env"

class DevelopmentSettings(Settings):
    debug: bool = True

class ProductionSettings(Settings):
    debug: bool = False

@lru_cache
def get_settings() -> Settings:
    env = os.getenv("ENVIRONMENT", "development")
    if env == "production":
        return ProductionSettings()
    return DevelopmentSettings()

# Usage
settings = get_settings()
```

---

## Performance Profiling

### Timing Code

```python
import time

# Basic timing
start = time.time()
expensive_operation()
end = time.time()
print(f"Took {end - start:.4f}s")

# timeit for small code snippets
import timeit

# Time a function
time_taken = timeit.timeit(
    'my_function()',
    setup='from __main__ import my_function',
    number=1000
)
print(f"Average: {time_taken/1000:.6f}s")

# IPython magic
# %timeit my_function()  # In IPython/Jupyter
```

### cProfile

```python
import cProfile
import pstats

# Profile code
profiler = cProfile.Profile()
profiler.enable()

expensive_operation()

profiler.disable()
stats = pstats.Stats(profiler)
stats.sort_stats('cumulative')
stats.print_stats(10)  # Top 10 functions

# Or use as decorator
def profile(func):
    def wrapper(*args, **kwargs):
        profiler = cProfile.Profile()
        result = profiler.runcall(func, *args, **kwargs)
        stats = pstats.Stats(profiler)
        stats.sort_stats('cumulative')
        stats.print_stats()
        return result
    return wrapper

@profile
def my_function():
    # Code to profile
    pass
```

### Memory Profiling

```bash
poetry add memory-profiler
```

```python
from memory_profiler import profile

@profile
def my_function():
    large_list = [i for i in range(1000000)]
    return sum(large_list)

# Run with: python -m memory_profiler script.py
```

### Line Profiler

```bash
poetry add line-profiler
```

```python
@profile  # Will be available when running with kernprof
def expensive_function():
    total = 0
    for i in range(1000):
        total += i
    return total

# Run with: kernprof -l -v script.py
```

---

## Summary

### Essential Tools

| Purpose | Tool | Install |
|---------|------|---------|
| Package Manager | poetry | `curl -sSL install.python-poetry.org \| python3` |
| Linter/Formatter | ruff | `poetry add --group dev ruff` |
| Type Checker | mypy | `poetry add --group dev mypy` |
| Testing | pytest | `poetry add --group dev pytest` |
| Debugger | ipdb | `poetry add --group dev ipdb` |
| Logging | stdlib | Built-in |
| Config | pydantic-settings | `poetry add pydantic-settings` |
| Pretty Print | rich | `poetry add rich` |

### Development Workflow

```bash
# 1. Create project
poetry new my-project
cd my-project

# 2. Add dependencies
poetry add fastapi uvicorn[standard]
poetry add --group dev pytest ruff mypy ipdb

# 3. Configure tools (pyproject.toml)
# [tool.ruff]
# [tool.mypy]
# [tool.pytest]

# 4. Write code with type hints
# src/my_project/main.py

# 5. Format & lint
poetry run ruff format .
poetry run ruff check .

# 6. Type check
poetry run mypy src/

# 7. Test
poetry run pytest

# 8. Run
poetry run python src/my_project/main.py
```

---

**Next Module:** [Async Programming](./08-async-programming.md)
