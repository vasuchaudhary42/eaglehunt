# Module 2: Core Syntax - JavaScript to Python

## Introduction

This module provides a deep comparison of JavaScript and Python syntax. Coming from JavaScript, you'll find Python's syntax cleaner but with some surprising differences.

## Table of Contents
1. [Variables & Data Types](#variables--data-types)
2. [Operators](#operators)
3. [Control Flow](#control-flow)
4. [String Manipulation](#string-manipulation)
5. [Truthiness & Equality](#truthiness--equality)
6. [Scope & Namespaces](#scope--namespaces)
7. [Import System](#import-system)

---

## Variables & Data Types

### Variable Declaration

```javascript
// JavaScript
const name = "Vasu";        // Immutable reference
let age = 25;                // Mutable
var old = "avoid";           // Function-scoped (avoid)
```

```python
# Python
name = "Vasu"                # No keywords needed
age = 25                     # Everything is mutable by convention
AGE_LIMIT = 100              # UPPERCASE = convention for constants
```

**Key Differences:**
- Python has **no `const`, `let`, or `var`** keywords
- Use `UPPERCASE` for constants (convention only, not enforced)
- Python variables are dynamically typed but support type hints

### Type Hints (like TypeScript)

```typescript
// TypeScript
const name: string = "Vasu";
const age: number = 25;
const isActive: boolean = true;
```

```python
# Python with type hints
name: str = "Vasu"
age: int = 25
is_active: bool = True
```

**Advanced Type Hints:**

```python
from typing import Optional, Union, List, Dict, Any

# Optional (can be None)
user_id: Optional[int] = None  # Same as: int | None (Python 3.10+)

# Union types
result: Union[str, int] = "success"  # Python 3.9
result: str | int = "success"         # Python 3.10+ (preferred)

# Collections
names: List[str] = ["Alice", "Bob"]     # Python 3.9
names: list[str] = ["Alice", "Bob"]     # Python 3.10+ (preferred)

scores: Dict[str, int] = {"Alice": 95}  # Python 3.9
scores: dict[str, int] = {"Alice": 95}  # Python 3.10+ (preferred)

# Any type (avoid when possible)
data: Any = {"anything": "goes"}

# Functions
def greet(name: str) -> str:
    return f"Hello, {name}"

# Multiple return types
def parse_value(val: str) -> int | float | None:
    try:
        return int(val)
    except ValueError:
        try:
            return float(val)
        except ValueError:
            return None
```

### Basic Data Types

```javascript
// JavaScript
const num = 42;               // Number
const floatNum = 3.14;        // Number (same type)
const bigNum = 10n;           // BigInt
const text = "hello";         // String
const isTrue = true;          // Boolean
const nothing = null;         // Null
const undef = undefined;      // Undefined
```

```python
# Python
num = 42                      # int
float_num = 3.14              # float
big_num = 123456789012345678901234  # int (arbitrary precision!)
text = "hello"                # str
is_true = True                # bool (capitalized!)
nothing = None                # None (capitalized!)
# No undefined in Python!
```

**Critical Differences:**

1. **Boolean values are capitalized:** `True`, `False`, `None`
2. **No `undefined`** - only `None` exists
3. **Integers have arbitrary precision** - no BigInt needed
4. **Division always returns float:**

```javascript
// JavaScript
console.log(5 / 2);  // 2.5
console.log(5 // 2); // Syntax error!
```

```python
# Python
print(5 / 2)   # 2.5 (always float)
print(5 // 2)  # 2 (floor division)
print(5 % 2)   # 1 (modulo)
```

### Naming Conventions

```javascript
// JavaScript - camelCase
const userName = "Vasu";
function getUserData() {}
class UserProfile {}
const API_KEY = "secret";
```

```python
# Python - snake_case
user_name = "Vasu"           # Variables
def get_user_data():         # Functions
    pass
class UserProfile:           # Classes (PascalCase)
    pass
API_KEY = "secret"           # Constants (UPPER_SNAKE_CASE)
_private_var = "internal"    # Private (by convention)
__very_private = "mangled"   # Name mangling
```

**Style Guide:** PEP 8 is Python's style guide (like Airbnb for JS)

---

## Operators

### Arithmetic Operators

```javascript
// JavaScript
let x = 10;
x++;        // 11
x--;        // 10
x += 5;     // 15
x *= 2;     // 30
```

```python
# Python
x = 10
# NO x++ or x-- in Python!
x += 1      # 11
x -= 1      # 10
x += 5      # 15
x *= 2      # 30
```

### Comparison Operators

```javascript
// JavaScript
5 == "5"    // true (type coercion)
5 === "5"   // false (strict equality)
5 != "5"    // false
5 !== "5"   // true
```

```python
# Python
5 == "5"    # False (no type coercion!)
5 == 5      # True
5 != "5"    # True
# No === or !== (== is always strict)

# Identity check (like === for objects)
a = [1, 2, 3]
b = [1, 2, 3]
c = a

a == b      # True (same value)
a is b      # False (different objects)
a is c      # True (same object)
```

**Critical:** Use `is` only for `None`, `True`, `False`:

```python
# ✅ Correct
if value is None:
    pass

# ❌ Wrong
if value is 5:  # Don't use 'is' for values
    pass

# ✅ Correct
if value == 5:
    pass
```

### Logical Operators

```javascript
// JavaScript
true && false   // false
true || false   // true
!true           // false
```

```python
# Python - English words!
True and False  # False
True or False   # True
not True        # False
```

### Ternary Operator

```javascript
// JavaScript
const result = condition ? "yes" : "no";
```

```python
# Python - reversed syntax!
result = "yes" if condition else "no"
```

### Walrus Operator (Python 3.8+)

**Assignment in expressions:**

```python
# Without walrus
data = fetch_data()
if data:
    process(data)

# With walrus operator
if (data := fetch_data()):
    process(data)

# Useful in loops
while (line := file.readline()):
    print(line)
```

---

## Control Flow

### If/Else Statements

```javascript
// JavaScript
if (x > 10) {
    console.log("big");
} else if (x > 5) {
    console.log("medium");
} else {
    console.log("small");
}
```

```python
# Python - No parentheses, no braces, use colons & indentation!
if x > 10:
    print("big")
elif x > 5:  # Note: elif, not else if
    print("medium")
else:
    print("small")
```

**Critical:** Python uses **indentation** for blocks (no `{}`)

### Loops

#### For Loops

```javascript
// JavaScript
for (let i = 0; i < 5; i++) {
    console.log(i);
}

// For...of (arrays)
for (const item of items) {
    console.log(item);
}

// For...in (objects)
for (const key in obj) {
    console.log(key, obj[key]);
}
```

```python
# Python - range() for numeric iteration
for i in range(5):  # 0 to 4
    print(i)

for i in range(2, 10):  # 2 to 9
    print(i)

for i in range(0, 10, 2):  # 0, 2, 4, 6, 8
    print(i)

# For...in (lists)
for item in items:
    print(item)

# For...in with index
for i, item in enumerate(items):
    print(i, item)

# For...in (dictionaries)
for key in obj:
    print(key, obj[key])

# Better dictionary iteration
for key, value in obj.items():
    print(key, value)
```

#### While Loops

```javascript
// JavaScript
let i = 0;
while (i < 5) {
    console.log(i);
    i++;
}
```

```python
# Python
i = 0
while i < 5:
    print(i)
    i += 1
```

#### Loop Control

```javascript
// JavaScript
for (let i = 0; i < 10; i++) {
    if (i === 3) continue;
    if (i === 7) break;
    console.log(i);
}
```

```python
# Python - same keywords
for i in range(10):
    if i == 3:
        continue
    if i == 7:
        break
    print(i)
```

#### For...Else (Python-Specific!)

```python
# Else block runs if loop completes without break
for i in range(5):
    if i == 10:
        break
else:
    print("Loop completed normally")  # This runs!

# Useful for search
for user in users:
    if user.id == target_id:
        print(f"Found: {user.name}")
        break
else:
    print("User not found")  # Runs if not found
```

### Match Statement (Python 3.10+)

**Like switch/case, but much more powerful:**

```javascript
// JavaScript
switch (status) {
    case 200:
        console.log("OK");
        break;
    case 404:
        console.log("Not Found");
        break;
    default:
        console.log("Error");
}
```

```python
# Python match (structural pattern matching)
match status:
    case 200:
        print("OK")
    case 404:
        print("Not Found")
    case _:  # Default case
        print("Error")

# Advanced: Pattern matching
match response:
    case {"status": 200, "data": data}:
        process(data)
    case {"status": 404}:
        print("Not found")
    case {"error": error_msg}:
        print(f"Error: {error_msg}")
    case _:
        print("Unknown response")

# Match with conditions (guard)
match point:
    case (x, y) if x == y:
        print("Diagonal")
    case (0, 0):
        print("Origin")
    case (x, 0):
        print(f"On X-axis at {x}")
    case (0, y):
        print(f"On Y-axis at {y}")
    case _:
        print(f"Point at ({x}, {y})")
```

---

## String Manipulation

### String Creation

```javascript
// JavaScript
const name = "Vasu";
const multiline = `
    This is
    multiline
`;
const template = `Hello, ${name}!`;
```

```python
# Python
name = "Vasu"
# Both ' and " work (convention: use ")
name = 'Vasu'

# Multiline strings
multiline = """
    This is
    multiline
"""
# Or with single quotes
multiline = '''
    This is
    multiline
'''

# f-strings (like template literals)
template = f"Hello, {name}!"

# Expressions in f-strings
result = f"2 + 2 = {2 + 2}"  # "2 + 2 = 4"
formatted = f"{name.upper()}"  # "VASU"
```

### Advanced f-Strings

```python
# Formatting numbers
price = 19.99
print(f"Price: ${price:.2f}")  # "Price: $19.99"

# Padding
num = 5
print(f"{num:03d}")  # "005"

# Alignment
name = "Vasu"
print(f"{name:<10}")  # "Vasu      " (left)
print(f"{name:>10}")  # "      Vasu" (right)
print(f"{name:^10}")  # "   Vasu   " (center)

# Debug f-strings (Python 3.8+)
x = 10
print(f"{x=}")  # "x=10"
print(f"{x*2=}")  # "x*2=20"
```

### String Methods

```javascript
// JavaScript
const str = "Hello World";
str.toLowerCase()      // "hello world"
str.toUpperCase()      // "HELLO WORLD"
str.trim()             // No leading/trailing spaces
str.split(" ")         // ["Hello", "World"]
str.replace("Hello", "Hi")  // "Hi World"
str.includes("World")  // true
str.startsWith("Hel")  // true
str.endsWith("rld")    // true
```

```python
# Python
str = "Hello World"
str.lower()            # "hello world"
str.upper()            # "HELLO WORLD"
str.strip()            # No leading/trailing spaces
str.split(" ")         # ["Hello", "World"]
str.replace("Hello", "Hi")  # "Hi World"
"World" in str         # True (different syntax!)
str.startswith("Hel")  # True
str.endswith("rld")    # True

# Additional useful methods
str.capitalize()       # "Hello world"
str.title()            # "Hello World"
str.swapcase()         # "hELLO wORLD"
str.count("l")         # 3
str.find("World")      # 6 (index, -1 if not found)
str.index("World")     # 6 (raises exception if not found)
```

### String Joining

```javascript
// JavaScript
const parts = ["Hello", "World"];
parts.join(" ");  // "Hello World"
```

```python
# Python - reversed syntax!
parts = ["Hello", "World"]
" ".join(parts)  # "Hello World"

# Common patterns
",".join(["a", "b", "c"])  # "a,b,c"
"".join(["H", "i"])        # "Hi"
```

---

## Truthiness & Equality

### Falsy Values

```javascript
// JavaScript falsy values
false, 0, -0, 0n, "", null, undefined, NaN
```

```python
# Python falsy values
False, None, 0, 0.0, "", [], {}, set(), ()

# Examples
if []:
    print("Never runs")

if not []:
    print("This runs")  # Empty list is falsy

if {"key": "value"}:
    print("This runs")  # Non-empty dict is truthy
```

### Checking for None

```javascript
// JavaScript
if (value === null) {}
if (value === undefined) {}
if (value == null) {}  // Checks both null and undefined
```

```python
# Python
if value is None:
    pass

# ❌ Don't do this
if value == None:  # Works but not idiomatic

# Check for None or empty
if not value:  # None, 0, "", [], etc.
    pass

# Check specifically for None
if value is None:
    pass
```

### Truthiness Tricks

```python
# Default values
name = user_input or "Anonymous"  # If user_input is falsy, use "Anonymous"

# But careful with 0!
count = user_count or 10  # If user_count is 0, this gives 10! (Bug!)

# Better: Use None check
count = user_count if user_count is not None else 10

# Or use walrus + or
count = (user_count if user_count is not None else None) or 10

# Best: Explicit None check
if user_count is not None:
    count = user_count
else:
    count = 10
```

---

## Scope & Namespaces

### Variable Scope

```javascript
// JavaScript
let global = "global";

function outer() {
    let outerVar = "outer";

    function inner() {
        let innerVar = "inner";
        console.log(global);     // ✅
        console.log(outerVar);   // ✅
        console.log(innerVar);   // ✅
    }
}
```

```python
# Python
global_var = "global"

def outer():
    outer_var = "outer"

    def inner():
        inner_var = "inner"
        print(global_var)   # ✅ Can read
        print(outer_var)    # ✅ Can read
        print(inner_var)    # ✅ Can read
```

### Modifying Outer Scope Variables

```javascript
// JavaScript
let count = 0;

function increment() {
    count++;  // ✅ Works
}
```

```python
# Python - requires 'global' keyword
count = 0

def increment():
    count += 1  # ❌ UnboundLocalError!

# ✅ Correct: Use global keyword
count = 0

def increment():
    global count
    count += 1

# For nested functions, use 'nonlocal'
def outer():
    count = 0

    def inner():
        nonlocal count  # Access outer function's variable
        count += 1

    inner()
    print(count)  # 1
```

**Best Practice:** Avoid global variables. Use classes or return values instead.

```python
# ❌ Avoid
count = 0

def increment():
    global count
    count += 1

# ✅ Better
class Counter:
    def __init__(self):
        self.count = 0

    def increment(self):
        self.count += 1

# ✅ Or functional approach
def increment(count):
    return count + 1

count = increment(count)
```

---

## Import System

### Imports

```javascript
// JavaScript
import { something } from './module';
import * as utils from './utils';
import defaultExport from './module';
const module = require('./module');  // CommonJS
```

```python
# Python
from module import something
import utils  # Import entire module
from module import *  # Import all (avoid!)
import module as mod  # Aliasing

# Standard library
import os
import sys
from pathlib import Path
from typing import List, Dict

# Third-party
import requests
from fastapi import FastAPI
```

### Module Structure

```javascript
// JavaScript - module.js
export const PI = 3.14;
export function greet(name) {
    return `Hello, ${name}`;
}
export default class User {}
```

```python
# Python - module.py
PI = 3.14

def greet(name: str) -> str:
    return f"Hello, {name}"

class User:
    pass

# No default exports in Python!
# Instead, expose via __all__
__all__ = ["PI", "greet", "User"]
```

### Import Patterns

```python
# ✅ Specific imports (preferred)
from typing import List, Dict, Optional

# ✅ Import module
import json
data = json.loads('{}')

# ✅ Alias long names
import pandas as pd
import numpy as np

# ❌ Avoid wildcard imports (except in REPL)
from module import *  # Hard to track what's imported

# ✅ Relative imports (in packages)
from . import sibling_module
from .. import parent_module
from ..sibling_package import something
```

---

## Summary

### Quick Reference Card

| Feature | JavaScript | Python |
|---------|-----------|--------|
| Variables | `const`, `let` | No keyword |
| Booleans | `true`, `false`, `null` | `True`, `False`, `None` |
| Equality | `===` | `==` (always strict) |
| Identity | `===` (for objects) | `is` |
| Logic | `&&`, `\|\|`, `!` | `and`, `or`, `not` |
| Ternary | `x ? y : z` | `y if x else z` |
| Blocks | `{ }` | Indentation (4 spaces) |
| Comments | `//` and `/* */` | `#` and `"""docstrings"""` |
| String Format | `` `Hello ${name}` `` | `f"Hello {name}"` |
| Increment | `x++` | `x += 1` |
| Floor Division | `Math.floor(x/y)` | `x // y` |
| For Loop | `for (let i=0; i<n; i++)` | `for i in range(n):` |
| Switch | `switch/case` | `match/case` (3.10+) |

### Critical Gotchas for JS Developers

1. **Indentation matters** - No `{}` for blocks
2. **No `++` or `--`** - Use `+= 1` and `-= 1`
3. **`True`, `False`, `None`** - Capitalized
4. **No `undefined`** - Only `None`
5. **`==` is strict** - No type coercion
6. **Use `is` for `None`** - Not `==`
7. **`and`/`or`/`not`** - Not `&&`/`||`/`!`
8. **Reversed ternary** - `y if x else z`
9. **`elif`** - Not `else if`
10. **`range()` excludes end** - `range(5)` gives 0-4

---

## Practice Exercises

### Exercise 1: Convert JavaScript to Python

```javascript
// Convert this JavaScript to Python
const users = ['Alice', 'Bob', 'Charlie'];
for (let i = 0; i < users.length; i++) {
    if (users[i].startsWith('A')) {
        console.log(`Found: ${users[i]}`);
        break;
    }
}
```

<details>
<summary>Solution</summary>

```python
users = ['Alice', 'Bob', 'Charlie']
for i in range(len(users)):
    if users[i].startswith('A'):
        print(f"Found: {users[i]}")
        break

# Or better (more Pythonic):
for user in users:
    if user.startswith('A'):
        print(f"Found: {user}")
        break
```
</details>

### Exercise 2: Fix the Bug

```python
# What's wrong with this code?
count = 0

def increment():
    count += 1
    return count

print(increment())  # Error!
```

<details>
<summary>Solution</summary>

```python
# Need 'global' keyword
count = 0

def increment():
    global count
    count += 1
    return count

# Better: Don't use globals
def increment(count):
    return count + 1

count = 0
count = increment(count)
```
</details>

---

**Next Module:** [Data Structures & Collections](./03-data-structures.md)
