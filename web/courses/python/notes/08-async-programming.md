# Module 8: Async Programming

## Introduction

Python's async/await syntax is similar to JavaScript's, but with important differences in the execution model. This module covers asyncio, concurrent programming, and async best practices.

## Table of Contents
1. [Async/Await Basics](#asyncawait-basics)
2. [AsyncIO Fundamentals](#asyncio-fundamentals)
3. [Concurrent Execution](#concurrent-execution)
4. [Async Context Managers](#async-context-managers)
5. [Async Iteration](#async-iteration)
6. [Common Async Patterns](#common-async-patterns)
7. [Threading vs AsyncIO vs Multiprocessing](#threading-vs-asyncio-vs-multiprocessing)

---

## Async/Await Basics

### Comparison with JavaScript

```javascript
// JavaScript
async function fetchUser(id) {
    const response = await fetch(`/api/users/${id}`);
    const user = await response.json();
    return user;
}

async function main() {
    const user = await fetchUser(1);
    console.log(user);
}

main();
```

```python
# Python
import asyncio
import httpx  # async HTTP client

async def fetch_user(user_id: int) -> dict:
    async with httpx.AsyncClient() as client:
        response = await client.get(f"/api/users/{user_id}")
        user = response.json()
        return user

async def main():
    user = await fetch_user(1)
    print(user)

# Run async function
asyncio.run(main())  # Important: need asyncio.run()
```

**Key Differences:**
- Python requires `asyncio.run()` to execute top-level async code
- Can't `await` outside an async function (no top-level await in older Python)
- Must use async-compatible libraries (`httpx` vs `requests`)

### Defining Async Functions

```python
# Regular function
def sync_function():
    return "sync"

# Async function
async def async_function():
    return "async"

# Calling them
result = sync_function()  # ✅ Direct call

result = async_function()  # ❌ Returns coroutine, not result!
result = await async_function()  # ✅ Must await

# Or run it
result = asyncio.run(async_function())
```

### Async Function Anatomy

```python
import asyncio

async def fetch_data(url: str) -> dict:
    """Async function that simulates API call."""
    print(f"Fetching {url}")
    await asyncio.sleep(1)  # Simulate network delay
    return {"url": url, "data": "example"}

# ❌ Can't call like this
data = fetch_data("/api/users")  # Returns coroutine object!

# ✅ Must await
async def main():
    data = await fetch_data("/api/users")
    print(data)

asyncio.run(main())
```

---

## AsyncIO Fundamentals

### Sleep (Non-Blocking)

```python
import asyncio
import time

# ❌ Blocking (blocks entire event loop)
def sync_sleep():
    time.sleep(5)  # Everything pauses

# ✅ Non-blocking (allows other tasks to run)
async def async_sleep():
    await asyncio.sleep(5)  # Other tasks can run
```

### Running Multiple Tasks Concurrently

```python
import asyncio

async def task1():
    print("Task 1 starting")
    await asyncio.sleep(2)
    print("Task 1 done")
    return "Result 1"

async def task2():
    print("Task 2 starting")
    await asyncio.sleep(1)
    print("Task 2 done")
    return "Result 2"

# Sequential (slow - 3 seconds total)
async def sequential():
    result1 = await task1()  # Wait 2 seconds
    result2 = await task2()  # Wait 1 second
    return result1, result2

# Concurrent (fast - 2 seconds total)
async def concurrent():
    results = await asyncio.gather(
        task1(),  # Start both
        task2(),  # at same time
    )
    return results

# Run
asyncio.run(concurrent())  # ~2 seconds
```

### Task Creation

```python
import asyncio

async def background_task():
    while True:
        print("Background task running...")
        await asyncio.sleep(1)

async def main():
    # Create task (starts immediately)
    task = asyncio.create_task(background_task())

    # Do other work
    await asyncio.sleep(3)

    # Cancel task
    task.cancel()
    try:
        await task
    except asyncio.CancelledError:
        print("Task was cancelled")

asyncio.run(main())
```

### Gathering Results

```python
import asyncio
import httpx

async def fetch(url: str) -> dict:
    async with httpx.AsyncClient() as client:
        response = await client.get(url)
        return response.json()

async def fetch_all():
    urls = [
        "https://api.example.com/users/1",
        "https://api.example.com/users/2",
        "https://api.example.com/users/3",
    ]

    # Run all concurrently
    results = await asyncio.gather(*[fetch(url) for url in urls])
    return results

# With error handling
async def fetch_all_safe():
    tasks = [fetch(url) for url in urls]
    results = await asyncio.gather(*tasks, return_exceptions=True)

    for result in results:
        if isinstance(result, Exception):
            print(f"Error: {result}")
        else:
            process(result)
```

### Waiting for First Completion

```python
import asyncio

async def task_a():
    await asyncio.sleep(2)
    return "A"

async def task_b():
    await asyncio.sleep(1)
    return "B"

async def main():
    tasks = [
        asyncio.create_task(task_a()),
        asyncio.create_task(task_b()),
    ]

    # Wait for first to complete
    done, pending = await asyncio.wait(
        tasks,
        return_when=asyncio.FIRST_COMPLETED
    )

    # Get result
    first_result = list(done)[0].result()
    print(f"First: {first_result}")  # "B"

    # Cancel remaining
    for task in pending:
        task.cancel()

asyncio.run(main())
```

---

## Concurrent Execution

### TaskGroup (Python 3.11+)

```python
import asyncio

async def task1():
    await asyncio.sleep(1)
    return "Result 1"

async def task2():
    await asyncio.sleep(1)
    return "Result 2"

async def main():
    # Structured concurrency
    async with asyncio.TaskGroup() as tg:
        t1 = tg.create_task(task1())
        t2 = tg.create_task(task2())

    # All tasks complete here
    print(t1.result(), t2.result())

asyncio.run(main())
```

### Timeout

```python
import asyncio

async def slow_operation():
    await asyncio.sleep(10)
    return "Done"

async def main():
    try:
        result = await asyncio.wait_for(
            slow_operation(),
            timeout=5.0
        )
    except asyncio.TimeoutError:
        print("Operation timed out!")

asyncio.run(main())
```

### Semaphore (Limit Concurrency)

```python
import asyncio

async def limited_task(sem: asyncio.Semaphore, task_id: int):
    async with sem:  # Only N tasks can run simultaneously
        print(f"Task {task_id} starting")
        await asyncio.sleep(1)
        print(f"Task {task_id} done")

async def main():
    # Limit to 3 concurrent tasks
    sem = asyncio.Semaphore(3)

    # Create 10 tasks
    tasks = [
        asyncio.create_task(limited_task(sem, i))
        for i in range(10)
    ]

    await asyncio.gather(*tasks)

asyncio.run(main())
```

### Lock (Mutual Exclusion)

```python
import asyncio

class Counter:
    def __init__(self):
        self.value = 0
        self.lock = asyncio.Lock()

    async def increment(self):
        async with self.lock:
            # Critical section
            current = self.value
            await asyncio.sleep(0.1)  # Simulate work
            self.value = current + 1

async def main():
    counter = Counter()
    await asyncio.gather(*[counter.increment() for _ in range(10)])
    print(counter.value)  # 10 (without lock, would be incorrect)

asyncio.run(main())
```

---

## Async Context Managers

### Async `with` Statement

```python
class AsyncDatabaseConnection:
    async def __aenter__(self):
        print("Connecting to database...")
        await asyncio.sleep(1)  # Simulate connection
        self.conn = "connection"
        return self

    async def __aexit__(self, exc_type, exc_val, exc_tb):
        print("Closing database connection...")
        await asyncio.sleep(0.5)  # Simulate cleanup
        return False

async def main():
    async with AsyncDatabaseConnection() as conn:
        print(f"Using {conn}")
    # Automatically closed

asyncio.run(main())
```

### Function-Based Async Context Manager

```python
from contextlib import asynccontextmanager

@asynccontextmanager
async def async_timer(name: str):
    start = time.time()
    print(f"{name} starting")
    try:
        yield
    finally:
        end = time.time()
        print(f"{name} took {end - start:.2f}s")

async def main():
    async with async_timer("Database query"):
        await asyncio.sleep(1)
        # Query database

asyncio.run(main())
```

---

## Async Iteration

### Async Iterators

```python
class AsyncRange:
    def __init__(self, start: int, end: int):
        self.start = start
        self.end = end

    def __aiter__(self):
        self.current = self.start
        return self

    async def __anext__(self):
        if self.current >= self.end:
            raise StopAsyncIteration

        await asyncio.sleep(0.1)  # Simulate async work
        value = self.current
        self.current += 1
        return value

async def main():
    async for i in AsyncRange(0, 5):
        print(i)

asyncio.run(main())
```

### Async Generators

```python
async def async_range(start: int, end: int):
    for i in range(start, end):
        await asyncio.sleep(0.1)
        yield i

async def main():
    async for i in async_range(0, 5):
        print(i)

asyncio.run(main())
```

### Async Comprehensions

```python
# Async list comprehension
async def fetch_user(user_id: int) -> dict:
    await asyncio.sleep(0.1)
    return {"id": user_id, "name": f"User {user_id}"}

async def main():
    # Async comprehension
    users = [await fetch_user(i) async for i in async_range(0, 5)]
    print(users)

asyncio.run(main())
```

---

## Common Async Patterns

### Retry with Exponential Backoff

```python
import asyncio
from functools import wraps

def async_retry(max_attempts: int = 3, base_delay: float = 1.0):
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            for attempt in range(max_attempts):
                try:
                    return await func(*args, **kwargs)
                except Exception as e:
                    if attempt == max_attempts - 1:
                        raise
                    delay = base_delay * (2 ** attempt)
                    print(f"Attempt {attempt + 1} failed: {e}")
                    print(f"Retrying in {delay}s...")
                    await asyncio.sleep(delay)
        return wrapper
    return decorator

@async_retry(max_attempts=3, base_delay=1.0)
async def unstable_api_call():
    # Simulates unstable API
    import random
    if random.random() < 0.7:
        raise ConnectionError("API unavailable")
    return "Success"
```

### Rate Limiting

```python
import asyncio
from collections import deque
import time

class RateLimiter:
    def __init__(self, calls_per_second: int):
        self.calls_per_second = calls_per_second
        self.calls = deque()

    async def acquire(self):
        now = time.time()

        # Remove calls older than 1 second
        while self.calls and self.calls[0] < now - 1:
            self.calls.popleft()

        if len(self.calls) >= self.calls_per_second:
            # Wait until we can make another call
            sleep_time = 1 - (now - self.calls[0])
            await asyncio.sleep(sleep_time)
            return await self.acquire()

        self.calls.append(now)

async def rate_limited_api_call(limiter: RateLimiter, url: str):
    await limiter.acquire()
    # Make actual API call
    print(f"Calling {url}")

async def main():
    limiter = RateLimiter(calls_per_second=5)

    tasks = [
        rate_limited_api_call(limiter, f"url-{i}")
        for i in range(20)
    ]

    await asyncio.gather(*tasks)

asyncio.run(main())
```

### Producer-Consumer Pattern

```python
import asyncio
from asyncio import Queue

async def producer(queue: Queue, n: int):
    for i in range(n):
        print(f"Producing {i}")
        await queue.put(i)
        await asyncio.sleep(0.5)
    await queue.put(None)  # Sentinel

async def consumer(queue: Queue, name: str):
    while True:
        item = await queue.get()
        if item is None:
            queue.task_done()
            break
        print(f"{name} consuming {item}")
        await asyncio.sleep(1)  # Simulate work
        queue.task_done()

async def main():
    queue = Queue(maxsize=10)

    # Create producers and consumers
    await asyncio.gather(
        producer(queue, 10),
        consumer(queue, "Consumer-1"),
        consumer(queue, "Consumer-2"),
    )

asyncio.run(main())
```

---

## Threading vs AsyncIO vs Multiprocessing

### When to Use What

```python
import asyncio
import threading
from multiprocessing import Process
import time

# ✅ AsyncIO - I/O-bound tasks
async def io_bound_task():
    """Network requests, file I/O, database queries."""
    await asyncio.sleep(1)  # Simulates I/O
    return "Done"

# ✅ Threading - I/O-bound with blocking libraries
def io_bound_blocking():
    """When library doesn't support async."""
    time.sleep(1)  # Blocking I/O
    return "Done"

# ✅ Multiprocessing - CPU-bound tasks
def cpu_bound_task():
    """Computation-heavy tasks."""
    result = sum(i * i for i in range(10_000_000))
    return result
```

### AsyncIO Example

```python
import asyncio
import httpx

async def fetch(url: str) -> str:
    async with httpx.AsyncClient() as client:
        response = await client.get(url)
        return response.text

async def main():
    urls = ["http://example.com"] * 10

    # Concurrent requests
    results = await asyncio.gather(*[fetch(url) for url in urls])

# Fast for I/O-bound!
asyncio.run(main())
```

### Threading Example

```python
import threading
import requests

def fetch(url: str):
    response = requests.get(url)  # Blocking
    return response.text

urls = ["http://example.com"] * 10
threads = []

for url in urls:
    thread = threading.Thread(target=fetch, args=(url,))
    thread.start()
    threads.append(thread)

for thread in threads:
    thread.join()
```

### Multiprocessing Example

```python
from multiprocessing import Pool

def cpu_intensive(n: int) -> int:
    return sum(i * i for i in range(n))

if __name__ == "__main__":
    with Pool(processes=4) as pool:
        results = pool.map(cpu_intensive, [10_000_000] * 4)

# Uses multiple CPU cores!
```

### Decision Tree

```
Is your task I/O-bound or CPU-bound?
├── I/O-bound
│   ├── Does library support async?
│   │   ├── Yes → Use AsyncIO
│   │   └── No → Use Threading
│   └── Many tasks?
│       └── Yes → Use AsyncIO or Threading
└── CPU-bound
    └── Use Multiprocessing (bypass GIL)
```

---

## Summary

### Key Takeaways

1. **AsyncIO is for I/O-bound concurrency** - Network, file I/O, database
2. **Must use async libraries** - `httpx` not `requests`, `aiofiles` not `open`
3. **await is required** - Can't call async functions directly
4. **asyncio.run()** - Entry point for async code
5. **asyncio.gather()** - Run multiple tasks concurrently
6. **Semaphore** - Limit concurrent operations
7. **Use asyncio for modern APIs** - FastAPI, async database drivers

### Async vs Sync Libraries

| Sync | Async |
|------|-------|
| `requests` | `httpx`, `aiohttp` |
| `open()` | `aiofiles` |
| `sqlite3` | `aiosqlite` |
| `psycopg2` | `asyncpg` |
| `redis` | `aioredis` |
| `time.sleep()` | `asyncio.sleep()` |

### Common Patterns

```python
# Run async function
asyncio.run(async_main())

# Concurrent execution
results = await asyncio.gather(task1(), task2(), task3())

# With timeout
result = await asyncio.wait_for(task(), timeout=5.0)

# Limit concurrency
sem = asyncio.Semaphore(10)
async with sem:
    await limited_operation()

# Background task
task = asyncio.create_task(background_work())

# Async context manager
async with AsyncResource() as resource:
    await resource.use()

# Async iteration
async for item in async_generator():
    process(item)
```

---

**Next Module:** [Web Development with FastAPI](./09-fastapi-web.md)
