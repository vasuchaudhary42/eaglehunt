# Module 4: Functions & Decorators

## Introduction

Functions in Python are first-class citizens, just like JavaScript. This module covers function definitions, arguments, closures, lambda functions, and the powerful decorator pattern.

## Table of Contents
1. [Function Basics](#function-basics)
2. [Arguments & Parameters](#arguments--parameters)
3. [Return Values](#return-values)
4. [Lambda Functions](#lambda-functions)
5. [Closures](#closures)
6. [Decorators](#decorators)
7. [Advanced Decorator Patterns](#advanced-decorator-patterns)
8. [Built-in Functions](#built-in-functions)

---

## Function Basics

### Function Definition

```javascript
// JavaScript
function greet(name) {
    return `Hello, ${name}!`;
}

const greet = function(name) {
    return `Hello, ${name}!`;
};

const greet = (name) => `Hello, ${name}!`;
```

```python
# Python
def greet(name):
    return f"Hello, {name}!"

# With type hints
def greet(name: str) -> str:
    return f"Hello, {name}!"

# Note: No arrow functions or anonymous function expressions
# (use lambda for simple cases - see below)
```

### Docstrings

```python
def calculate_total(price: float, tax_rate: float) -> float:
    """
    Calculate total price including tax.

    Args:
        price: Base price before tax
        tax_rate: Tax rate as decimal (e.g., 0.08 for 8%)

    Returns:
        Total price including tax

    Examples:
        >>> calculate_total(100, 0.08)
        108.0
    """
    return price * (1 + tax_rate)

# Access docstring
print(calculate_total.__doc__)
```

**Best Practice:** Always use docstrings for public functions.

---

## Arguments & Parameters

### Positional vs Keyword Arguments

```javascript
// JavaScript
function createUser(name, age, role) {
    return { name, age, role };
}

createUser("Vasu", 25, "admin");
```

```python
# Python - Multiple calling styles
def create_user(name: str, age: int, role: str) -> dict:
    return {"name": name, "age": age, "role": role}

# Positional arguments
create_user("Vasu", 25, "admin")

# Keyword arguments
create_user(name="Vasu", age=25, role="admin")

# Mixed (positional first, then keyword)
create_user("Vasu", age=25, role="admin")

# ❌ Error: positional after keyword
create_user(name="Vasu", 25, "admin")  # SyntaxError
```

### Default Arguments

```javascript
// JavaScript
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}
```

```python
# Python
def greet(name: str = "Guest") -> str:
    return f"Hello, {name}!"

greet()          # "Hello, Guest!"
greet("Vasu")    # "Hello, Vasu!"
```

**Critical Gotcha: Mutable Default Arguments**

```python
# ❌ WRONG - Dangerous!
def add_item(item, items=[]):
    items.append(item)
    return items

# Shared state between calls!
list1 = add_item(1)  # [1]
list2 = add_item(2)  # [1, 2] - BUG! Expected [2]

# ✅ CORRECT
def add_item(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

# Or better (immutable default)
def add_item(item, items=None):
    items = items or []  # ⚠️ Careful: fails if items=[]
    # Better:
    items = items if items is not None else []
    items.append(item)
    return items
```

### *args and **kwargs

**Variable number of arguments:**

```javascript
// JavaScript
function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
}

function createUser(name, ...options) {
    return { name, ...options };
}
```

```python
# Python - *args for positional
def sum_numbers(*numbers: int) -> int:
    return sum(numbers)

sum_numbers(1, 2, 3, 4, 5)  # 15

# Python - **kwargs for keyword
def create_user(name: str, **kwargs) -> dict:
    return {"name": name, **kwargs}

create_user("Vasu", age=25, role="admin")
# {'name': 'Vasu', 'age': 25, 'role': 'admin'}

# Combined
def flexible_function(*args, **kwargs):
    print(f"Positional: {args}")
    print(f"Keyword: {kwargs}")

flexible_function(1, 2, 3, name="Vasu", age=25)
# Positional: (1, 2, 3)
# Keyword: {'name': 'Vasu', 'age': 25}
```

### Forced Keyword Arguments (Python 3.8+)

```python
# Force arguments to be keyword-only using *
def create_user(name: str, *, age: int, role: str):
    return {"name": name, "age": age, "role": role}

# ✅ Works
create_user("Vasu", age=25, role="admin")

# ❌ Error: age and role must be keyword
create_user("Vasu", 25, "admin")  # TypeError
```

### Forced Positional Arguments (Python 3.8+)

```python
# Force arguments to be positional-only using /
def greet(name: str, /) -> str:
    return f"Hello, {name}!"

# ✅ Works
greet("Vasu")

# ❌ Error: name must be positional
greet(name="Vasu")  # TypeError

# Combined: positional / * keyword
def create_user(name: str, /, age: int, *, role: str):
    return {"name": name, "age": age, "role": role}

# name: positional only
# age: can be either
# role: keyword only
create_user("Vasu", 25, role="admin")  # ✅
create_user("Vasu", age=25, role="admin")  # ✅
create_user(name="Vasu", age=25, role="admin")  # ❌
```

### Unpacking Arguments

```python
def add(a: int, b: int, c: int) -> int:
    return a + b + c

numbers = [1, 2, 3]
add(*numbers)  # Unpacks to: add(1, 2, 3)

user_data = {"name": "Vasu", "age": 25, "role": "admin"}
create_user(**user_data)  # Unpacks to: create_user(name="Vasu", age=25, role="admin")
```

---

## Return Values

### Multiple Returns

```javascript
// JavaScript
function getUserInfo() {
    return ["Vasu", 25, "admin"];
}

const [name, age, role] = getUserInfo();
```

```python
# Python - returns tuple, unpacks nicely
def get_user_info() -> tuple[str, int, str]:
    return "Vasu", 25, "admin"  # Implicit tuple

name, age, role = get_user_info()

# Or with type hint
from typing import Tuple  # For Python 3.9
from typing import NamedTuple

class UserInfo(NamedTuple):
    name: str
    age: int
    role: str

def get_user_info() -> UserInfo:
    return UserInfo("Vasu", 25, "admin")

info = get_user_info()
print(info.name)  # "Vasu"
```

### Early Returns

```python
def process_user(user: dict | None) -> str:
    # Guard clauses
    if user is None:
        return "No user"

    if "name" not in user:
        return "Invalid user"

    return f"Hello, {user['name']}"
```

---

## Lambda Functions

**Anonymous functions for simple operations:**

```javascript
// JavaScript
const double = x => x * 2;
const add = (a, b) => a + b;

numbers.map(x => x * 2);
numbers.filter(x => x > 5);
numbers.sort((a, b) => a - b);
```

```python
# Python lambdas
double = lambda x: x * 2
add = lambda a, b: a + b

# In-place usage
numbers = [1, 2, 3, 4, 5]
list(map(lambda x: x * 2, numbers))  # [2, 4, 6, 8, 10]
list(filter(lambda x: x > 2, numbers))  # [3, 4, 5]

# Sorting
users = [
    {"name": "Charlie", "age": 30},
    {"name": "Alice", "age": 25},
    {"name": "Bob", "age": 35}
]
sorted(users, key=lambda u: u["age"])
sorted(users, key=lambda u: u["name"])
```

**Limitations:**
- Single expression only (no multiple statements)
- No type hints
- Harder to debug

**When to use lambdas:**

```python
# ✅ Good - Simple transformation
sorted(users, key=lambda u: u["age"])

# ❌ Bad - Complex logic, use regular function
result = lambda x: (
    x * 2 if x > 10
    else x * 3 if x > 5
    else x * 4
)

# ✅ Better
def transform_number(x: int) -> int:
    if x > 10:
        return x * 2
    elif x > 5:
        return x * 3
    return x * 4
```

---

## Closures

**Functions that capture variables from outer scope:**

```javascript
// JavaScript
function createCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter());  // 1
console.log(counter());  // 2
```

```python
# Python
def create_counter():
    count = 0

    def increment():
        nonlocal count  # Required to modify outer variable
        count += 1
        return count

    return increment

counter = create_counter()
print(counter())  # 1
print(counter())  # 2
```

### Practical Closure Examples

```python
# Configuration closure
def create_multiplier(factor: int):
    def multiply(x: int) -> int:
        return x * factor
    return multiply

double = create_multiplier(2)
triple = create_multiplier(3)

double(5)  # 10
triple(5)  # 15

# Logger with context
def create_logger(prefix: str):
    def log(message: str):
        print(f"[{prefix}] {message}")
    return log

info = create_logger("INFO")
error = create_logger("ERROR")

info("Server started")   # [INFO] Server started
error("Connection lost")  # [ERROR] Connection lost
```

---

## Decorators

**Decorators are functions that wrap other functions to modify their behavior.**

### Basic Decorator

```python
def uppercase_decorator(func):
    def wrapper(*args, **kwargs):
        result = func(*args, **kwargs)
        return result.upper()
    return wrapper

@uppercase_decorator
def greet(name: str) -> str:
    return f"hello, {name}"

print(greet("vasu"))  # "HELLO, VASU"

# Equivalent to:
# greet = uppercase_decorator(greet)
```

### Timing Decorator

```python
import time
from functools import wraps

def timing_decorator(func):
    @wraps(func)  # Preserves original function's metadata
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {end - start:.4f}s")
        return result
    return wrapper

@timing_decorator
def slow_function():
    time.sleep(1)
    return "Done"

slow_function()  # "slow_function took 1.0001s"
```

### Logging Decorator

```python
from functools import wraps

def log_calls(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__} with args={args}, kwargs={kwargs}")
        result = func(*args, **kwargs)
        print(f"{func.__name__} returned {result}")
        return result
    return wrapper

@log_calls
def add(a: int, b: int) -> int:
    return a + b

add(2, 3)
# Calling add with args=(2, 3), kwargs={}
# add returned 5
```

### Retry Decorator

```python
import time
from functools import wraps

def retry(max_attempts: int = 3, delay: float = 1.0):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            attempts = 0
            while attempts < max_attempts:
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    attempts += 1
                    if attempts >= max_attempts:
                        raise
                    print(f"Attempt {attempts} failed: {e}. Retrying in {delay}s...")
                    time.sleep(delay)
            return None
        return wrapper
    return decorator

@retry(max_attempts=3, delay=1.0)
def unstable_api_call():
    import random
    if random.random() < 0.7:
        raise ConnectionError("API unavailable")
    return "Success"
```

### Cache/Memoization Decorator

```python
from functools import wraps

def memoize(func):
    cache = {}

    @wraps(func)
    def wrapper(*args):
        if args not in cache:
            cache[args] = func(*args)
        return cache[args]

    return wrapper

@memoize
def fibonacci(n: int) -> int:
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

fibonacci(100)  # Fast! Cached results

# Or use built-in
from functools import lru_cache

@lru_cache(maxsize=128)
def fibonacci(n: int) -> int:
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)
```

---

## Advanced Decorator Patterns

### Decorator with Arguments

```python
def repeat(times: int):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            results = []
            for _ in range(times):
                results.append(func(*args, **kwargs))
            return results
        return wrapper
    return decorator

@repeat(times=3)
def greet(name: str) -> str:
    return f"Hello, {name}"

greet("Vasu")  # ['Hello, Vasu', 'Hello, Vasu', 'Hello, Vasu']
```

### Class-Based Decorators

```python
class CountCalls:
    def __init__(self, func):
        self.func = func
        self.count = 0

    def __call__(self, *args, **kwargs):
        self.count += 1
        print(f"Call {self.count} to {self.func.__name__}")
        return self.func(*args, **kwargs)

@CountCalls
def greet(name: str):
    return f"Hello, {name}"

greet("Alice")  # Call 1 to greet
greet("Bob")    # Call 2 to greet
```

### Stacking Decorators

```python
@decorator1
@decorator2
@decorator3
def my_function():
    pass

# Equivalent to:
# my_function = decorator1(decorator2(decorator3(my_function)))

# Example
@timing_decorator
@log_calls
def process_data(data):
    return data.upper()

# Logs calls, then times execution
```

### Real-World: Authentication Decorator

```python
from functools import wraps

def require_auth(func):
    @wraps(func)
    def wrapper(request, *args, **kwargs):
        if not request.get("authenticated"):
            raise PermissionError("Authentication required")
        return func(request, *args, **kwargs)
    return wrapper

@require_auth
def get_user_data(request):
    return {"name": "Vasu", "role": "admin"}

# Usage
request = {"authenticated": True, "user_id": 123}
get_user_data(request)  # ✅ Works

request = {"authenticated": False}
get_user_data(request)  # ❌ PermissionError
```

### Real-World: Validation Decorator

```python
from functools import wraps

def validate_positive(func):
    @wraps(func)
    def wrapper(x: int, *args, **kwargs):
        if x <= 0:
            raise ValueError(f"Expected positive number, got {x}")
        return func(x, *args, **kwargs)
    return wrapper

@validate_positive
def calculate_discount(price: int, discount_percent: int) -> float:
    return price * (1 - discount_percent / 100)

calculate_discount(100, 10)  # 90.0
calculate_discount(-100, 10)  # ValueError
```

---

## Built-in Functions

### map, filter, reduce

```python
numbers = [1, 2, 3, 4, 5]

# Map
doubled = list(map(lambda x: x * 2, numbers))
# [2, 4, 6, 8, 10]

# Filter
evens = list(filter(lambda x: x % 2 == 0, numbers))
# [2, 4]

# Reduce
from functools import reduce
sum_all = reduce(lambda a, b: a + b, numbers)
# 15

# But prefer comprehensions!
doubled = [x * 2 for x in numbers]
evens = [x for x in numbers if x % 2 == 0]
sum_all = sum(numbers)
```

### zip, enumerate

```python
# Zip - combine iterables
names = ["Alice", "Bob", "Charlie"]
ages = [25, 30, 35]
users = list(zip(names, ages))
# [('Alice', 25), ('Bob', 30), ('Charlie', 35)]

# Create dict
user_dict = dict(zip(names, ages))
# {'Alice': 25, 'Bob': 30, 'Charlie': 35}

# Enumerate - get index
for i, name in enumerate(names):
    print(f"{i}: {name}")
# 0: Alice
# 1: Bob
# 2: Charlie

# Start from custom index
for i, name in enumerate(names, start=1):
    print(f"{i}: {name}")
# 1: Alice
# 2: Bob
# 3: Charlie
```

### any, all

```python
numbers = [1, 2, 3, 4, 5]

# Any - at least one truthy
any(x > 3 for x in numbers)  # True
any(x > 10 for x in numbers)  # False

# All - all truthy
all(x > 0 for x in numbers)  # True
all(x > 3 for x in numbers)  # False

# Practical examples
users = [
    {"name": "Alice", "active": True},
    {"name": "Bob", "active": False}
]

# Check if any user is active
has_active = any(u["active"] for u in users)  # True

# Check if all users are active
all_active = all(u["active"] for u in users)  # False
```

### sorted, reversed

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]

# Sorted (returns new list)
sorted_nums = sorted(numbers)  # [1, 1, 2, 3, 4, 5, 6, 9]
numbers  # [3, 1, 4, 1, 5, 9, 2, 6] - unchanged

# Reverse order
sorted_desc = sorted(numbers, reverse=True)

# Custom key
users = [{"name": "Charlie", "age": 30}, {"name": "Alice", "age": 25}]
sorted_by_age = sorted(users, key=lambda u: u["age"])
sorted_by_name = sorted(users, key=lambda u: u["name"])

# Reversed (returns iterator)
reversed_nums = list(reversed(numbers))
```

---

## Summary

### Key Takeaways

1. **Use type hints** for better IDE support and documentation
2. **Avoid mutable default arguments** (use `None` instead)
3. **Use `*args` and `**kwargs`** for flexible function signatures
4. **Prefer comprehensions** over `map`/`filter` for readability
5. **Use decorators** for cross-cutting concerns (logging, timing, auth)
6. **Use `@wraps`** when creating decorators to preserve metadata
7. **Use `functools.lru_cache`** for memoization
8. **Document with docstrings** for public functions

### Decorator Patterns Cheat Sheet

```python
# Basic decorator
def my_decorator(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        # Before function call
        result = func(*args, **kwargs)
        # After function call
        return result
    return wrapper

# Decorator with arguments
def my_decorator(arg):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            # Use arg
            return func(*args, **kwargs)
        return wrapper
    return decorator

# Class-based decorator
class MyDecorator:
    def __init__(self, func):
        self.func = func

    def __call__(self, *args, **kwargs):
        return self.func(*args, **kwargs)
```

---

## Practice Exercises

### Exercise 1: Create a Rate Limiter

```python
# Implement a decorator that limits function calls to N per second
import time

def rate_limit(calls_per_second: int):
    # Your code here
    pass

@rate_limit(calls_per_second=2)
def api_call():
    print("API called")
    return "Success"

# Should only allow 2 calls per second
```

<details>
<summary>Solution</summary>

```python
import time
from functools import wraps
from collections import deque

def rate_limit(calls_per_second: int):
    calls = deque()

    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            now = time.time()

            # Remove calls older than 1 second
            while calls and calls[0] < now - 1:
                calls.popleft()

            if len(calls) >= calls_per_second:
                sleep_time = 1 - (now - calls[0])
                if sleep_time > 0:
                    time.sleep(sleep_time)
                    now = time.time()
                    while calls and calls[0] < now - 1:
                        calls.popleft()

            calls.append(now)
            return func(*args, **kwargs)

        return wrapper
    return decorator
```
</details>

### Exercise 2: Curry Function

```python
# Implement a curry decorator that allows partial application
def curry(func):
    # Your code here
    pass

@curry
def add_three(a, b, c):
    return a + b + c

# Should work:
add_three(1)(2)(3)  # 6
add_three(1, 2)(3)  # 6
add_three(1)(2, 3)  # 6
```

<details>
<summary>Solution</summary>

```python
from functools import wraps
import inspect

def curry(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        sig = inspect.signature(func)
        bound = sig.bind_partial(*args, **kwargs)
        bound_args = len(bound.arguments)
        total_args = len(sig.parameters)

        if bound_args >= total_args:
            return func(*args, **kwargs)
        else:
            return lambda *more_args, **more_kwargs: wrapper(
                *args, *more_args, **kwargs, **more_kwargs
            )

    return wrapper
```
</details>

---

**Next Module:** [Object-Oriented Programming](./05-oop-python.md)
