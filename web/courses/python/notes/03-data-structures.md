# Module 3: Data Structures & Collections

## Introduction

Python's data structures are powerful and intuitive. This module covers lists, dictionaries, sets, tuples, and their advanced usage patterns including comprehensions.

## Table of Contents
1. [Lists (Arrays)](#lists-arrays)
2. [Dictionaries (Objects)](#dictionaries-objects)
3. [Sets](#sets)
4. [Tuples](#tuples)
5. [Comprehensions](#comprehensions)
6. [Advanced Collections](#advanced-collections)
7. [Type Hints for Collections](#type-hints-for-collections)

---

## Lists (Arrays)

### Basic Operations

```javascript
// JavaScript
const numbers = [1, 2, 3, 4, 5];
numbers.push(6);           // [1,2,3,4,5,6]
numbers.pop();             // [1,2,3,4,5]
numbers.unshift(0);        // [0,1,2,3,4,5]
numbers.shift();           // [1,2,3,4,5]
numbers.length;            // 5
numbers[0];                // 1
numbers.slice(1, 3);       // [2,3]
numbers.splice(1, 2);      // Modifies original
```

```python
# Python
numbers = [1, 2, 3, 4, 5]
numbers.append(6)          # [1,2,3,4,5,6]
numbers.pop()              # [1,2,3,4,5] - returns removed item
numbers.insert(0, 0)       # [0,1,2,3,4,5]
numbers.pop(0)             # [1,2,3,4,5] - remove at index
len(numbers)               # 5
numbers[0]                 # 1
numbers[1:3]               # [2,3] (slicing)
del numbers[1:3]           # Removes elements at index 1,2
```

### Slicing (Python Superpower)

```python
numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

# Basic slicing: list[start:end:step]
numbers[2:5]        # [2, 3, 4] - indices 2,3,4
numbers[:3]         # [0, 1, 2] - first 3
numbers[7:]         # [7, 8, 9] - from index 7
numbers[:]          # [0,1,2,3,4,5,6,7,8,9] - copy entire list

# Negative indices
numbers[-1]         # 9 - last element
numbers[-3:]        # [7, 8, 9] - last 3
numbers[:-2]        # [0,1,2,3,4,5,6,7] - all but last 2

# Step parameter
numbers[::2]        # [0, 2, 4, 6, 8] - every 2nd element
numbers[1::2]       # [1, 3, 5, 7, 9] - odd indices
numbers[::-1]       # [9,8,7,6,5,4,3,2,1,0] - reverse!

# Complex slicing
numbers[2:8:2]      # [2, 4, 6] - from 2 to 8, step 2
```

### List Methods

```python
numbers = [3, 1, 4, 1, 5, 9, 2, 6]

# Add elements
numbers.append(5)              # Add to end
numbers.extend([3, 5])         # Add multiple
numbers.insert(0, 0)           # Insert at index

# Remove elements
numbers.remove(5)              # Remove first occurrence
numbers.pop()                  # Remove & return last
numbers.pop(0)                 # Remove & return at index
numbers.clear()                # Remove all

# Find & count
numbers.index(4)               # 2 - first index of 4
numbers.count(1)               # 2 - count occurrences

# Sort & reverse
numbers.sort()                 # Sort in place
numbers.sort(reverse=True)     # Descending
numbers.reverse()              # Reverse in place

# Non-mutating alternatives
sorted_nums = sorted(numbers)           # Returns new sorted list
reversed_nums = list(reversed(numbers)) # Returns new reversed list
```

### List Comprehensions (Super Important!)

```javascript
// JavaScript
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(x => x * 2);
const evens = numbers.filter(x => x % 2 === 0);
const evenDoubled = numbers
    .filter(x => x % 2 === 0)
    .map(x => x * 2);
```

```python
# Python list comprehensions (more concise!)
numbers = [1, 2, 3, 4, 5]

# Map equivalent
doubled = [x * 2 for x in numbers]
# [2, 4, 6, 8, 10]

# Filter equivalent
evens = [x for x in numbers if x % 2 == 0]
# [2, 4]

# Filter + Map
even_doubled = [x * 2 for x in numbers if x % 2 == 0]
# [4, 8]

# Complex transformations
words = ["hello", "world", "python"]
upper_words = [w.upper() for w in words]
# ['HELLO', 'WORLD', 'PYTHON']

# Nested comprehensions
matrix = [[1, 2], [3, 4], [5, 6]]
flattened = [num for row in matrix for num in row]
# [1, 2, 3, 4, 5, 6]

# Conditional expressions
labels = ["even" if x % 2 == 0 else "odd" for x in range(5)]
# ['even', 'odd', 'even', 'odd', 'even']
```

### Advanced List Operations

```python
# Unpacking
first, *rest = [1, 2, 3, 4, 5]
# first = 1, rest = [2, 3, 4, 5]

first, *middle, last = [1, 2, 3, 4, 5]
# first = 1, middle = [2, 3, 4], last = 5

# Concatenation
list1 = [1, 2, 3]
list2 = [4, 5, 6]
combined = list1 + list2  # [1,2,3,4,5,6]

# Repetition
zeros = [0] * 5  # [0, 0, 0, 0, 0]

# Check membership
if 3 in [1, 2, 3, 4]:
    print("Found")

# Get all indices of value
def find_all_indices(lst, value):
    return [i for i, x in enumerate(lst) if x == value]

numbers = [1, 2, 3, 2, 4, 2]
find_all_indices(numbers, 2)  # [1, 3, 5]
```

---

## Dictionaries (Objects)

### Basic Operations

```javascript
// JavaScript
const user = {
    name: "Vasu",
    age: 25,
    "complex-key": "value"
};
user.name;                 // "Vasu"
user["age"];               // 25
user.email = "v@ex.com";   // Add property
delete user.age;           // Delete property
Object.keys(user);         // ["name", "complex-key", "email"]
Object.values(user);       // ["Vasu", "value", "v@ex.com"]
Object.entries(user);      // [["name", "Vasu"], ...]
```

```python
# Python
user = {
    "name": "Vasu",
    "age": 25,
    "complex-key": "value"
}
user["name"]               # "Vasu"
user.get("age")            # 25
user.get("missing", "default")  # "default"
user["email"] = "v@ex.com" # Add key
del user["age"]            # Delete key
user.pop("age", None)      # Delete & return (with default)
user.keys()                # dict_keys(['name', 'complex-key', ...])
user.values()              # dict_values(['Vasu', 'value', ...])
user.items()               # dict_items([('name', 'Vasu'), ...])
```

### Dictionary Methods

```python
user = {"name": "Vasu", "age": 25}

# Get with default
email = user.get("email", "no-email@example.com")

# Set default if key doesn't exist
user.setdefault("role", "user")  # Returns "user", adds if missing

# Update multiple keys
user.update({"age": 26, "city": "NYC"})
# Or with keyword args
user.update(age=26, city="NYC")

# Merge dictionaries (Python 3.9+)
defaults = {"theme": "dark", "lang": "en"}
settings = {"theme": "light"}
merged = defaults | settings  # {'theme': 'light', 'lang': 'en'}

# In-place merge
defaults |= settings

# Check key existence
if "name" in user:
    print("Has name")

# Delete with default
role = user.pop("role", "guest")

# Clear all
user.clear()
```

### Dictionary Comprehensions

```python
# Create dict from lists
keys = ["a", "b", "c"]
values = [1, 2, 3]
d = {k: v for k, v in zip(keys, values)}
# {'a': 1, 'b': 2, 'c': 3}

# Square numbers
squares = {x: x**2 for x in range(5)}
# {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}

# Filter dict
user = {"name": "Vasu", "age": 25, "role": "admin"}
filtered = {k: v for k, v in user.items() if k != "role"}
# {'name': 'Vasu', 'age': 25}

# Transform values
upper_user = {k: v.upper() if isinstance(v, str) else v
              for k, v in user.items()}

# Invert dictionary
original = {"a": 1, "b": 2, "c": 3}
inverted = {v: k for k, v in original.items()}
# {1: 'a', 2: 'b', 3: 'c'}
```

### Advanced Dictionary Patterns

```python
# Nested dictionary access
data = {
    "user": {
        "profile": {
            "name": "Vasu"
        }
    }
}

# ❌ Unsafe
name = data["user"]["profile"]["name"]  # KeyError if missing

# ✅ Safe chaining
name = data.get("user", {}).get("profile", {}).get("name", "Unknown")

# Default dictionary values
from collections import defaultdict

# Auto-create missing keys with default
word_counts = defaultdict(int)  # Default: 0
for word in ["apple", "banana", "apple"]:
    word_counts[word] += 1
# defaultdict(<class 'int'>, {'apple': 2, 'banana': 1})

# Group items
from collections import defaultdict

items = [
    {"type": "fruit", "name": "apple"},
    {"type": "fruit", "name": "banana"},
    {"type": "veg", "name": "carrot"}
]

grouped = defaultdict(list)
for item in items:
    grouped[item["type"]].append(item["name"])
# {'fruit': ['apple', 'banana'], 'veg': ['carrot']}

# Or with comprehension
from itertools import groupby

items_sorted = sorted(items, key=lambda x: x["type"])
grouped = {
    key: [item["name"] for item in group]
    for key, group in groupby(items_sorted, key=lambda x: x["type"])
}
```

---

## Sets

**Sets are unordered collections of unique elements.**

```javascript
// JavaScript - Set
const numbers = new Set([1, 2, 3, 2, 1]);
numbers.has(2);            // true
numbers.add(4);
numbers.delete(1);
numbers.size;              // 3
```

```python
# Python - set
numbers = {1, 2, 3, 2, 1}  # {1, 2, 3} - duplicates removed
numbers = set([1, 2, 3])   # Alternative syntax

# Operations
2 in numbers               # True
numbers.add(4)             # {1, 2, 3, 4}
numbers.remove(1)          # {2, 3, 4} - raises KeyError if missing
numbers.discard(10)        # No error if missing
len(numbers)               # 3

# Set operations (super useful!)
a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

# Union (combine)
a | b                      # {1, 2, 3, 4, 5, 6}
a.union(b)                 # Same

# Intersection (common elements)
a & b                      # {3, 4}
a.intersection(b)          # Same

# Difference (in a but not b)
a - b                      # {1, 2}
a.difference(b)            # Same

# Symmetric difference (in a or b but not both)
a ^ b                      # {1, 2, 5, 6}
a.symmetric_difference(b)  # Same

# Subset / Superset
{1, 2}.issubset({1, 2, 3})      # True
{1, 2, 3}.issuperset({1, 2})    # True
```

### Set Comprehensions

```python
# Create set
squares = {x**2 for x in range(10)}
# {0, 1, 4, 9, 16, 25, 36, 49, 64, 81}

# Remove duplicates from list
numbers = [1, 2, 2, 3, 3, 3, 4]
unique = {x for x in numbers}
# Or simply: unique = set(numbers)

# Filter unique even numbers
numbers = [1, 2, 2, 3, 4, 4, 5]
unique_evens = {x for x in numbers if x % 2 == 0}
# {2, 4}
```

### Practical Set Examples

```python
# Remove duplicates while preserving type
def unique(items):
    return list(set(items))  # Note: order not preserved

# Check for common elements
list1 = [1, 2, 3, 4]
list2 = [3, 4, 5, 6]
has_common = bool(set(list1) & set(list2))  # True

# Find unique elements across lists
all_unique = set(list1) ^ set(list2)  # {1, 2, 5, 6}

# Fast membership testing
# ✅ Fast: O(1)
allowed_users = {"alice", "bob", "charlie"}
if user in allowed_users:
    pass

# ❌ Slow: O(n)
allowed_users = ["alice", "bob", "charlie"]
if user in allowed_users:
    pass
```

---

## Tuples

**Tuples are immutable lists.**

```javascript
// JavaScript - No direct equivalent
// Use const arrays or Objects.freeze()
const point = Object.freeze([10, 20]);
```

```python
# Python - tuple
point = (10, 20)
point = 10, 20  # Parentheses optional

# Access
x, y = point  # Unpacking
point[0]      # 10

# ❌ Can't modify
point[0] = 15  # TypeError: tuples are immutable

# Single element tuple (note the comma!)
single = (42,)  # Comma required
not_tuple = (42)  # This is just an int!

# Named tuples (like mini classes)
from typing import NamedTuple

class Point(NamedTuple):
    x: int
    y: int

p = Point(10, 20)
p.x  # 10
p.y  # 20

# Or classic way
from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
p = Point(10, 20)
```

### When to Use Tuples

```python
# ✅ Return multiple values
def get_user():
    return "Vasu", 25, "admin"

name, age, role = get_user()

# ✅ Dictionary keys (lists can't be keys)
locations = {
    (40.7128, -74.0060): "New York",
    (51.5074, -0.1278): "London"
}

# ✅ Function arguments
def distance(point1: tuple[int, int], point2: tuple[int, int]):
    pass

# ✅ Immutable data
RGB_RED = (255, 0, 0)
RGB_GREEN = (0, 255, 0)
```

---

## Comprehensions

### All Types of Comprehensions

```python
# List comprehension
squares_list = [x**2 for x in range(5)]

# Set comprehension
squares_set = {x**2 for x in range(5)}

# Dict comprehension
squares_dict = {x: x**2 for x in range(5)}

# Generator expression (lazy evaluation)
squares_gen = (x**2 for x in range(5))
```

### Advanced Comprehension Patterns

```python
# Multiple conditions
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
result = [x for x in numbers if x % 2 == 0 if x > 5]
# [6, 8, 10]

# Multiple lists (Cartesian product)
colors = ["red", "blue"]
sizes = ["S", "M", "L"]
products = [f"{color}-{size}" for color in colors for size in sizes]
# ['red-S', 'red-M', 'red-L', 'blue-S', 'blue-M', 'blue-L']

# Nested list flattening
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flat = [num for row in matrix for num in row]
# [1, 2, 3, 4, 5, 6, 7, 8, 9]

# Conditional expression (ternary in comprehension)
numbers = [1, 2, 3, 4, 5]
labels = ["even" if x % 2 == 0 else "odd" for x in numbers]
# ['odd', 'even', 'odd', 'even', 'odd']

# Dictionary from two lists
keys = ["name", "age", "role"]
values = ["Vasu", 25, "admin"]
user = {k: v for k, v in zip(keys, values)}
# {'name': 'Vasu', 'age': 25, 'role': 'admin'}

# Filter None values
items = [1, None, 2, None, 3]
filtered = [x for x in items if x is not None]
# [1, 2, 3]
```

### When NOT to Use Comprehensions

```python
# ❌ Too complex - use regular loop
result = [
    complex_function(x, y, z)
    for x in range(10)
    if condition1(x)
    for y in range(10)
    if condition2(y)
    for z in range(10)
    if condition3(z)
]

# ✅ Better - explicit loop
result = []
for x in range(10):
    if not condition1(x):
        continue
    for y in range(10):
        if not condition2(y):
            continue
        for z in range(10):
            if condition3(z):
                result.append(complex_function(x, y, z))
```

---

## Advanced Collections

### defaultdict

```python
from collections import defaultdict

# Count occurrences
words = ["apple", "banana", "apple", "cherry", "banana"]
counts = defaultdict(int)
for word in words:
    counts[word] += 1
# defaultdict(<class 'int'>, {'apple': 2, 'banana': 2, 'cherry': 1})

# Group items
items = ["apple", "apricot", "banana", "blueberry"]
grouped = defaultdict(list)
for item in items:
    grouped[item[0]].append(item)
# {'a': ['apple', 'apricot'], 'b': ['banana', 'blueberry']}
```

### Counter

```python
from collections import Counter

# Count elements
words = ["apple", "banana", "apple", "cherry", "banana", "apple"]
counts = Counter(words)
# Counter({'apple': 3, 'banana': 2, 'cherry': 1})

# Most common
counts.most_common(2)  # [('apple', 3), ('banana', 2)]

# Math operations
c1 = Counter(["a", "b", "c"])
c2 = Counter(["b", "c", "d"])
c1 + c2  # Counter({'b': 2, 'c': 2, 'a': 1, 'd': 1})
c1 - c2  # Counter({'a': 1})
```

### deque (Double-ended queue)

```python
from collections import deque

# Efficient queue operations
queue = deque([1, 2, 3])
queue.append(4)       # Add to right: [1, 2, 3, 4]
queue.appendleft(0)   # Add to left: [0, 1, 2, 3, 4]
queue.pop()           # Remove from right: [0, 1, 2, 3]
queue.popleft()       # Remove from left: [1, 2, 3]

# Rotating
queue.rotate(1)       # [3, 1, 2]
queue.rotate(-1)      # [1, 2, 3]

# Max length (circular buffer)
recent = deque(maxlen=3)
for i in range(5):
    recent.append(i)  # Only keeps last 3: [2, 3, 4]
```

### ChainMap

```python
from collections import ChainMap

# Merge multiple dicts with priority
defaults = {"theme": "light", "lang": "en"}
user_prefs = {"theme": "dark"}
config = ChainMap(user_prefs, defaults)

config["theme"]  # "dark" (user_prefs wins)
config["lang"]   # "en" (from defaults)
```

---

## Type Hints for Collections

```python
from typing import List, Dict, Set, Tuple, Optional

# Basic types
numbers: list[int] = [1, 2, 3]
names: list[str] = ["Alice", "Bob"]

# Nested
matrix: list[list[int]] = [[1, 2], [3, 4]]

# Dictionary
user: dict[str, int | str] = {"name": "Vasu", "age": 25}

# Optional
maybe_name: str | None = None

# Multiple types
value: int | str | float = "hello"

# Tuple with specific types
point: tuple[int, int] = (10, 20)

# Variable-length tuple
numbers: tuple[int, ...] = (1, 2, 3, 4, 5)

# Function signatures
def process_users(users: list[dict[str, any]]) -> dict[str, int]:
    return {user["name"]: user["age"] for user in users}

# Complex nested types
from typing import Any

data: dict[str, list[dict[str, Any]]] = {
    "users": [
        {"name": "Alice", "age": 30},
        {"name": "Bob", "age": 25}
    ]
}
```

---

## Summary

### Collection Comparison

| JavaScript | Python | Mutable | Ordered | Duplicates |
|-----------|--------|---------|---------|------------|
| `Array` | `list` | ✅ | ✅ | ✅ |
| `Object` | `dict` | ✅ | ✅ (3.7+) | Keys: ❌ |
| `Set` | `set` | ✅ | ❌ | ❌ |
| - | `tuple` | ❌ | ✅ | ✅ |

### Performance Cheat Sheet

| Operation | List | Set | Dict |
|-----------|------|-----|------|
| Access by index | O(1) | N/A | N/A |
| Access by key | N/A | N/A | O(1) |
| Search | O(n) | O(1) | O(1) |
| Insert | O(1)* | O(1) | O(1) |
| Delete | O(n) | O(1) | O(1) |

*Amortized

### Best Practices

1. **Use list comprehensions** instead of map/filter when simple
2. **Use sets for membership testing** (much faster than lists)
3. **Use tuples for immutable data** (slightly faster, safer)
4. **Use dicts for key-value lookups** (O(1) access)
5. **Use defaultdict/Counter** for counting/grouping
6. **Type hint your collections** for better IDE support

---

## Practice Exercises

### Exercise 1: List Operations

```python
# Remove duplicates from list while preserving order
def remove_duplicates(items: list) -> list:
    # Your code here
    pass

# Test
assert remove_duplicates([1, 2, 2, 3, 1, 4]) == [1, 2, 3, 4]
```

<details>
<summary>Solution</summary>

```python
def remove_duplicates(items: list) -> list:
    seen = set()
    result = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result

# Or using dict (dicts preserve insertion order in Python 3.7+)
def remove_duplicates(items: list) -> list:
    return list(dict.fromkeys(items))
```
</details>

### Exercise 2: Dictionary Operations

```python
# Merge multiple dictionaries with priority (rightmost wins)
def merge_dicts(*dicts):
    # Your code here
    pass

# Test
d1 = {"a": 1, "b": 2}
d2 = {"b": 3, "c": 4}
d3 = {"c": 5, "d": 6}
assert merge_dicts(d1, d2, d3) == {"a": 1, "b": 3, "c": 5, "d": 6}
```

<details>
<summary>Solution</summary>

```python
def merge_dicts(*dicts):
    result = {}
    for d in dicts:
        result.update(d)
    return result

# Or Python 3.9+
def merge_dicts(*dicts):
    result = {}
    for d in dicts:
        result |= d
    return result

# Or using unpacking
def merge_dicts(*dicts):
    return {k: v for d in dicts for k, v in d.items()}
```
</details>

---

**Next Module:** [Functions & Decorators](./04-functions-decorators.md)
