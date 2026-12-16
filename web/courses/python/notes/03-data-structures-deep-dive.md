# Module 03: Data Structures Deep Dive for AI

> **Goal**: Master Python's data structures and list comprehensions - the foundation of data manipulation in AI/ML.

## Why This Matters for AI

In AI, you'll spend 80% of your time manipulating data:
- Reshaping arrays: `[1, 2, 3, 4]` → `[[1, 2], [3, 4]]`
- Filtering datasets: Keep only images with label "cat"
- Transforming features: Normalize pixel values from 0-255 to 0-1
- Creating batches: Group 32 samples for training

Python's data structures make this elegant and fast.

## Table of Contents
1. [Lists vs JS Arrays](#lists-vs-js-arrays)
2. [List Comprehensions](#list-comprehensions)
3. [Dictionaries vs JS Objects](#dictionaries-vs-js-objects)
4. [Tuples](#tuples)
5. [Sets](#sets)
6. [Generators](#generators)
7. [When to Use What](#when-to-use-what)

---

## Lists vs JS Arrays

### JavaScript Arrays

```javascript
const numbers = [1, 2, 3, 4, 5];

// Methods
numbers.push(6);                  // Add to end
numbers.pop();                    // Remove from end
numbers.shift();                  // Remove from start
numbers.unshift(0);               // Add to start
numbers[0];                       // Access by index

// Functional methods
numbers.map(x => x * 2);          // [2, 4, 6, 8, 10]
numbers.filter(x => x > 2);       // [3, 4, 5]
numbers.reduce((a, b) => a + b);  // 15
numbers.slice(1, 3);              // [2, 3]
```

### Python Lists

```python
numbers = [1, 2, 3, 4, 5]

# Methods
numbers.append(6)           # Add to end
numbers.pop()               # Remove from end
numbers.pop(0)              # Remove from start (inefficient!)
numbers.insert(0, 0)        # Add to start (inefficient!)
numbers[0]                  # Access by index

# Slicing (powerful!)
numbers[1:3]                # [2, 3] - like slice()
numbers[:2]                 # [1, 2] - first 2
numbers[2:]                 # [3, 4, 5] - from index 2
numbers[-1]                 # 5 - last element
numbers[-2:]                # [4, 5] - last 2
numbers[::2]                # [1, 3, 5] - every 2nd element
numbers[::-1]               # [5, 4, 3, 2, 1] - reverse!

# No built-in map/filter/reduce (use comprehensions instead!)
```

### List Operations Comparison

| Operation | JavaScript | Python |
|-----------|-----------|--------|
| Create | `[1, 2, 3]` | `[1, 2, 3]` |
| Length | `arr.length` | `len(arr)` |
| Add end | `push(x)` | `append(x)` |
| Remove end | `pop()` | `pop()` |
| Add start | `unshift(x)` | `insert(0, x)` (slow!) |
| Remove start | `shift()` | `pop(0)` (slow!) |
| Slice | `slice(1, 3)` | `[1:3]` |
| Reverse | `reverse()` | `reverse()` or `[::-1]` |
| Sort | `sort()` | `sort()` |
| Map | `map(fn)` | `[fn(x) for x in arr]` |
| Filter | `filter(fn)` | `[x for x in arr if fn(x)]` |
| Reduce | `reduce(fn)` | `functools.reduce(fn, arr)` |

### Python Slicing (Critical for AI)

```python
# Syntax: list[start:stop:step]
data = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

# Basic slicing
data[2:5]       # [2, 3, 4] - index 2 to 4 (stop is exclusive!)
data[5:]        # [5, 6, 7, 8, 9] - from 5 to end
data[:5]        # [0, 1, 2, 3, 4] - start to 5
data[:]         # [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] - copy!

# Negative indices
data[-1]        # 9 - last element
data[-3:]       # [7, 8, 9] - last 3
data[:-2]       # [0, 1, 2, 3, 4, 5, 6, 7] - all except last 2

# Step
data[::2]       # [0, 2, 4, 6, 8] - every 2nd
data[1::2]      # [1, 3, 5, 7, 9] - every 2nd starting from 1
data[::-1]      # [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] - reverse!
data[::3]       # [0, 3, 6, 9] - every 3rd

# AI use case: Train/test split
train_data = data[:80]   # First 80% for training
test_data = data[80:]    # Last 20% for testing
```

### List Methods for AI

```python
# Creating lists
zeros = [0] * 10              # [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
range_list = list(range(10))  # [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
combined = [1, 2] + [3, 4]    # [1, 2, 3, 4]
repeated = [1, 2] * 3         # [1, 2, 1, 2, 1, 2]

# Searching
data = [10, 20, 30, 40]
data.index(30)          # 2 - first index of 30
data.count(20)          # 1 - count occurrences
20 in data              # True - membership test

# Sorting
data = [3, 1, 4, 1, 5]
data.sort()             # [1, 1, 3, 4, 5] - sorts in place
sorted(data)            # Returns new sorted list
data.sort(reverse=True) # [5, 4, 3, 1, 1] - descending

# Sorting with key (common in AI)
students = [
    {"name": "Alice", "score": 85},
    {"name": "Bob", "score": 92},
    {"name": "Charlie", "score": 78}
]
sorted(students, key=lambda s: s["score"], reverse=True)
# [{"name": "Bob", "score": 92}, ...]
```

---

## List Comprehensions

### The Old Way (JavaScript)

```javascript
// Transform
const numbers = [1, 2, 3, 4, 5];
const squares = numbers.map(x => x ** 2);

// Filter
const evens = numbers.filter(x => x % 2 === 0);

// Transform + Filter
const evenSquares = numbers
    .filter(x => x % 2 === 0)
    .map(x => x ** 2);

// Nested
const matrix = [[1, 2], [3, 4]];
const flattened = matrix.flat();
```

### The Python Way (List Comprehensions)

```python
# Transform
numbers = [1, 2, 3, 4, 5]
squares = [x ** 2 for x in numbers]  # [1, 4, 9, 16, 25]

# Filter
evens = [x for x in numbers if x % 2 == 0]  # [2, 4]

# Transform + Filter (in one expression!)
even_squares = [x ** 2 for x in numbers if x % 2 == 0]  # [4, 16]

# Nested
matrix = [[1, 2], [3, 4]]
flattened = [x for row in matrix for x in row]  # [1, 2, 3, 4]
```

### Syntax Pattern

```python
# Basic: [expression for item in iterable]
[x * 2 for x in range(5)]  # [0, 2, 4, 6, 8]

# With condition: [expression for item in iterable if condition]
[x for x in range(10) if x % 2 == 0]  # [0, 2, 4, 6, 8]

# With if-else: [expr1 if condition else expr2 for item in iterable]
["even" if x % 2 == 0 else "odd" for x in range(5)]
# ['even', 'odd', 'even', 'odd', 'even']

# Nested: [expression for item1 in iterable1 for item2 in iterable2]
[(x, y) for x in [1, 2] for y in ['a', 'b']]
# [(1, 'a'), (1, 'b'), (2, 'a'), (2, 'b')]
```

### AI Examples

```python
# Normalize pixel values (0-255 → 0-1)
pixels = [120, 200, 50, 255, 0]
normalized = [p / 255.0 for p in pixels]
# [0.47, 0.78, 0.19, 1.0, 0.0]

# Filter dataset by label
dataset = [
    {"image": "img1.jpg", "label": "cat"},
    {"image": "img2.jpg", "label": "dog"},
    {"image": "img3.jpg", "label": "cat"},
]
cats_only = [item for item in dataset if item["label"] == "cat"]

# Create batches
data = list(range(100))
batch_size = 32
batches = [data[i:i+batch_size] for i in range(0, len(data), batch_size)]
# [[0, 1, ..., 31], [32, 33, ..., 63], [64, 65, ..., 95], [96, 97, 98, 99]]

# One-hot encoding
labels = [0, 1, 2, 0, 1]
num_classes = 3
one_hot = [[1 if i == label else 0 for i in range(num_classes)] for label in labels]
# [[1,0,0], [0,1,0], [0,0,1], [1,0,0], [0,1,0]]

# Create coordinate grid
coords = [(x, y) for x in range(3) for y in range(3)]
# [(0,0), (0,1), (0,2), (1,0), (1,1), (1,2), (2,0), (2,1), (2,2)]
```

### Dict and Set Comprehensions

```python
# Dictionary comprehension
numbers = [1, 2, 3, 4, 5]
squares_dict = {x: x**2 for x in numbers}
# {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}

# Invert dictionary
original = {"a": 1, "b": 2, "c": 3}
inverted = {v: k for k, v in original.items()}
# {1: 'a', 2: 'b', 3: 'c'}

# Set comprehension
unique_squares = {x**2 for x in [1, -1, 2, -2, 3]}
# {1, 4, 9}

# AI: Create label to index mapping
labels = ["cat", "dog", "bird", "fish"]
label_to_idx = {label: idx for idx, label in enumerate(labels)}
# {"cat": 0, "dog": 1, "bird": 2, "fish": 3}
```

---

## Dictionaries vs JS Objects

### JavaScript Objects

```javascript
const user = {
    name: "Alice",
    age: 30,
    active: true
};

// Access
user.name           // "Alice"
user["age"]         // 30

// Methods
Object.keys(user)   // ["name", "age", "active"]
Object.values(user) // ["Alice", 30, true]
Object.entries(user) // [["name", "Alice"], ...]

// Check key
"name" in user      // true
user.hasOwnProperty("name") // true
```

### Python Dictionaries

```python
user = {
    "name": "Alice",
    "age": 30,
    "active": True
}

# Access
user["name"]              # "Alice"
user.get("age")           # 30
user.get("missing", 0)    # 0 (default if key not found)

# Methods
user.keys()               # dict_keys(['name', 'age', 'active'])
user.values()             # dict_values(['Alice', 30, True])
user.items()              # dict_items([('name', 'Alice'), ...])

# Check key
"name" in user            # True

# Update
user["email"] = "alice@example.com"
user.update({"phone": "123-456"})

# Remove
del user["age"]
user.pop("name")          # Returns "Alice" and removes key
```

### AI Config Patterns

```python
# Model configuration
config = {
    "model_type": "resnet50",
    "num_classes": 10,
    "learning_rate": 0.001,
    "batch_size": 32,
    "epochs": 100,
    "optimizer": "adam",
    "device": "cuda"
}

# Access with defaults
lr = config.get("learning_rate", 0.01)
weight_decay = config.get("weight_decay", 0.0)  # Not in config, use default

# Hyperparameter grid search
param_grid = {
    "learning_rate": [0.001, 0.01, 0.1],
    "batch_size": [16, 32, 64],
    "dropout": [0.1, 0.3, 0.5]
}

# Generate all combinations (for grid search)
import itertools
combinations = [
    dict(zip(param_grid.keys(), values))
    for values in itertools.product(*param_grid.values())
]
# [{"learning_rate": 0.001, "batch_size": 16, "dropout": 0.1}, ...]

# Dataset metadata
dataset_info = {
    "train": {"size": 50000, "path": "train/"},
    "val": {"size": 10000, "path": "val/"},
    "test": {"size": 10000, "path": "test/"}
}
```

---

## Tuples

### What Are Tuples?

Tuples are **immutable lists** - you can't change them after creation.

```python
# Create tuple
point = (10, 20)
rgb = (255, 128, 0)
single = (42,)  # Note comma! (42) is not a tuple

# Access
point[0]        # 10
point[-1]       # 20

# Unpack
x, y = point    # x=10, y=20
r, g, b = rgb   # r=255, g=128, b=0

# Can't modify!
# point[0] = 15  # TypeError: 'tuple' object does not support item assignment
```

### Why Tuples? (When to Use)

```python
# 1. Return multiple values
def train_test_split(data, split=0.8):
    split_idx = int(len(data) * split)
    return data[:split_idx], data[split_idx:]

train, test = train_test_split(dataset)  # Clean unpacking

# 2. Dictionary keys (lists can't be keys!)
image_positions = {
    (0, 0): "top-left",
    (0, 1): "top-right",
    (1, 0): "bottom-left"
}

# 3. Data points (immutable coordinates)
points = [(0, 0), (1, 2), (3, 4), (5, 6)]
for x, y in points:
    print(f"Point: ({x}, {y})")

# 4. Function arguments
shape = (224, 224, 3)  # Image shape: height, width, channels
tensor = torch.zeros(*shape)  # Unpack tuple as arguments
```

### AI Use Cases

```python
# Model output shapes
batch_size = 32
num_classes = 10
output_shape = (batch_size, num_classes)  # (32, 10)

# Image dimensions
image_size = (256, 256)      # (height, width)
image_size_rgb = (256, 256, 3)  # (height, width, channels)

# Dataset splits
split_ratios = (0.7, 0.2, 0.1)  # train, val, test
train_ratio, val_ratio, test_ratio = split_ratios

# Coordinate pairs
bounding_boxes = [
    ((50, 50), (100, 100)),    # (top_left, bottom_right)
    ((150, 150), (200, 200))
]
```

---

## Sets

### JavaScript Set vs Python Set

```javascript
// JavaScript
const unique = new Set([1, 2, 3, 3, 4]);
unique.add(5);
unique.has(3);        // true
unique.size;          // 5

// Set operations (manual)
const a = new Set([1, 2, 3]);
const b = new Set([2, 3, 4]);
const union = new Set([...a, ...b]);  // {1, 2, 3, 4}
```

```python
# Python
unique = {1, 2, 3, 3, 4}  # {1, 2, 3, 4}
unique = set([1, 2, 3, 3, 4])  # Alternative syntax

unique.add(5)
3 in unique           # True
len(unique)           # 5

# Set operations (built-in!)
a = {1, 2, 3}
b = {2, 3, 4}

a | b                 # {1, 2, 3, 4} - union
a & b                 # {2, 3} - intersection
a - b                 # {1} - difference
a ^ b                 # {1, 4} - symmetric difference
```

### AI Use Cases

```python
# Remove duplicate labels
labels = [0, 1, 2, 1, 0, 3, 2, 1, 0]
unique_labels = set(labels)  # {0, 1, 2, 3}
num_classes = len(unique_labels)

# Check if datasets have overlapping files
train_files = {"img1.jpg", "img2.jpg", "img3.jpg"}
test_files = {"img3.jpg", "img4.jpg", "img5.jpg"}
overlap = train_files & test_files  # {"img3.jpg"} - BAD!

# Filter seen samples
seen_ids = set()
for batch in dataloader:
    for id in batch["ids"]:
        if id in seen_ids:  # O(1) lookup! Lists are O(n)
            continue
        seen_ids.add(id)
        process(id)

# Get missing labels
expected = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}
actual = {0, 1, 2, 3, 5, 7, 9}
missing = expected - actual  # {4, 6, 8}
```

---

## Generators

### JavaScript Generators

```javascript
function* numberGenerator() {
    yield 1;
    yield 2;
    yield 3;
}

const gen = numberGenerator();
gen.next().value;  // 1
gen.next().value;  // 2
```

### Python Generators

```python
# Generator function
def number_generator():
    yield 1
    yield 2
    yield 3

gen = number_generator()
next(gen)  # 1
next(gen)  # 2

# Generator expression (like list comprehension)
squares = (x**2 for x in range(10))  # Note: () not []
next(squares)  # 0
next(squares)  # 1
```

### Why Generators? Memory Efficiency!

```python
# List: Creates all 1 billion numbers in memory (CRASH!)
numbers = [x for x in range(1_000_000_000)]  # ~8GB RAM!

# Generator: Creates numbers on-demand (OK!)
numbers = (x for x in range(1_000_000_000))  # ~200 bytes

# Use in loop (numbers created as needed)
for n in numbers:
    if n > 100:
        break  # Only created 101 numbers, not 1 billion!
```

### AI Use Cases

```python
# 1. Data augmentation generator
def augment_images(images):
    for img in images:
        yield img                    # Original
        yield flip_horizontal(img)   # Flipped
        yield rotate(img, 15)        # Rotated
        yield adjust_brightness(img) # Brightness

# Process without loading all augmented images to memory
for augmented_img in augment_images(train_images):
    model.train_on(augmented_img)

# 2. Batch generator
def batch_generator(data, batch_size=32):
    for i in range(0, len(data), batch_size):
        yield data[i:i+batch_size]

for batch in batch_generator(large_dataset):
    loss = model.train_step(batch)

# 3. Infinite data stream (useful for training)
def infinite_data(dataset):
    while True:
        for item in dataset:
            yield item  # Loops forever

# 4. Read large files line by line
def read_large_file(filepath):
    with open(filepath, 'r') as f:
        for line in f:  # File itself is a generator!
            yield line.strip()

# Process billion-line file without loading all to memory
for line in read_large_file("huge_dataset.txt"):
    process(line)
```

---

## When to Use What

### Quick Reference

| Data Structure | Use When | Example |
|---------------|----------|---------|
| **List** `[1, 2, 3]` | Ordered collection, need to modify | Training samples, predictions |
| **Tuple** `(1, 2, 3)` | Immutable sequence, multiple returns | Image shapes, coordinates |
| **Dict** `{"a": 1}` | Key-value mapping | Config, label→index mapping |
| **Set** `{1, 2, 3}` | Unique items, membership tests | Unique labels, seen IDs |
| **Generator** `(x for x in ...)` | Large/infinite sequences | Large datasets, data streams |

### AI Workflow Example

```python
# Config (dict)
config = {
    "model": "resnet50",
    "epochs": 100,
    "batch_size": 32
}

# Load dataset (list of tuples)
dataset = [
    ("img1.jpg", 0),  # (image_path, label)
    ("img2.jpg", 1),
    ("img3.jpg", 0),
]

# Get unique labels (set)
labels = {label for _, label in dataset}
num_classes = len(labels)

# Create label mapping (dict)
label_to_idx = {label: idx for idx, label in enumerate(sorted(labels))}

# Split dataset (list slicing)
split_idx = int(len(dataset) * 0.8)
train_data = dataset[:split_idx]
test_data = dataset[split_idx:]

# Batch generator (generator)
def get_batches(data, batch_size):
    for i in range(0, len(data), batch_size):
        yield data[i:i+batch_size]

# Train loop
for epoch in range(config["epochs"]):
    for batch in get_batches(train_data, config["batch_size"]):
        # Process batch...
        pass
```

---

## Practice Exercises

### Exercise 1: Data Preprocessing

```python
# Given:
raw_data = [
    {"id": 1, "value": 100, "label": "A"},
    {"id": 2, "value": 200, "label": "B"},
    {"id": 3, "value": 150, "label": "A"},
    {"id": 4, "value": 300, "label": "C"},
    {"id": 5, "value": 250, "label": "B"},
]

# Tasks:
# 1. Extract all values into a list
# 2. Filter items with label "A"
# 3. Create dict mapping id → value
# 4. Get unique labels as a set
# 5. Normalize values to 0-1 range
```

<details>
<summary>Solution</summary>

```python
# 1. Extract values
values = [item["value"] for item in raw_data]
# [100, 200, 150, 300, 250]

# 2. Filter label "A"
label_a = [item for item in raw_data if item["label"] == "A"]
# [{"id": 1, ...}, {"id": 3, ...}]

# 3. id → value mapping
id_to_value = {item["id"]: item["value"] for item in raw_data}
# {1: 100, 2: 200, 3: 150, 4: 300, 5: 250}

# 4. Unique labels
unique_labels = {item["label"] for item in raw_data}
# {'A', 'B', 'C'}

# 5. Normalize
min_val = min(values)
max_val = max(values)
normalized = [(v - min_val) / (max_val - min_val) for v in values]
# [0.0, 0.5, 0.25, 1.0, 0.75]
```
</details>

### Exercise 2: Batch Creation

```python
# Create batches of size 3 from a dataset of 10 items
# Use both list comprehension and generator

data = list(range(10))  # [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
batch_size = 3

# Your code here
```

<details>
<summary>Solution</summary>

```python
# List comprehension (loads all batches to memory)
batches = [data[i:i+batch_size] for i in range(0, len(data), batch_size)]
# [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9]]

# Generator (creates batches on-demand)
def batch_generator(data, batch_size):
    for i in range(0, len(data), batch_size):
        yield data[i:i+batch_size]

for batch in batch_generator(data, batch_size):
    print(batch)
```
</details>

### Exercise 3: Data Splitting

```python
# Split dataset into train (70%), val (20%), test (10%)
# Return as tuple of three lists

dataset = list(range(100))

# Your code here
```

<details>
<summary>Solution</summary>

```python
def split_dataset(data, ratios=(0.7, 0.2, 0.1)):
    assert sum(ratios) == 1.0, "Ratios must sum to 1"

    n = len(data)
    train_end = int(n * ratios[0])
    val_end = train_end + int(n * ratios[1])

    train = data[:train_end]
    val = data[train_end:val_end]
    test = data[val_end:]

    return train, val, test

train, val, test = split_dataset(dataset)
print(len(train), len(val), len(test))  # 70, 20, 10
```
</details>

---

## Summary

### Key Takeaways

1. **Lists**: Use for ordered, mutable collections. Master slicing!
2. **List Comprehensions**: Replace `map`/`filter` with cleaner syntax
3. **Dicts**: Key-value mapping (configs, label mappings)
4. **Tuples**: Immutable sequences (shapes, coordinates, multiple returns)
5. **Sets**: Unique items, fast membership tests
6. **Generators**: Memory-efficient iteration over large data

### Comparison to JavaScript

| Python | JavaScript Equivalent |
|--------|----------------------|
| List comprehension | `.map()` + `.filter()` |
| Dict comprehension | `Object.fromEntries(arr.map(...))` |
| Generator | `function*` (less common) |
| Tuple unpacking | Destructuring `[a, b] = [1, 2]` |
| `x in list` | `list.includes(x)` |
| `len(list)` | `list.length` |

---

## Next Steps

You now understand Python's data structures. Next, we dive into **NumPy** - the absolute foundation of all Python AI. This is where things get serious.

**NumPy is to AI what arrays are to programming** - you cannot proceed without it.

**Ready for the critical module?** → [Module 04: NumPy Essentials](./04-numpy-essentials.md)

**Need more practice?** Try these:
1. Load a JSON file of data, filter and transform it using comprehensions
2. Create a batch generator for a dataset
3. Build a label→index mapping from a list of strings
4. Split a dataset into train/val/test using tuple unpacking

Once you're comfortable, **NumPy awaits**.