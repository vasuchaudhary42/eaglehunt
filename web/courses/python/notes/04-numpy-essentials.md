# Module 04: NumPy Essentials - The Foundation of AI

> **Critical**: This is THE most important module. NumPy is the foundation of PyTorch, TensorFlow, and all AI/ML in Python. Take your time here.

## Why NumPy Is Non-Negotiable

**Every AI library uses NumPy concepts:**
- PyTorch tensors = NumPy arrays + GPU + autograd
- TensorFlow tensors = NumPy arrays + distributed computing
- Pandas DataFrames = built on NumPy arrays
- Scikit-learn = operates on NumPy arrays
- Image libraries = return NumPy arrays

**If you don't understand NumPy, you cannot do AI in Python. Period.**

## What You'll Learn

1. Why arrays are 50-100x faster than Python lists
2. **Vectorization** - eliminating loops
3. **Broadcasting** - NumPy's superpower
4. **Shape thinking** - the AI engineer's mindset
5. Array operations that power all ML

**Time investment**: 12-15 hours. Don't rush this.

## Table of Contents
1. [Arrays vs Lists](#arrays-vs-lists)
2. [Creating Arrays](#creating-arrays)
3. [Array Indexing & Slicing](#array-indexing--slicing)
4. [Vectorization](#vectorization)
5. [Broadcasting](#broadcasting)
6. [Shape Manipulation](#shape-manipulation)
7. [Array Operations](#array-operations)
8. [Real AI Examples](#real-ai-examples)

---

## Arrays vs Lists

### JavaScript Arrays: One-Dimensional

```javascript
const numbers = [1, 2, 3, 4, 5];

// Operations require loops or methods
const doubled = numbers.map(x => x * 2);
const sum = numbers.reduce((a, b) => a + b);

// Multi-dimensional: arrays of arrays (awkward)
const matrix = [
    [1, 2, 3],
    [4, 5, 6]
];
matrix[0][1];  // 2
```

### Python Lists: Similar Limitations

```python
numbers = [1, 2, 3, 4, 5]

# Operations require loops or comprehensions
doubled = [x * 2 for x in numbers]
total = sum(numbers)

# Multi-dimensional: lists of lists (slow!)
matrix = [
    [1, 2, 3],
    [4, 5, 6]
]
matrix[0][1]  # 2

# Problem: Can't do matrix operations efficiently
# matrix * 2  # ERROR or wrong result
```

### NumPy Arrays: Built for Computation

```python
import numpy as np

numbers = np.array([1, 2, 3, 4, 5])

# Operations without loops!
doubled = numbers * 2          # [2, 4, 6, 8, 10]
total = np.sum(numbers)        # 15
mean = np.mean(numbers)        # 3.0

# Multi-dimensional: true matrices
matrix = np.array([
    [1, 2, 3],
    [4, 5, 6]
])
matrix[0, 1]  # 2 - note the comma!

# Matrix operations just work!
matrix * 2  # All elements multiplied
matrix + matrix  # Element-wise addition
matrix.T  # Transpose
```

### Performance Comparison

```python
import numpy as np
import time

# Python list
python_list = list(range(1_000_000))
start = time.time()
doubled_list = [x * 2 for x in python_list]
print(f"List: {time.time() - start:.3f}s")  # ~0.150s

# NumPy array
numpy_array = np.array(range(1_000_000))
start = time.time()
doubled_array = numpy_array * 2
print(f"NumPy: {time.time() - start:.3f}s")  # ~0.002s

# NumPy is 75x faster!
```

**Why NumPy is faster:**
1. Implemented in C (not Python)
2. Contiguous memory (cache-friendly)
3. Vectorized operations (no Python loops)
4. Can use SIMD instructions (CPU parallelism)

---

## Creating Arrays

### From Python Lists

```python
import numpy as np

# 1D array
arr = np.array([1, 2, 3, 4, 5])
print(arr.shape)  # (5,)
print(arr.dtype)  # int64

# 2D array (matrix)
matrix = np.array([
    [1, 2, 3],
    [4, 5, 6]
])
print(matrix.shape)  # (2, 3) - 2 rows, 3 columns

# 3D array (like RGB image)
image = np.array([
    [[255, 0, 0], [0, 255, 0]],      # Row 1: red, green
    [[0, 0, 255], [255, 255, 0]]     # Row 2: blue, yellow
])
print(image.shape)  # (2, 2, 3) - 2x2 pixels, 3 color channels
```

### Special Arrays

```python
# Zeros (common for initialization)
zeros = np.zeros(5)              # [0. 0. 0. 0. 0.]
zeros_matrix = np.zeros((3, 4))  # 3x4 matrix of zeros
print(zeros_matrix.shape)        # (3, 4)

# Ones
ones = np.ones(5)                # [1. 1. 1. 1. 1.]
ones_matrix = np.ones((2, 3))    # 2x3 matrix of ones

# Empty (uninitialized - fastest)
empty = np.empty((2, 2))         # Random values (whatever was in memory)

# Full (fill with specific value)
fives = np.full(5, 5)            # [5 5 5 5 5]
custom = np.full((2, 3), 7)      # 2x3 matrix filled with 7

# Range (like Python range)
arr = np.arange(10)              # [0 1 2 3 4 5 6 7 8 9]
arr = np.arange(5, 10)           # [5 6 7 8 9]
arr = np.arange(0, 1, 0.1)       # [0.  0.1 0.2 ... 0.9]

# Linspace (evenly spaced values)
arr = np.linspace(0, 1, 5)       # [0.   0.25 0.5  0.75 1.  ]
arr = np.linspace(0, 10, 11)     # [0. 1. 2. ... 10.]

# Identity matrix (diagonal ones)
identity = np.eye(3)
# [[1. 0. 0.]
#  [0. 1. 0.]
#  [0. 0. 1.]]

# Random (critical for AI!)
np.random.seed(42)  # For reproducibility
random_array = np.random.rand(3, 3)      # Uniform [0, 1)
random_normal = np.random.randn(3, 3)    # Normal distribution (mean=0, std=1)
random_ints = np.random.randint(0, 10, size=5)  # Random integers [0, 10)
```

### Data Types

```python
# NumPy has specific numeric types
arr_int = np.array([1, 2, 3], dtype=np.int32)     # 32-bit integer
arr_float = np.array([1, 2, 3], dtype=np.float32) # 32-bit float
arr_float64 = np.array([1, 2, 3], dtype=np.float64)  # 64-bit float (default)

# Why this matters: Memory and GPU compatibility
# GPU deep learning uses float32 (not float64!)
# float32 = 4 bytes, float64 = 8 bytes per number

# Check dtype
print(arr_int.dtype)  # int32

# Convert type
arr_as_float = arr_int.astype(np.float32)
```

---

## Array Indexing & Slicing

### Basic Indexing

```python
arr = np.array([10, 20, 30, 40, 50])

# Access (like Python lists)
arr[0]      # 10
arr[-1]     # 50
arr[1:4]    # [20 30 40]

# But arrays are VIEWS, not copies!
slice_arr = arr[1:4]
slice_arr[0] = 999
print(arr)  # [10 999 30 40 50] - original changed!

# To get copy:
copy_arr = arr[1:4].copy()
```

### Multi-Dimensional Indexing

```python
matrix = np.array([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
])

# Access element
matrix[0, 0]  # 1 (row 0, col 0)
matrix[1, 2]  # 6 (row 1, col 2)
matrix[-1, -1]  # 9 (last row, last col)

# Access row
matrix[0]     # [1 2 3]
matrix[0, :]  # [1 2 3] (explicit)

# Access column
matrix[:, 0]  # [1 4 7]
matrix[:, -1] # [3 6 9]

# Slicing
matrix[:2, :2]  # Top-left 2x2
# [[1 2]
#  [4 5]]

matrix[1:, 1:]  # Bottom-right 2x2
# [[5 6]
#  [8 9]]
```

### Boolean Indexing (Powerful!)

```python
arr = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])

# Create boolean mask
mask = arr > 5
print(mask)  # [False False False False False True True True True True]

# Filter array
filtered = arr[mask]
print(filtered)  # [6 7 8 9 10]

# One-liner
filtered = arr[arr > 5]

# Multiple conditions
filtered = arr[(arr > 3) & (arr < 8)]  # [4 5 6 7]
# Note: & for AND, | for OR, ~ for NOT

# AI example: Filter predictions
predictions = np.array([0.1, 0.8, 0.3, 0.9, 0.2])
confident = predictions[predictions > 0.5]  # [0.8 0.9]
```

### Fancy Indexing

```python
arr = np.array([10, 20, 30, 40, 50])

# Index with array of integers
indices = [0, 2, 4]
print(arr[indices])  # [10 30 50]

# 2D fancy indexing
matrix = np.array([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
])

rows = [0, 2]
cols = [0, 2]
print(matrix[rows, cols])  # [1 9] - elements at (0,0) and (2,2)

# AI example: Select specific samples
dataset = np.arange(100)
selected_indices = [5, 10, 15, 20]
batch = dataset[selected_indices]
```

---

## Vectorization

### The Old Way: Loops

```python
# Python list with loop (SLOW)
numbers = list(range(1000000))
result = []
for x in numbers:
    result.append(x ** 2)

# Or comprehension (still Python-level loop)
result = [x ** 2 for x in numbers]
```

### The NumPy Way: Vectorization

```python
# NumPy vectorized (FAST)
numbers = np.arange(1000000)
result = numbers ** 2  # All operations in C!

# No loop needed!
```

### Vectorized Operations

```python
arr = np.array([1, 2, 3, 4, 5])

# Arithmetic (element-wise)
arr + 10       # [11 12 13 14 15]
arr * 2        # [2 4 6 8 10]
arr ** 2       # [1 4 9 16 25]
arr / 2        # [0.5 1. 1.5 2. 2.5]

# Between arrays (element-wise)
arr1 = np.array([1, 2, 3])
arr2 = np.array([4, 5, 6])
arr1 + arr2    # [5 7 9]
arr1 * arr2    # [4 10 18]

# Comparisons (return boolean array)
arr > 3        # [False False False True True]
arr == 3       # [False False True False False]

# Math functions (vectorized)
np.sqrt(arr)   # Square root of each element
np.exp(arr)    # e^x for each element
np.log(arr)    # Natural log
np.sin(arr)    # Sine
np.abs(arr)    # Absolute value

# Aggregations
np.sum(arr)    # 15
np.mean(arr)   # 3.0
np.std(arr)    # Standard deviation
np.min(arr)    # 1
np.max(arr)    # 5
np.argmin(arr) # 0 (index of min)
np.argmax(arr) # 4 (index of max)
```

### AI Example: Normalization

```python
# Normalize image pixels from [0, 255] to [0, 1]

# ❌ With loop (SLOW)
pixels = list(range(256))
normalized = []
for p in pixels:
    normalized.append(p / 255.0)

# ✅ With NumPy (FAST)
pixels = np.arange(256)
normalized = pixels / 255.0  # Single operation!

# Standardization (zero mean, unit variance)
data = np.array([1, 2, 3, 4, 5])
mean = np.mean(data)
std = np.std(data)
standardized = (data - mean) / std
```

---

## Broadcasting

### What is Broadcasting?

**Broadcasting** = NumPy's way of handling arrays of different shapes in operations.

```python
# Shape (3,) + scalar = Shape (3,)
arr = np.array([1, 2, 3])
result = arr + 10  # [11 12 13]
# 10 is "broadcast" to [10, 10, 10]

# Shape (3, 3) + shape (3,) = shape (3, 3)
matrix = np.array([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
])
row = np.array([10, 20, 30])
result = matrix + row
# Row [10, 20, 30] is broadcast to each row of matrix
# [[11 22 33]
#  [14 25 36]
#  [17 28 39]]
```

### Broadcasting Rules

1. If arrays have different number of dimensions, prepend 1s to smaller shape
2. Arrays are compatible if dimensions are equal OR one is 1
3. The result shape is the maximum along each dimension

```python
# Example 1: (3,) + (3,) → (3,)
a = np.array([1, 2, 3])       # shape (3,)
b = np.array([4, 5, 6])       # shape (3,)
c = a + b                      # shape (3,) = [5 7 9]

# Example 2: (3, 1) + (1, 3) → (3, 3)
a = np.array([[1], [2], [3]]) # shape (3, 1)
b = np.array([[10, 20, 30]])  # shape (1, 3)
c = a + b                      # shape (3, 3)
# [[11 21 31]
#  [12 22 32]
#  [13 23 33]]

# Example 3: (3, 3) + (3,) → (3, 3)
a = np.ones((3, 3))           # shape (3, 3)
b = np.array([1, 2, 3])       # shape (3,) → treated as (1, 3) then (3, 3)
c = a + b

# Example 4: (2, 3, 4) + (3, 4) → (2, 3, 4)
a = np.ones((2, 3, 4))        # Batch of 2 images
b = np.ones((3, 4))           # Single image
c = a + b                      # Broadcast to all images in batch
```

### AI Example: Batch Normalization

```python
# Normalize a batch of images
# Shape: (batch_size, height, width, channels) = (32, 224, 224, 3)
batch = np.random.rand(32, 224, 224, 3) * 255

# Compute mean per channel across batch
# mean shape: (3,) - one value per RGB channel
mean = np.mean(batch, axis=(0, 1, 2))  # [mean_r, mean_g, mean_b]

# Subtract mean (broadcasting!)
# mean shape (3,) broadcasts to (32, 224, 224, 3)
batch_normalized = batch - mean

# Same for std
std = np.std(batch, axis=(0, 1, 2))
batch_normalized = (batch - mean) / std
```

### Broadcasting Pitfalls

```python
# ❌ This won't broadcast (incompatible shapes)
a = np.ones((3, 4))  # shape (3, 4)
b = np.ones((4, 3))  # shape (4, 3)
# c = a + b  # ERROR: shapes don't align

# ✅ Use reshape or transpose
c = a + b.T  # Transpose b to (3, 4)

# ❌ Wrong dimensions
a = np.ones((3, 4))  # shape (3, 4)
b = np.ones(3)       # shape (3,)
c = a + b            # Works! But might not be what you want
# b broadcasts to each ROW, not each COLUMN

# ✅ Make intention explicit
b = b[:, np.newaxis]  # Reshape from (3,) to (3, 1)
c = a + b             # Now broadcasts to each column
```

---

## Shape Manipulation

### Understanding Shape

```python
# Shape is a tuple of dimensions
arr = np.array([1, 2, 3, 4])
print(arr.shape)  # (4,) - 1D array with 4 elements

matrix = np.array([[1, 2, 3], [4, 5, 6]])
print(matrix.shape)  # (2, 3) - 2 rows, 3 columns

tensor = np.zeros((2, 3, 4))
print(tensor.shape)  # (2, 3, 4) - 3D array

# Number of dimensions
print(arr.ndim)     # 1
print(matrix.ndim)  # 2
print(tensor.ndim)  # 3

# Total number of elements
print(arr.size)     # 4
print(matrix.size)  # 6
print(tensor.size)  # 24
```

### Reshaping

```python
# Reshape: Change shape without changing data
arr = np.arange(12)  # [0 1 2 3 4 5 6 7 8 9 10 11]

# Reshape to 2D
matrix = arr.reshape(3, 4)
# [[ 0  1  2  3]
#  [ 4  5  6  7]
#  [ 8  9 10 11]]

# Reshape to 3D
tensor = arr.reshape(2, 3, 2)
# [[[ 0  1]
#   [ 2  3]
#   [ 4  5]]
#
#  [[ 6  7]
#   [ 8  9]
#   [10 11]]]

# Use -1 to infer dimension
arr.reshape(3, -1)   # (3, 4) - infer 4
arr.reshape(-1, 6)   # (2, 6) - infer 2
arr.reshape(-1)      # (12,) - flatten

# Must be compatible!
# arr.reshape(5, 5)  # ERROR: 25 elements needed, only 12 available
```

### Transpose

```python
matrix = np.array([
    [1, 2, 3],
    [4, 5, 6]
])
print(matrix.shape)  # (2, 3)

# Transpose
transposed = matrix.T
print(transposed.shape)  # (3, 2)
# [[1 4]
#  [2 5]
#  [3 6]]

# For 3D+ arrays
tensor = np.zeros((2, 3, 4))  # (batch, height, width)
# Permute dimensions
tensor.transpose(2, 0, 1)     # (width, batch, height) = (4, 2, 3)
```

### Adding/Removing Dimensions

```python
arr = np.array([1, 2, 3])
print(arr.shape)  # (3,)

# Add dimension
arr_2d = arr[np.newaxis, :]  # (1, 3) - add at start
arr_2d = arr[:, np.newaxis]  # (3, 1) - add at end

# Alternative: expand_dims
arr_2d = np.expand_dims(arr, axis=0)  # (1, 3)
arr_2d = np.expand_dims(arr, axis=1)  # (3, 1)

# Remove dimensions of size 1
arr_squeezed = np.squeeze(arr_2d)  # (3,)

# AI example: Add batch dimension
single_image = np.random.rand(224, 224, 3)  # (height, width, channels)
batched = single_image[np.newaxis, :]       # (1, 224, 224, 3)
# Or
batched = np.expand_dims(single_image, axis=0)
```

### Concatenation & Stacking

```python
a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

# Concatenate (along existing axis)
np.concatenate([a, b])  # [1 2 3 4 5 6]

# Stack (creates new axis)
np.stack([a, b])  # [[1 2 3]
                  #  [4 5 6]]

np.stack([a, b], axis=1)  # [[1 4]
                          #  [2 5]
                          #  [3 6]]

# vstack (vertical) and hstack (horizontal)
np.vstack([a, b])  # [[1 2 3]
                   #  [4 5 6]]

np.hstack([a, b])  # [1 2 3 4 5 6]

# AI example: Combine batches
batch1 = np.random.rand(32, 224, 224, 3)
batch2 = np.random.rand(32, 224, 224, 3)
combined = np.concatenate([batch1, batch2], axis=0)  # (64, 224, 224, 3)
```

---

## Array Operations

### Element-wise Operations

```python
a = np.array([1, 2, 3, 4])
b = np.array([5, 6, 7, 8])

# Arithmetic
a + b      # [ 6  8 10 12]
a - b      # [-4 -4 -4 -4]
a * b      # [ 5 12 21 32]
a / b      # [0.2 0.33 0.43 0.5]
a ** 2     # [ 1  4  9 16]

# Comparisons
a > 2      # [False False  True  True]
a == b     # [False False False False]

# Logical
(a > 2) & (a < 4)  # [False False  True False]
```

### Matrix Operations

```python
a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])

# Element-wise multiplication (NOT matrix multiplication!)
a * b  # [[ 5 12]
       #  [21 32]]

# Matrix multiplication (dot product)
a @ b  # [[19 22]
       #  [43 50]]

# Alternative
np.dot(a, b)  # Same as a @ b

# Matrix-vector multiplication
v = np.array([1, 2])
a @ v  # [5 11]
```

### Axis Operations

```python
matrix = np.array([
    [1, 2, 3],
    [4, 5, 6]
])

# Sum all elements
np.sum(matrix)  # 21

# Sum along axis 0 (down columns)
np.sum(matrix, axis=0)  # [5 7 9]

# Sum along axis 1 (across rows)
np.sum(matrix, axis=1)  # [6 15]

# Same for other operations
np.mean(matrix, axis=0)  # [2.5 3.5 4.5]
np.max(matrix, axis=1)   # [3 6]
np.min(matrix, axis=0)   # [1 2 3]

# AI example: Compute accuracy per class
# predictions shape: (num_samples, num_classes)
predictions = np.random.rand(100, 10)
predicted_class = np.argmax(predictions, axis=1)  # Shape: (100,)
```

---

## Real AI Examples

### Example 1: Image Preprocessing

```python
# Load image (typically using PIL or cv2, but returns NumPy array)
image = np.random.randint(0, 256, (224, 224, 3), dtype=np.uint8)
print(image.shape)  # (224, 224, 3) - height, width, RGB

# 1. Normalize to [0, 1]
image_normalized = image.astype(np.float32) / 255.0

# 2. Standardize (mean=0, std=1)
mean = np.array([0.485, 0.456, 0.406])  # ImageNet means
std = np.array([0.229, 0.224, 0.225])   # ImageNet stds
image_standardized = (image_normalized - mean) / std

# 3. Transpose for PyTorch (HWC → CHW)
image_transposed = image_standardized.transpose(2, 0, 1)
print(image_transposed.shape)  # (3, 224, 224)

# 4. Add batch dimension
image_batched = image_transposed[np.newaxis, :]
print(image_batched.shape)  # (1, 3, 224, 224)
```

### Example 2: One-Hot Encoding

```python
# Convert class labels to one-hot vectors
labels = np.array([0, 2, 1, 3, 0])
num_classes = 4

# Create one-hot encoding
one_hot = np.zeros((len(labels), num_classes))
one_hot[np.arange(len(labels)), labels] = 1

print(one_hot)
# [[1. 0. 0. 0.]  # class 0
#  [0. 0. 1. 0.]  # class 2
#  [0. 1. 0. 0.]  # class 1
#  [0. 0. 0. 1.]  # class 3
#  [1. 0. 0. 0.]] # class 0

# Shortcut with np.eye
one_hot = np.eye(num_classes)[labels]
```

### Example 3: Train/Val/Test Split

```python
# Split dataset into train (70%), val (15%), test (15%)
data = np.arange(1000)  # 1000 samples
np.random.shuffle(data)  # Shuffle in place

train_end = int(0.7 * len(data))
val_end = int(0.85 * len(data))

train_data = data[:train_end]      # 700 samples
val_data = data[train_end:val_end] # 150 samples
test_data = data[val_end:]         # 150 samples

print(len(train_data), len(val_data), len(test_data))
```

### Example 4: Batch Processing

```python
# Process data in batches
dataset = np.arange(1000)
batch_size = 32

num_batches = len(dataset) // batch_size

for i in range(num_batches):
    start = i * batch_size
    end = start + batch_size
    batch = dataset[start:end]

    # Process batch
    print(f"Batch {i}: shape {batch.shape}")
```

### Example 5: Softmax (Classification)

```python
def softmax(x):
    """Compute softmax values for each set of scores in x."""
    exp_x = np.exp(x - np.max(x))  # Subtract max for numerical stability
    return exp_x / np.sum(exp_x, axis=0)

# Model outputs (logits)
logits = np.array([2.0, 1.0, 0.1])

# Convert to probabilities
probs = softmax(logits)
print(probs)  # [0.659 0.242 0.099]
print(np.sum(probs))  # 1.0 (probabilities sum to 1)
```

---

## Practice Exercises

### Exercise 1: Vectorization

```python
# Compute the Euclidean distance between two points without loops
# Point A: (x1, y1, z1)
# Point B: (x2, y2, z2)
# Distance = sqrt((x2-x1)^2 + (y2-y1)^2 + (z2-z1)^2)

a = np.array([1, 2, 3])
b = np.array([4, 6, 8])

# Your code here
```

<details>
<summary>Solution</summary>

```python
distance = np.sqrt(np.sum((b - a) ** 2))
# Or: np.linalg.norm(b - a)
```
</details>

### Exercise 2: Broadcasting

```python
# Normalize each row of a matrix to have mean 0

matrix = np.array([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
])

# Your code here (use broadcasting)
```

<details>
<summary>Solution</summary>

```python
row_means = np.mean(matrix, axis=1, keepdims=True)  # (3, 1)
normalized = matrix - row_means  # Broadcasting!
```
</details>

### Exercise 3: Shape Manipulation

```python
# Reshape a 1D array into a batch of images
# Input: (784,) - flattened MNIST image
# Output: (1, 1, 28, 28) - batch of 1, grayscale, 28x28

flat_image = np.arange(784)

# Your code here
```

<details>
<summary>Solution</summary>

```python
batch = flat_image.reshape(1, 1, 28, 28)
# Or step by step:
# image = flat_image.reshape(28, 28)    # (28, 28)
# image = image[np.newaxis, np.newaxis, :]  # (1, 1, 28, 28)
```
</details>

---

## Summary

### Key Concepts

1. **NumPy arrays** are 50-100x faster than Python lists
2. **Vectorization** eliminates loops - operate on entire arrays
3. **Broadcasting** makes operations on different shapes possible
4. **Shape thinking** is crucial - always know your array dimensions
5. **Axis parameter** controls dimension of operations (0=down, 1=across)

### NumPy → PyTorch Bridge

Everything you learned transfers to PyTorch:

```python
# NumPy
import numpy as np
arr = np.array([1, 2, 3])
arr + 2

# PyTorch (almost identical!)
import torch
tensor = torch.tensor([1, 2, 3])
tensor + 2
```

**Key difference**: PyTorch tensors can run on GPU and track gradients.

---

## Next Steps

You've mastered NumPy - the foundation of ALL Python AI. Next, we'll learn **Pandas** for data manipulation, then move to PyTorch for deep learning.

**Ready?** → [Module 05: Pandas for Data Manipulation](./05-pandas-data-manipulation.md)

**Need more practice?** Complete these:
1. Implement matrix multiplication from scratch using NumPy
2. Write image augmentation functions (flip, rotate, crop)
3. Build a simple neural network forward pass using only NumPy
4. Implement gradient descent optimization in NumPy

**Master NumPy, master AI.** Take your time with this module - everything else builds on it.