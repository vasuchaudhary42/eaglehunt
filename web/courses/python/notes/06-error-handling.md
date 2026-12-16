# Module 6: Error Handling & File I/O

## Introduction

Python's exception handling is similar to JavaScript but with key differences. This module covers try/except blocks, custom exceptions, context managers, and file operations.

## Table of Contents
1. [Exception Handling](#exception-handling)
2. [Common Exceptions](#common-exceptions)
3. [Custom Exceptions](#custom-exceptions)
4. [Context Managers](#context-managers)
5. [File I/O](#file-io)
6. [Working with Paths](#working-with-paths)
7. [JSON & CSV Operations](#json--csv-operations)

---

## Exception Handling

### Basic Try/Except

```javascript
// JavaScript
try {
    const result = riskyOperation();
} catch (error) {
    console.error(error.message);
} finally {
    cleanup();
}
```

```python
# Python
try:
    result = risky_operation()
except Exception as e:
    print(f"Error: {e}")
finally:
    cleanup()
```

### Multiple Exception Types

```python
try:
    value = int(input("Enter number: "))
    result = 100 / value
except ValueError:
    print("Invalid number format")
except ZeroDivisionError:
    print("Cannot divide by zero")
except Exception as e:
    print(f"Unexpected error: {e}")
finally:
    print("Cleanup")
```

### Catching Multiple Exceptions

```python
# Catch multiple exception types together
try:
    risky_operation()
except (ValueError, TypeError, KeyError) as e:
    print(f"Got expected error: {e}")
```

### Else Clause

**Python-specific: runs only if no exception occurred:**

```python
try:
    result = safe_operation()
except Exception as e:
    print(f"Error: {e}")
else:
    print("Success! No exception")
    process(result)  # Only runs if try succeeded
finally:
    cleanup()  # Always runs
```

### Exception Chaining

```python
try:
    data = fetch_data()
except ConnectionError as e:
    # Re-raise with context
    raise ValueError("Failed to fetch data") from e

# Output shows both exceptions:
# ValueError: Failed to fetch data
# The above exception was the direct cause of the following exception:
# ConnectionError: ...
```

### Suppressing Exceptions

```python
# ❌ Bad: Bare except
try:
    risky_operation()
except:
    pass  # Catches EVERYTHING including KeyboardInterrupt!

# ✅ Good: Specific exception
try:
    risky_operation()
except ValueError:
    pass  # Only catch what you expect

# ✅ Good: Suppress specific exception
from contextlib import suppress

with suppress(FileNotFoundError):
    os.remove("file.txt")  # No error if file doesn't exist
```

---

## Common Exceptions

### Built-in Exception Hierarchy

```text
BaseException
├── KeyboardInterrupt
├── SystemExit
└── Exception
    ├── ValueError      # Invalid value
    ├── TypeError       # Wrong type
    ├── KeyError        # Missing dict key
    ├── IndexError      # List index out of range
    ├── AttributeError  # Missing attribute
    ├── FileNotFoundError
    ├── ZeroDivisionError
    ├── ImportError
    ├── RuntimeError
    └── ...
```

### Common Exception Examples

```python
# ValueError
int("not a number")  # ValueError: invalid literal

# TypeError
"hello" + 42  # TypeError: can only concatenate str to str

# KeyError
user = {"name": "Vasu"}
user["email"]  # KeyError: 'email'

# IndexError
numbers = [1, 2, 3]
numbers[10]  # IndexError: list index out of range

# AttributeError
user.nonexistent  # AttributeError: 'dict' object has no attribute 'nonexistent'

# FileNotFoundError
open("nonexistent.txt")  # FileNotFoundError

# ZeroDivisionError
10 / 0  # ZeroDivisionError: division by zero
```

### Raising Exceptions

```python
def divide(a: int, b: int) -> float:
    if b == 0:
        raise ValueError("Divisor cannot be zero")
    return a / b

def validate_age(age: int) -> None:
    if age < 0:
        raise ValueError("Age cannot be negative")
    if age > 150:
        raise ValueError("Age too high")

# With custom message
raise Exception("Something went wrong")

# Re-raise current exception
try:
    risky_operation()
except Exception:
    logging.error("Operation failed")
    raise  # Re-raise same exception
```

---

## Custom Exceptions

### Creating Custom Exceptions

```python
class ValidationError(Exception):
    """Raised when validation fails."""
    pass

class APIError(Exception):
    """Base class for API errors."""
    pass

class APIConnectionError(APIError):
    """Raised when API connection fails."""
    pass

class APIAuthError(APIError):
    """Raised when API authentication fails."""
    pass

# Usage
def validate_email(email: str) -> None:
    if "@" not in email:
        raise ValidationError(f"Invalid email: {email}")

try:
    validate_email("invalid")
except ValidationError as e:
    print(f"Validation failed: {e}")
```

### Exception with Additional Data

```python
class ValidationError(Exception):
    def __init__(self, message: str, field: str, value: any):
        super().__init__(message)
        self.field = field
        self.value = value

    def __str__(self):
        return f"{self.args[0]} (field={self.field}, value={self.value})"

# Usage
raise ValidationError("Invalid age", field="age", value=-5)

try:
    validate_user(data)
except ValidationError as e:
    print(f"Field: {e.field}")
    print(f"Value: {e.value}")
```

### Best Practices

```python
# ✅ Good: Specific exception hierarchy
class AppError(Exception):
    """Base application error."""
    pass

class DatabaseError(AppError):
    pass

class UserNotFoundError(DatabaseError):
    pass

# ✅ Good: Catch specific exceptions
try:
    get_user(user_id)
except UserNotFoundError:
    return None
except DatabaseError as e:
    log_error(e)
    raise

# ❌ Bad: Too broad
try:
    everything()
except Exception:
    pass
```

---

## Context Managers

### The `with` Statement

**Automatic resource cleanup:**

```javascript
// JavaScript - Manual cleanup
const file = fs.openSync("data.txt");
try {
    const data = fs.readFileSync(file);
    process(data);
} finally {
    fs.closeSync(file);  // Must remember to close
}
```

```python
# Python - Automatic cleanup
with open("data.txt") as file:
    data = file.read()
    process(data)
# File automatically closed, even if exception occurs
```

### Multiple Context Managers

```python
# Stack multiple contexts
with open("input.txt") as infile, open("output.txt", "w") as outfile:
    content = infile.read()
    outfile.write(content.upper())

# Python 3.10+ - parenthesized form
with (
    open("input.txt") as infile,
    open("output.txt", "w") as outfile,
):
    content = infile.read()
    outfile.write(content.upper())
```

### Creating Custom Context Managers

**Method 1: Class-based**

```python
class DatabaseConnection:
    def __init__(self, connection_string: str):
        self.connection_string = connection_string
        self.conn = None

    def __enter__(self):
        """Called when entering 'with' block."""
        print("Connecting to database...")
        self.conn = create_connection(self.connection_string)
        return self.conn

    def __exit__(self, exc_type, exc_val, exc_tb):
        """Called when exiting 'with' block."""
        print("Closing database connection...")
        if self.conn:
            self.conn.close()
        # Return False to propagate exceptions
        return False

# Usage
with DatabaseConnection("postgres://...") as conn:
    conn.execute("SELECT * FROM users")
# Automatically disconnected
```

**Method 2: Function-based with @contextmanager**

```python
from contextlib import contextmanager

@contextmanager
def database_connection(connection_string: str):
    # Setup (before yield)
    print("Connecting...")
    conn = create_connection(connection_string)

    try:
        yield conn  # Return control to with block
    finally:
        # Cleanup (after yield, always runs)
        print("Closing connection...")
        conn.close()

# Usage
with database_connection("postgres://...") as conn:
    conn.execute("SELECT * FROM users")
```

### Practical Context Manager Examples

```python
# Timing context manager
import time
from contextlib import contextmanager

@contextmanager
def timer(name: str):
    start = time.time()
    yield
    end = time.time()
    print(f"{name} took {end - start:.4f}s")

with timer("Data processing"):
    process_large_dataset()

# Temporary directory
import tempfile
import shutil

@contextmanager
def temp_directory():
    temp_dir = tempfile.mkdtemp()
    try:
        yield temp_dir
    finally:
        shutil.rmtree(temp_dir)

with temp_directory() as tmpdir:
    # Work with temporary directory
    write_file(f"{tmpdir}/data.txt", "content")
# Directory automatically deleted

# Suppress stdout
import sys
from contextlib import contextmanager

@contextmanager
def suppress_stdout():
    original_stdout = sys.stdout
    sys.stdout = open(os.devnull, 'w')
    try:
        yield
    finally:
        sys.stdout.close()
        sys.stdout = original_stdout

with suppress_stdout():
    print("This won't be printed")
```

---

## File I/O

### Reading Files

```python
# Read entire file
with open("data.txt") as f:
    content = f.read()  # Returns string

# Read lines
with open("data.txt") as f:
    lines = f.readlines()  # Returns list of strings

# Read line by line (memory efficient)
with open("large_file.txt") as f:
    for line in f:
        process(line.strip())  # Remove newline

# Read specific number of bytes
with open("data.txt") as f:
    chunk = f.read(1024)  # Read first 1KB
```

### Writing Files

```python
# Write (overwrites existing file)
with open("output.txt", "w") as f:
    f.write("Hello, World!\n")
    f.write("Second line\n")

# Write lines
lines = ["Line 1\n", "Line 2\n", "Line 3\n"]
with open("output.txt", "w") as f:
    f.writelines(lines)

# Append
with open("log.txt", "a") as f:
    f.write("New log entry\n")
```

### File Modes

```python
# Text modes
"r"   # Read (default)
"w"   # Write (truncate)
"a"   # Append
"r+"  # Read and write
"w+"  # Write and read (truncate)

# Binary modes
"rb"  # Read binary
"wb"  # Write binary
"ab"  # Append binary

# Encoding
with open("data.txt", encoding="utf-8") as f:
    content = f.read()
```

### Binary Files

```python
# Read binary
with open("image.png", "rb") as f:
    bytes_data = f.read()

# Write binary
with open("output.bin", "wb") as f:
    f.write(b"\x00\x01\x02\x03")

# Copy binary file
with open("source.png", "rb") as src, open("dest.png", "wb") as dst:
    dst.write(src.read())

# Or chunk by chunk (memory efficient)
with open("large_file.bin", "rb") as src, open("copy.bin", "wb") as dst:
    while chunk := src.read(8192):  # 8KB chunks
        dst.write(chunk)
```

---

## Working with Paths

### pathlib (Modern Way)

```python
from pathlib import Path

# Create path
path = Path("data/users/user.json")
path = Path.home() / "documents" / "file.txt"  # /Users/vasu/documents/file.txt

# Path properties
path.name       # "file.txt"
path.stem       # "file"
path.suffix     # ".txt"
path.parent     # Path("/Users/vasu/documents")
path.exists()   # True/False
path.is_file()  # True/False
path.is_dir()   # True/False

# Read/write
content = path.read_text()  # Read file
path.write_text("content")  # Write file

binary = path.read_bytes()  # Read binary
path.write_bytes(b"data")   # Write binary

# Create directory
path.mkdir(parents=True, exist_ok=True)

# List directory
for item in Path(".").iterdir():
    print(item)

# Glob patterns
for py_file in Path(".").glob("**/*.py"):  # All .py files recursively
    print(py_file)

# Join paths
base = Path("/data")
file_path = base / "users" / "user.json"
```

### os.path (Old Way)

```python
import os

# Path operations
os.path.join("data", "users", "user.json")
os.path.exists("file.txt")
os.path.isfile("file.txt")
os.path.isdir("directory")
os.path.dirname("/path/to/file.txt")  # "/path/to"
os.path.basename("/path/to/file.txt")  # "file.txt"
os.path.splitext("file.txt")  # ("file", ".txt")

# Directory operations
os.listdir(".")  # List files
os.makedirs("path/to/dir", exist_ok=True)
os.remove("file.txt")  # Delete file
os.rmdir("empty_dir")  # Delete empty directory

# Working directory
os.getcwd()  # Get current directory
os.chdir("/new/path")  # Change directory
```

### File Operations

```python
import shutil
from pathlib import Path

# Copy file
shutil.copy("source.txt", "dest.txt")
shutil.copy2("source.txt", "dest.txt")  # Preserve metadata

# Copy directory tree
shutil.copytree("source_dir", "dest_dir")

# Move/rename
shutil.move("old.txt", "new.txt")

# Delete directory tree
shutil.rmtree("directory")

# Using pathlib
Path("file.txt").unlink()  # Delete file
Path("file.txt").unlink(missing_ok=True)  # No error if doesn't exist
Path("dir").rmdir()  # Delete empty directory
```

---

## JSON & CSV Operations

### JSON

```python
import json
from pathlib import Path

# Read JSON
with open("data.json") as f:
    data = json.load(f)

# Or using pathlib
data = json.loads(Path("data.json").read_text())

# Write JSON
data = {"name": "Vasu", "age": 25}
with open("output.json", "w") as f:
    json.dump(data, f, indent=2)

# Or using pathlib
Path("output.json").write_text(json.dumps(data, indent=2))

# JSON string to/from dict
json_string = '{"name": "Vasu"}'
data = json.loads(json_string)
json_string = json.dumps(data)

# Pretty print
print(json.dumps(data, indent=2))

# Custom serialization
from datetime import datetime

class DateTimeEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, datetime):
            return obj.isoformat()
        return super().default(obj)

data = {"timestamp": datetime.now()}
json.dumps(data, cls=DateTimeEncoder)
```

### CSV

```python
import csv

# Read CSV
with open("data.csv") as f:
    reader = csv.reader(f)
    headers = next(reader)  # First row
    for row in reader:
        print(row)  # List of strings

# Read CSV as dictionaries
with open("data.csv") as f:
    reader = csv.DictReader(f)
    for row in reader:
        print(row["name"], row["age"])  # Access by column name

# Write CSV
with open("output.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["name", "age"])  # Header
    writer.writerow(["Alice", 25])
    writer.writerow(["Bob", 30])

# Write CSV from dictionaries
with open("output.csv", "w", newline="") as f:
    fieldnames = ["name", "age"]
    writer = csv.DictWriter(f, fieldnames=fieldnames)
    writer.writeheader()
    writer.writerow({"name": "Alice", "age": 25})
    writer.writerow({"name": "Bob", "age": 30})

# Custom delimiter
with open("data.tsv") as f:
    reader = csv.reader(f, delimiter="\t")

# Quote handling
with open("data.csv", "w", newline="") as f:
    writer = csv.writer(f, quoting=csv.QUOTE_MINIMAL)
```

### YAML (Requires pyyaml)

```python
import yaml

# Read YAML
with open("config.yaml") as f:
    config = yaml.safe_load(f)

# Write YAML
data = {
    "database": {
        "host": "localhost",
        "port": 5432
    },
    "features": ["ai", "analytics"]
}

with open("config.yaml", "w") as f:
    yaml.dump(data, f, default_flow_style=False)
```

---

## Summary

### Exception Handling Best Practices

1. **Catch specific exceptions** - Not bare `except:`
2. **Use `else` clause** for code that runs on success
3. **Use `finally`** for cleanup (or better: context managers)
4. **Create custom exceptions** for domain errors
5. **Use exception chaining** (`raise ... from ...`)
6. **Don't silence exceptions** without good reason

### File I/O Best Practices

1. **Always use context managers** (`with` statement)
2. **Use pathlib** for path operations (modern)
3. **Specify encoding** when reading text files
4. **Use chunked reading** for large files
5. **Close files in `finally`** if not using `with`

### Quick Reference

```python
# Exception handling
try:
    risky_operation()
except ValueError as e:
    handle_error(e)
except (TypeError, KeyError):
    handle_multiple()
else:
    success_code()  # Only if no exception
finally:
    cleanup()  # Always runs

# Context manager
with open("file.txt") as f:
    content = f.read()

# Custom context manager
@contextmanager
def my_context():
    setup()
    try:
        yield resource
    finally:
        cleanup()

# File operations
Path("file.txt").read_text()
Path("file.txt").write_text("content")
json.loads(Path("data.json").read_text())
```

---

## Practice Exercises

### Exercise 1: Safe File Reader

```python
def safe_read_json(filepath: str) -> dict | None:
    """
    Read JSON file, return None if any error occurs.
    Log errors appropriately.
    """
    # Your code here
    pass
```

<details>
<summary>Solution</summary>

```python
import json
from pathlib import Path
import logging

def safe_read_json(filepath: str) -> dict | None:
    try:
        return json.loads(Path(filepath).read_text())
    except FileNotFoundError:
        logging.error(f"File not found: {filepath}")
        return None
    except json.JSONDecodeError as e:
        logging.error(f"Invalid JSON in {filepath}: {e}")
        return None
    except Exception as e:
        logging.error(f"Unexpected error reading {filepath}: {e}")
        return None
```
</details>

### Exercise 2: Retry Context Manager

```python
@contextmanager
def retry_on_error(max_retries: int = 3, delay: float = 1.0):
    """
    Context manager that retries the block on exception.
    """
    # Your code here
    pass

# Usage
with retry_on_error(max_retries=3):
    unstable_operation()
```

<details>
<summary>Solution</summary>

```python
import time
from contextlib import contextmanager

@contextmanager
def retry_on_error(max_retries: int = 3, delay: float = 1.0):
    attempts = 0
    last_exception = None

    while attempts < max_retries:
        try:
            yield
            return  # Success
        except Exception as e:
            attempts += 1
            last_exception = e
            if attempts >= max_retries:
                raise
            time.sleep(delay)

    if last_exception:
        raise last_exception
```
</details>

---

**Next Module:** [Python Ecosystem & Tools](./07-ecosystem-tools.md)
