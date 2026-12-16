# Module 02: Python Fundamentals for JavaScript Developers

> **Goal**: Master Python syntax and execution model by leveraging your JavaScript expertise. Focus on differences that matter for AI work.

## Table of Contents
1. [Syntax Quick Start](#syntax-quick-start)
2. [Variables & Types](#variables--types)
3. [Functions](#functions)
4. [Scope & Closures](#scope--closures)
5. [Execution Model](#execution-model)
6. [Classes & OOP](#classes--oop)
7. [Imports & Modules](#imports--modules)
8. [Error Handling](#error-handling)
9. [File I/O](#file-io)
10. [Async in Python](#async-in-python)

---

## Syntax Quick Start

### The JavaScript You Know

```javascript
// Variables
const name = "John";
let age = 30;
var old = true;  // Don't use var

// Functions
function greet(name = "World") {
    return `Hello, ${name}!`;
}

// Arrow functions
const add = (a, b) => a + b;

// Objects
const user = {
    name: "John",
    age: 30
};

// Arrays
const numbers = [1, 2, 3, 4, 5];

// Control flow
if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

// Loops
for (let i = 0; i < 10; i++) {
    console.log(i);
}

numbers.forEach(n => console.log(n));
```

### The Python Equivalent

```python
# Variables (no const/let/var - just names)
name = "John"
age = 30
old = True  # Note: Capital T

# Functions
def greet(name="World"):
    return f"Hello, {name}!"

# Lambda (like arrow functions, but limited)
add = lambda a, b: a + b

# Dictionaries (like objects)
user = {
    "name": "John",
    "age": 30
}

# Lists (like arrays)
numbers = [1, 2, 3, 4, 5]

# Control flow (NOTE: indentation matters!)
if age >= 18:
    print("Adult")
else:
    print("Minor")

# Loops
for i in range(10):
    print(i)

for n in numbers:
    print(n)
```

### Key Differences at a Glance

| Feature | JavaScript | Python |
|---------|-----------|--------|
| Variables | `const`/`let`/`var` | Just use the name |
| Blocks | `{ }` | Indentation (4 spaces) |
| Semicolons | Optional (but use them) | Not used |
| Comments | `//` or `/* */` | `#` or `"""..."""` |
| Booleans | `true`/`false` | `True`/`False` |
| Null | `null`, `undefined` | `None` |
| Print | `console.log()` | `print()` |
| Equality | `===` (use this) | `==` (just this) |
| String templates | `` `hello ${name}` `` | `f"hello {name}"` |

---

## Variables & Types

### JavaScript: Explicit Declarations

```javascript
const PI = 3.14;        // Immutable binding
let counter = 0;        // Mutable
var legacy = true;      // Function-scoped (avoid)

// TypeScript types
const name: string = "John";
const age: number = 30;
const active: boolean = true;
```

### Python: Dynamic but Type-Hintable

```python
# No const/let - just assign
PI = 3.14        # Convention: UPPERCASE for constants
counter = 0      # Can reassign
legacy = True

# Type hints (optional, like TypeScript)
name: str = "John"
age: int = 30
active: bool = True

# Type hints for functions
def add(a: int, b: int) -> int:
    return a + b
```

### Type System Comparison

```javascript
// JavaScript types
typeof "hello"          // "string"
typeof 42               // "number"
typeof true             // "boolean"
typeof undefined        // "undefined"
typeof null             // "object" (historical bug!)
typeof [1, 2, 3]        // "object"
typeof {key: "value"}   // "object"
typeof function() {}    // "function"
```

```python
# Python types
type("hello")           # <class 'str'>
type(42)                # <class 'int'>
type(3.14)              # <class 'float'> (no "number")
type(True)              # <class 'bool'>
type(None)              # <class 'NoneType'>
type([1, 2, 3])         # <class 'list'>
type({"key": "value"})  # <class 'dict'>
type(lambda: None)      # <class 'function'>

# Check types
isinstance("hello", str)        # True
isinstance(42, (int, float))    # True (can check multiple)
```

### Python Types You'll Use in AI

```python
# Numbers
integer = 42                    # int (unlimited precision!)
floating = 3.14                 # float (64-bit by default)
scientific = 1.5e-10           # float with scientific notation
complex_num = 3 + 4j           # complex numbers (used in signal processing)

# Strings
single = 'hello'
double = "world"
multiline = """
    This is a
    multiline string
"""
formatted = f"Value: {integer}"  # f-strings (like template literals)

# None (like null)
result = None

# Booleans
is_active = True
is_deleted = False

# Type conversions
int("42")          # 42
float("3.14")      # 3.14
str(42)            # "42"
bool(1)            # True
bool(0)            # False
bool([])           # False (empty collections are falsy)
bool([1])          # True
```

### Truthy/Falsy (Important Differences!)

```javascript
// JavaScript falsy values
false, 0, -0, 0n, "", null, undefined, NaN

// Examples
if ([]) { }        // TRUE (arrays are truthy)
if ({}) { }        // TRUE (objects are truthy)
```

```python
# Python falsy values
False, None, 0, 0.0, 0j, "", [], {}, set()

# Examples
if []:             # FALSE (empty lists are falsy!)
    pass

if {}:             # FALSE (empty dicts are falsy!)
    pass

if [1]:            # TRUE (non-empty collections are truthy)
    pass

# AI-relevant: checking if data exists
data = load_data()
if data:           # Pythonic way to check
    process(data)
```

---

## Functions

### JavaScript: Multiple Styles

```javascript
// Function declaration
function add(a, b) {
    return a + b;
}

// Function expression
const add = function(a, b) {
    return a + b;
};

// Arrow function
const add = (a, b) => a + b;
const greet = name => `Hello, ${name}`;

// Default parameters
function greet(name = "World") {
    return `Hello, ${name}`;
}

// Rest parameters
function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
}

// Destructuring
function configure({host, port, ssl = true}) {
    // ...
}
```

### Python: Consistent Syntax

```python
# Standard function (only way)
def add(a, b):
    return a + b

# Lambda (limited - single expression only)
add = lambda a, b: a + b
greet = lambda name: f"Hello, {name}"

# Default parameters
def greet(name="World"):
    return f"Hello, {name}"

# *args (like rest parameters)
def sum_all(*numbers):
    return sum(numbers)

# **kwargs (keyword arguments)
def configure(host, port, ssl=True):
    pass

# Calling with unpacking
numbers = [1, 2, 3]
print(*numbers)        # Like ...numbers in JS
options = {"host": "localhost", "port": 8000}
configure(**options)   # Like {...options} in JS

# Type hints
def add(a: int, b: int) -> int:
    return a + b
```

### Function Features for AI

```python
# Multiple return values (actually returns tuple)
def train_test_split(data):
    split_point = int(len(data) * 0.8)
    return data[:split_point], data[split_point:]

train, test = train_test_split(dataset)  # Unpacking

# Keyword-only arguments (common in AI libraries)
def train_model(data, *, epochs=10, learning_rate=0.001):
    """epochs and learning_rate MUST be called by name"""
    pass

# train_model(data, 100, 0.01)          # ERROR!
train_model(data, epochs=100, learning_rate=0.01)  # Correct

# Why: Makes API calls clearer
# PyTorch does this extensively:
# model = nn.Linear(in_features=10, out_features=5)
```

### Docstrings (Like JSDoc but built-in)

```python
def train_model(data, epochs=10):
    """
    Train a machine learning model.

    Args:
        data: Training dataset (numpy array or torch.Tensor)
        epochs: Number of training iterations (default: 10)

    Returns:
        Trained model object

    Raises:
        ValueError: If data is empty

    Example:
        >>> model = train_model(X_train, epochs=100)
        >>> predictions = model.predict(X_test)
    """
    if len(data) == 0:
        raise ValueError("Data cannot be empty")

    # Training code...
    return model
```

---

## Scope & Closures

### JavaScript: Lexical Scope with Quirks

```javascript
// Block scope with let/const
if (true) {
    let x = 10;
    const y = 20;
}
// x and y not accessible here

// Function scope
function outer() {
    let count = 0;

    function inner() {
        count++;  // Closure
        return count;
    }

    return inner;
}

const counter = outer();
counter();  // 1
counter();  // 2
```

### Python: Function Scope Only

```python
# NO block scope! (common gotcha)
if True:
    x = 10
    y = 20

print(x)  # 10 - still accessible! (unlike JS let)

# Function scope
def outer():
    count = 0

    def inner():
        nonlocal count  # Must declare to modify outer variable!
        count += 1
        return count

    return inner

counter = outer()
counter()  # 1
counter()  # 2

# Without nonlocal (ERROR)
def outer_bad():
    count = 0

    def inner():
        count += 1  # UnboundLocalError!
        return count

    return inner
```

### Global vs Nonlocal (Gotcha for JS Devs)

```python
count = 0  # Global

def increment_bad():
    count += 1  # ERROR: UnboundLocalError

def increment_read():
    print(count)  # OK: Just reading

def increment_good():
    global count  # Must declare to modify global
    count += 1

# For AI: Usually use class attributes instead of globals
class Model:
    def __init__(self):
        self.epoch = 0  # Instance attribute

    def train_step(self):
        self.epoch += 1  # Can modify freely
```

---

## Execution Model

### JavaScript: Event Loop

```javascript
// Non-blocking by default
console.log("Start");

setTimeout(() => {
    console.log("Async");
}, 0);

console.log("End");
// Output: Start, End, Async

// Promises are async
fetch("https://api.example.com/data")
    .then(res => res.json())
    .then(data => console.log(data));

console.log("Request sent");  // Logs immediately
```

### Python: Synchronous by Default

```python
import time

# Blocking by default
print("Start")

time.sleep(1)  # BLOCKS for 1 second

print("End")
# Output: Start (1s delay) End

# Requests are blocking
import requests
print("Before request")
response = requests.get("https://api.example.com/data")
print("After request")  # Only logs after response received
```

### Why This Matters for AI

```python
# AI operations are SYNCHRONOUS and CPU/GPU-bound
import numpy as np

# This blocks until computation is done
result = np.dot(large_matrix_a, large_matrix_b)  # May take seconds

# PyTorch training loop (synchronous)
for epoch in range(epochs):
    for batch in dataloader:
        loss = model(batch)        # Blocks
        loss.backward()            # Blocks
        optimizer.step()           # Blocks
        # Next iteration waits for this to finish

# This is GOOD for AI:
# - Predictable execution order
# - Easy to debug
# - No race conditions
# - GPU operations are already parallelized

# Use async ONLY for I/O:
# - Loading data from disk/network
# - API requests to AI services
# - Concurrent inference requests
```

---

## Classes & OOP

### JavaScript: Modern Class Syntax

```javascript
class Model {
    constructor(name) {
        this.name = name;
        this._weights = [];  // Convention: _ prefix for private
    }

    train(data) {
        // Training logic
        return `Training ${this.name}`;
    }

    static fromConfig(config) {
        return new Model(config.name);
    }
}

// Inheritance
class NeuralNetwork extends Model {
    constructor(name, layers) {
        super(name);
        this.layers = layers;
    }

    train(data) {
        super.train(data);
        // Additional logic
    }
}

const model = new Model("MyModel");
```

### Python: Similar but Different

```python
class Model:
    def __init__(self, name):
        """Constructor (note: def __init__, not constructor)"""
        self.name = name
        self._weights = []  # Convention: _ prefix for "private"

    def train(self, data):
        """Regular method (self is explicit!)"""
        return f"Training {self.name}"

    @staticmethod
    def from_config(config):
        """Static method (no self)"""
        return Model(config["name"])

    @classmethod
    def create_default(cls):
        """Class method (gets class, not instance)"""
        return cls("DefaultModel")

# Inheritance
class NeuralNetwork(Model):
    def __init__(self, name, layers):
        super().__init__(name)  # Call parent constructor
        self.layers = layers

    def train(self, data):
        super().train(data)
        # Additional logic

model = Model("MyModel")  # No "new" keyword!
```

### Key Differences

| JavaScript | Python |
|-----------|--------|
| `constructor()` | `__init__()` |
| `this.property` | `self.property` |
| `new Model()` | `Model()` (no new) |
| `super.method()` | `super().method()` |
| `static method() {}` | `@staticmethod` |
| Private with `#` (new) | Convention with `_` |

### AI Model Class Pattern

```python
import torch.nn as nn

class ImageClassifier(nn.Module):  # Inherit from PyTorch
    def __init__(self, num_classes=10):
        super().__init__()  # MUST call parent init
        self.conv1 = nn.Conv2d(3, 64, kernel_size=3)
        self.conv2 = nn.Conv2d(64, 128, kernel_size=3)
        self.fc = nn.Linear(128, num_classes)

    def forward(self, x):
        """Called automatically: model(x)"""
        x = self.conv1(x)
        x = self.conv2(x)
        x = self.fc(x)
        return x

# Usage
model = ImageClassifier(num_classes=10)
output = model(input_image)  # Calls forward() automatically!
```

---

## Imports & Modules

### JavaScript: ES6 Modules

```javascript
// math.js
export function add(a, b) {
    return a + b;
}

export const PI = 3.14;

export default class Calculator {
    // ...
}

// main.js
import Calculator, { add, PI } from './math.js';
import * as math from './math.js';
import { add as sum } from './math.js';  // Rename
```

### Python: Import System

```python
# math_utils.py
def add(a, b):
    return a + b

PI = 3.14

class Calculator:
    pass

# main.py
from math_utils import add, PI
from math_utils import Calculator
from math_utils import add as sum  # Rename
import math_utils  # Import whole module
import math_utils as mu  # Alias

# Access imported items
result = add(1, 2)
result = math_utils.add(1, 2)
result = mu.add(1, 2)
```

### AI Import Patterns

```python
# Standard aliases (everyone uses these!)
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import torch
import torch.nn as nn
import torch.nn.functional as F
from torch.utils.data import DataLoader, Dataset

# Typical AI script imports
import numpy as np
import torch
import torch.nn as nn
from torch.utils.data import DataLoader
from sklearn.model_selection import train_test_split

# Usage
array = np.array([1, 2, 3])  # Always "np" not "numpy"
tensor = torch.tensor([1, 2, 3])
```

### Module Structure

```
my_project/
├── src/
│   └── myproject/
│       ├── __init__.py      # Makes it a package
│       ├── model.py
│       ├── train.py
│       └── utils/
│           ├── __init__.py
│           └── data.py
└── main.py
```

```python
# src/myproject/__init__.py
from myproject.model import MyModel
from myproject.train import train

__all__ = ["MyModel", "train"]
__version__ = "0.1.0"

# Now can import:
from myproject import MyModel, train
```

---

## Error Handling

### JavaScript: try/catch

```javascript
try {
    const data = JSON.parse(invalidJson);
} catch (error) {
    console.error(error.message);
} finally {
    cleanup();
}

// Throwing errors
throw new Error("Something went wrong");
throw new TypeError("Expected string");
```

### Python: try/except

```python
try:
    data = json.loads(invalid_json)
except ValueError as e:  # Specific exception
    print(f"Error: {e}")
except Exception as e:   # Catch all (avoid in production)
    print(f"Unexpected error: {e}")
else:                    # Runs if no exception
    print("Success!")
finally:                 # Always runs
    cleanup()

# Raising exceptions
raise Exception("Something went wrong")
raise TypeError("Expected string")
raise ValueError("Invalid value") from original_error  # Exception chaining
```

### Common Python Exceptions

```python
# AI-relevant exceptions
try:
    # Shape mismatch in ML
    result = model(wrong_shape_tensor)
except RuntimeError as e:
    print(f"PyTorch error: {e}")

try:
    # File not found
    data = np.load("missing_file.npy")
except FileNotFoundError:
    print("Data file not found")

try:
    # Division by zero in calculations
    normalized = values / sum(values)
except ZeroDivisionError:
    normalized = np.zeros_like(values)

try:
    # Index out of range
    item = dataset[10000]
except IndexError:
    print("Index out of range")

try:
    # Key not in dictionary
    value = config["missing_key"]
except KeyError:
    value = default_value
```

---

## File I/O

### JavaScript: fs module

```javascript
const fs = require('fs');

// Read file
const data = fs.readFileSync('data.txt', 'utf-8');
const json = JSON.parse(fs.readFileSync('data.json', 'utf-8'));

// Write file
fs.writeFileSync('output.txt', 'Hello, World!');

// Async
fs.readFile('data.txt', 'utf-8', (err, data) => {
    if (err) throw err;
    console.log(data);
});
```

### Python: Built-in functions

```python
# Read file
with open('data.txt', 'r') as f:
    data = f.read()

# Read JSON
import json
with open('data.json', 'r') as f:
    data = json.load(f)

# Write file
with open('output.txt', 'w') as f:
    f.write('Hello, World!')

# Write JSON
with open('output.json', 'w') as f:
    json.dump(data, f, indent=2)

# The 'with' statement ensures file is closed
# (like try-finally, but cleaner)
```

### AI Data Loading Patterns

```python
import numpy as np
import pandas as pd
import pickle

# NumPy arrays
data = np.load('dataset.npy')
np.save('output.npy', data)

# Pandas DataFrames
df = pd.read_csv('data.csv')
df.to_csv('output.csv', index=False)

# Pickle (Python objects)
with open('model.pkl', 'wb') as f:
    pickle.dump(model, f)

with open('model.pkl', 'rb') as f:
    model = pickle.load(f)

# PyTorch models
import torch
torch.save(model.state_dict(), 'model.pth')
model.load_state_dict(torch.load('model.pth'))
```

---

## Async in Python

### JavaScript: Async is Everywhere

```javascript
// Promises
fetch('https://api.example.com/data')
    .then(res => res.json())
    .then(data => console.log(data));

// Async/await
async function fetchData() {
    const res = await fetch('https://api.example.com/data');
    const data = await res.json();
    return data;
}

// Just works with Node.js event loop
```

### Python: Async is Opt-In

```python
import asyncio
import httpx  # Async HTTP library

# Define async function
async def fetch_data():
    async with httpx.AsyncClient() as client:
        response = await client.get('https://api.example.com/data')
        return response.json()

# Must explicitly run async code
asyncio.run(fetch_data())

# Or in async context
async def main():
    data1 = await fetch_data()
    data2 = await fetch_data()
    return data1, data2

asyncio.run(main())
```

### When to Use Async in AI

```python
# ❌ Don't use async for compute:
async def train_model(data):  # WRONG!
    for epoch in range(epochs):
        await model.train_step()  # Makes no sense

# ✅ Use async for I/O:
async def load_multiple_datasets():
    async with httpx.AsyncClient() as client:
        tasks = [
            client.get('https://api.example.com/data1'),
            client.get('https://api.example.com/data2'),
            client.get('https://api.example.com/data3'),
        ]
        responses = await asyncio.gather(*tasks)
        return [r.json() for r in responses]

# ✅ Use async for serving models (FastAPI):
from fastapi import FastAPI
app = FastAPI()

@app.post("/predict")
async def predict(data: dict):
    # I/O operations can be async
    input_data = await preprocess(data)

    # Model inference is sync (GPU-bound)
    result = model.predict(input_data)

    return {"prediction": result}
```

**Bottom line**: In AI, most of your code is synchronous. Use async only for I/O operations (loading data, API calls).

---

## Gotchas for JS Developers

### 1. Mutable Default Arguments

```python
# ❌ WRONG (common bug!)
def add_item(item, items=[]):
    items.append(item)
    return items

add_item(1)  # [1]
add_item(2)  # [1, 2] - WHAT?! Same list!

# ✅ Correct
def add_item(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items
```

### 2. Late Binding Closures

```python
# ❌ Unexpected behavior
funcs = [lambda: i for i in range(5)]
[f() for f in funcs]  # [4, 4, 4, 4, 4] - all 4!

# ✅ Fix with default argument
funcs = [lambda i=i: i for i in range(5)]
[f() for f in funcs]  # [0, 1, 2, 3, 4]
```

### 3. Integer Division

```python
# Python 3
10 / 3   # 3.333... (always float)
10 // 3  # 3 (integer division)

# In AI: be careful with shape calculations!
batch_size = 100
num_batches = len(dataset) // batch_size  # Use //
```

### 4. is vs ==

```python
a = [1, 2, 3]
b = [1, 2, 3]

a == b  # True (value equality)
a is b  # False (identity - different objects)

# Use 'is' only for None, True, False
if x is None:  # Correct
if x == None:  # Works but not Pythonic
```

---

## Summary: Key Differences

| Concept | JavaScript | Python |
|---------|-----------|--------|
| Syntax | Braces | Indentation |
| Variables | const/let | Just assign |
| Functions | Multiple styles | def keyword |
| Scope | Block + function | Function only |
| Execution | Async by default | Sync by default |
| This/Self | Implicit `this` | Explicit `self` |
| New | `new Class()` | `Class()` |
| Imports | ES6 modules | import statement |
| Errors | try/catch | try/except |
| Strings | Template literals | f-strings |

---

## Practice Exercises

### Exercise 1: FizzBuzz

```python
# Write FizzBuzz (classic interview question)
# Print numbers 1-100:
# - "Fizz" if divisible by 3
# - "Buzz" if divisible by 5
# - "FizzBuzz" if divisible by both
# - The number otherwise

# Your code here
```

<details>
<summary>Solution</summary>

```python
for i in range(1, 101):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)
```
</details>

### Exercise 2: Data Processing

```python
# Given a list of numbers, return a list of their squares
# Only include squares of even numbers

numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Your code here (try both loop and comprehension)
```

<details>
<summary>Solution</summary>

```python
# Method 1: Loop
result = []
for n in numbers:
    if n % 2 == 0:
        result.append(n ** 2)

# Method 2: List comprehension (Pythonic!)
result = [n ** 2 for n in numbers if n % 2 == 0]
```
</details>

### Exercise 3: File Processing

```python
# Read a CSV file, process it, and write results
# 1. Read numbers.csv (one number per line)
# 2. Calculate mean and standard deviation
# 3. Write results to stats.txt

# Your code here
```

<details>
<summary>Solution</summary>

```python
import statistics

# Read
with open('numbers.csv', 'r') as f:
    numbers = [float(line.strip()) for line in f]

# Process
mean = statistics.mean(numbers)
stdev = statistics.stdev(numbers)

# Write
with open('stats.txt', 'w') as f:
    f.write(f"Mean: {mean}\n")
    f.write(f"Std Dev: {stdev}\n")
```
</details>

---

## Next Steps

You now understand Python fundamentals through your JS knowledge. Next, we'll dive into **data structures** - lists, comprehensions, and generators - which are crucial for AI data processing.

**Ready?** Go to [Module 03: Data Structures Deep Dive](./03-data-structures-deep-dive.md)

**Need more practice?** Write a small Python script that:
1. Reads a JSON file
2. Processes the data (filter, transform)
3. Writes results to a new JSON file
4. Handles errors gracefully

This exercise covers 80% of what you'll do in Python!