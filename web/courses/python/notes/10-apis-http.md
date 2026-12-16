# Module 10: Working with APIs & HTTP

## Introduction

This module covers making HTTP requests in Python, similar to axios/fetch in JavaScript. We'll explore both sync and async HTTP clients, and best practices for API integration.

## Table of Contents
1. [HTTP Clients Comparison](#http-clients-comparison)
2. [HTTPX - Modern HTTP Client](#httpx---modern-http-client)
3. [Async HTTP Requests](#async-http-requests)
4. [Authentication Patterns](#authentication-patterns)
5. [Error Handling & Retries](#error-handling--retries)
6. [Best Practices](#best-practices)

---

## HTTP Clients Comparison

### Python HTTP Libraries

| Library | Sync | Async | Modern | Use Case |
|---------|------|-------|--------|----------|
| `requests` | ✅ | ❌ | ❌ | Legacy, simple scripts |
| `httpx` | ✅ | ✅ | ✅ | **Recommended** |
| `aiohttp` | ❌ | ✅ | ✅ | Async-only projects |
| `urllib` | ✅ | ❌ | ❌ | Stdlib, avoid |

**Recommendation:** Use `httpx` - modern, supports both sync and async.

---

## HTTPX - Modern HTTP Client

### Installation

```bash
poetry add httpx
```

### Basic GET Request

```javascript
// JavaScript (axios)
const axios = require('axios');

const response = await axios.get('https://api.example.com/users');
console.log(response.data);
```

```python
# Python (httpx)
import httpx

response = httpx.get("https://api.example.com/users")
print(response.json())

# Or using context manager (recommended)
with httpx.Client() as client:
    response = client.get("https://api.example.com/users")
    print(response.json())
```

### All HTTP Methods

```python
import httpx

# GET
response = httpx.get("https://api.example.com/users")

# POST
response = httpx.post(
    "https://api.example.com/users",
    json={"name": "Vasu", "email": "vasu@example.com"}
)

# PUT
response = httpx.put(
    "https://api.example.com/users/1",
    json={"name": "Updated Name"}
)

# PATCH
response = httpx.patch(
    "https://api.example.com/users/1",
    json={"email": "new@example.com"}
)

# DELETE
response = httpx.delete("https://api.example.com/users/1")
```

### Request Parameters

```python
import httpx

# Query parameters
response = httpx.get(
    "https://api.example.com/users",
    params={"page": 1, "limit": 10}
)
# URL: https://api.example.com/users?page=1&limit=10

# Headers
response = httpx.get(
    "https://api.example.com/users",
    headers={
        "Authorization": "Bearer token123",
        "User-Agent": "MyApp/1.0"
    }
)

# JSON body
response = httpx.post(
    "https://api.example.com/users",
    json={"name": "Vasu"}  # Automatically sets Content-Type
)

# Form data
response = httpx.post(
    "https://api.example.com/login",
    data={"username": "vasu", "password": "secret"}
)

# Files
files = {"file": open("document.pdf", "rb")}
response = httpx.post(
    "https://api.example.com/upload",
    files=files
)

# Multiple files
files = [
    ("files", open("file1.pdf", "rb")),
    ("files", open("file2.pdf", "rb"))
]
response = httpx.post(
    "https://api.example.com/upload",
    files=files
)
```

### Response Handling

```python
import httpx

response = httpx.get("https://api.example.com/users")

# Status code
response.status_code  # 200
response.is_success  # True for 2xx
response.is_error  # True for 4xx/5xx

# Response body
response.text  # Raw text
response.json()  # Parse JSON
response.content  # Raw bytes

# Headers
response.headers["content-type"]
response.headers.get("x-custom-header", "default")

# Raise exception for error status
response.raise_for_status()  # Raises if 4xx/5xx
```

### Timeout Configuration

```python
import httpx

# Single timeout
response = httpx.get(
    "https://api.example.com/users",
    timeout=10.0  # 10 seconds
)

# Fine-grained timeouts
timeout = httpx.Timeout(
    connect=5.0,  # Time to establish connection
    read=10.0,    # Time to read response
    write=5.0,    # Time to write request
    pool=5.0      # Time to acquire connection from pool
)

response = httpx.get(
    "https://api.example.com/users",
    timeout=timeout
)
```

### Client Sessions (Reuse Connections)

```python
import httpx

# ❌ Bad: New connection each time
for i in range(100):
    response = httpx.get(f"https://api.example.com/users/{i}")

# ✅ Good: Reuse connections
with httpx.Client() as client:
    for i in range(100):
        response = client.get(f"https://api.example.com/users/{i}")

# With base URL and default headers
with httpx.Client(
    base_url="https://api.example.com",
    headers={"Authorization": "Bearer token123"},
    timeout=10.0
) as client:
    # All requests use base URL and headers
    response = client.get("/users")  # https://api.example.com/users
    response = client.get("/posts")  # https://api.example.com/posts
```

---

## Async HTTP Requests

### Async Single Request

```javascript
// JavaScript
const response = await fetch('https://api.example.com/users');
const data = await response.json();
```

```python
# Python
import httpx
import asyncio

async def fetch_users():
    async with httpx.AsyncClient() as client:
        response = await client.get("https://api.example.com/users")
        return response.json()

# Run
data = asyncio.run(fetch_users())
```

### Concurrent Requests

```python
import httpx
import asyncio

async def fetch_user(client: httpx.AsyncClient, user_id: int):
    response = await client.get(f"https://api.example.com/users/{user_id}")
    return response.json()

async def fetch_all_users():
    async with httpx.AsyncClient() as client:
        # Fetch 10 users concurrently
        tasks = [fetch_user(client, i) for i in range(1, 11)]
        users = await asyncio.gather(*tasks)
        return users

# Run
users = asyncio.run(fetch_all_users())
```

### Rate-Limited Concurrent Requests

```python
import httpx
import asyncio

async def fetch_with_semaphore(
    client: httpx.AsyncClient,
    url: str,
    semaphore: asyncio.Semaphore
):
    async with semaphore:  # Limit concurrent requests
        response = await client.get(url)
        return response.json()

async def fetch_all_with_limit(urls: list[str], max_concurrent: int = 5):
    semaphore = asyncio.Semaphore(max_concurrent)

    async with httpx.AsyncClient() as client:
        tasks = [
            fetch_with_semaphore(client, url, semaphore)
            for url in urls
        ]
        return await asyncio.gather(*tasks)

# Fetch 100 URLs with max 5 concurrent requests
urls = [f"https://api.example.com/users/{i}" for i in range(100)]
results = asyncio.run(fetch_all_with_limit(urls, max_concurrent=5))
```

### Streaming Responses

```python
import httpx

# Stream large file
with httpx.stream("GET", "https://example.com/large-file.zip") as response:
    with open("large-file.zip", "wb") as file:
        for chunk in response.iter_bytes(chunk_size=8192):
            file.write(chunk)

# Async streaming
async with httpx.AsyncClient() as client:
    async with client.stream("GET", "https://example.com/large-file.zip") as response:
        with open("large-file.zip", "wb") as file:
            async for chunk in response.aiter_bytes(chunk_size=8192):
                file.write(chunk)
```

---

## Authentication Patterns

### Bearer Token

```python
import httpx

class APIClient:
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.client = httpx.Client(
            base_url="https://api.example.com",
            headers={"Authorization": f"Bearer {api_key}"}
        )

    def get_users(self):
        response = self.client.get("/users")
        response.raise_for_status()
        return response.json()

    def __enter__(self):
        return self

    def __exit__(self, *args):
        self.client.close()

# Usage
with APIClient("your-api-key") as client:
    users = client.get_users()
```

### OAuth2

```python
import httpx
from datetime import datetime, timedelta

class OAuth2Client:
    def __init__(self, client_id: str, client_secret: str, token_url: str):
        self.client_id = client_id
        self.client_secret = client_secret
        self.token_url = token_url
        self.access_token = None
        self.token_expires = None

    def get_access_token(self) -> str:
        if self.access_token and self.token_expires > datetime.now():
            return self.access_token

        # Request new token
        response = httpx.post(
            self.token_url,
            data={
                "grant_type": "client_credentials",
                "client_id": self.client_id,
                "client_secret": self.client_secret
            }
        )
        response.raise_for_status()

        token_data = response.json()
        self.access_token = token_data["access_token"]
        self.token_expires = datetime.now() + timedelta(
            seconds=token_data["expires_in"]
        )

        return self.access_token

    def make_request(self, method: str, url: str, **kwargs):
        headers = kwargs.pop("headers", {})
        headers["Authorization"] = f"Bearer {self.get_access_token()}"

        response = httpx.request(method, url, headers=headers, **kwargs)
        response.raise_for_status()
        return response.json()

# Usage
client = OAuth2Client(
    client_id="your-client-id",
    client_secret="your-client-secret",
    token_url="https://auth.example.com/oauth/token"
)

data = client.make_request("GET", "https://api.example.com/users")
```

### API Key in Query Params

```python
import httpx

with httpx.Client(base_url="https://api.example.com") as client:
    response = client.get("/users", params={"api_key": "your-api-key"})
```

---

## Error Handling & Retries

### Basic Error Handling

```python
import httpx

try:
    response = httpx.get("https://api.example.com/users", timeout=10.0)
    response.raise_for_status()
    data = response.json()
except httpx.HTTPStatusError as e:
    # 4xx, 5xx errors
    print(f"HTTP error: {e.response.status_code}")
except httpx.RequestError as e:
    # Connection errors, timeouts
    print(f"Request error: {e}")
except httpx.TimeoutException:
    print("Request timed out")
```

### Retry Logic

```python
import httpx
import time
from tenacity import retry, stop_after_attempt, wait_exponential

@retry(
    stop=stop_after_attempt(3),
    wait=wait_exponential(multiplier=1, min=1, max=10)
)
def fetch_with_retry(url: str):
    response = httpx.get(url, timeout=10.0)
    response.raise_for_status()
    return response.json()

# Usage
try:
    data = fetch_with_retry("https://api.example.com/users")
except Exception as e:
    print(f"Failed after 3 attempts: {e}")
```

### Manual Retry Implementation

```python
import httpx
import time

def fetch_with_manual_retry(
    url: str,
    max_attempts: int = 3,
    backoff_factor: float = 1.0
):
    for attempt in range(max_attempts):
        try:
            response = httpx.get(url, timeout=10.0)
            response.raise_for_status()
            return response.json()
        except (httpx.HTTPStatusError, httpx.RequestError) as e:
            if attempt == max_attempts - 1:
                raise

            wait_time = backoff_factor * (2 ** attempt)
            print(f"Attempt {attempt + 1} failed: {e}")
            print(f"Retrying in {wait_time}s...")
            time.sleep(wait_time)
```

### Circuit Breaker Pattern

```python
import httpx
from datetime import datetime, timedelta

class CircuitBreaker:
    def __init__(self, failure_threshold: int = 5, timeout: int = 60):
        self.failure_threshold = failure_threshold
        self.timeout = timeout
        self.failures = 0
        self.last_failure_time = None
        self.state = "CLOSED"  # CLOSED, OPEN, HALF_OPEN

    def call(self, func, *args, **kwargs):
        if self.state == "OPEN":
            if datetime.now() - self.last_failure_time > timedelta(seconds=self.timeout):
                self.state = "HALF_OPEN"
            else:
                raise Exception("Circuit breaker is OPEN")

        try:
            result = func(*args, **kwargs)
            self.on_success()
            return result
        except Exception as e:
            self.on_failure()
            raise

    def on_success(self):
        self.failures = 0
        self.state = "CLOSED"

    def on_failure(self):
        self.failures += 1
        self.last_failure_time = datetime.now()
        if self.failures >= self.failure_threshold:
            self.state = "OPEN"

# Usage
circuit_breaker = CircuitBreaker(failure_threshold=5, timeout=60)

def fetch_data():
    response = httpx.get("https://api.example.com/users")
    response.raise_for_status()
    return response.json()

try:
    data = circuit_breaker.call(fetch_data)
except Exception as e:
    print(f"Request failed: {e}")
```

---

## Best Practices

### 1. Use Client Sessions

```python
# ❌ Bad: Creates new connection for each request
def fetch_users():
    return httpx.get("https://api.example.com/users").json()

def fetch_posts():
    return httpx.get("https://api.example.com/posts").json()

# ✅ Good: Reuse connection
with httpx.Client(base_url="https://api.example.com") as client:
    users = client.get("/users").json()
    posts = client.get("/posts").json()
```

### 2. Set Timeouts

```python
# ❌ Bad: No timeout (can hang forever)
response = httpx.get("https://api.example.com/users")

# ✅ Good: Always set timeout
response = httpx.get(
    "https://api.example.com/users",
    timeout=10.0
)
```

### 3. Handle Errors Explicitly

```python
# ✅ Good error handling
def fetch_user(user_id: int) -> dict | None:
    try:
        response = httpx.get(
            f"https://api.example.com/users/{user_id}",
            timeout=10.0
        )
        response.raise_for_status()
        return response.json()
    except httpx.HTTPStatusError as e:
        if e.response.status_code == 404:
            return None
        raise
    except httpx.TimeoutException:
        logging.error("Request timed out")
        return None
```

### 4. Use Type Hints

```python
from typing import TypedDict

class User(TypedDict):
    id: int
    name: str
    email: str

def fetch_user(user_id: int) -> User | None:
    response = httpx.get(f"https://api.example.com/users/{user_id}")
    if response.status_code == 404:
        return None
    return response.json()
```

### 5. Environment-Based Configuration

```python
import httpx
from pydantic_settings import BaseSettings

class APISettings(BaseSettings):
    api_base_url: str
    api_key: str
    api_timeout: float = 10.0

    class Config:
        env_file = ".env"

settings = APISettings()

class APIClient:
    def __init__(self):
        self.client = httpx.Client(
            base_url=settings.api_base_url,
            headers={"Authorization": f"Bearer {settings.api_key}"},
            timeout=settings.api_timeout
        )

    def get_users(self) -> list[dict]:
        response = self.client.get("/users")
        response.raise_for_status()
        return response.json()
```

---

## Summary

### Key Takeaways

1. **Use httpx** - Modern, async-capable HTTP client
2. **Use client sessions** - Reuse connections for performance
3. **Always set timeouts** - Prevent hanging requests
4. **Handle errors explicitly** - Network calls can fail
5. **Use async for concurrency** - Faster when making multiple requests
6. **Implement retries** - Handle transient failures
7. **Type hint responses** - Better IDE support and safety

### Quick Reference

```python
import httpx
import asyncio

# Sync request
with httpx.Client(base_url="https://api.example.com") as client:
    response = client.get("/users", timeout=10.0)
    response.raise_for_status()
    data = response.json()

# Async request
async def fetch():
    async with httpx.AsyncClient() as client:
        response = await client.get("https://api.example.com/users")
        return response.json()

# Concurrent requests
async def fetch_all(urls: list[str]):
    async with httpx.AsyncClient() as client:
        tasks = [client.get(url) for url in urls]
        responses = await asyncio.gather(*tasks)
        return [r.json() for r in responses]
```

---

**Next Module:** [AI/ML Libraries & LLMs](./11-ai-ml-llms.md)
