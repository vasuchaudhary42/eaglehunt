# Module 07: PyTorch Fundamentals

> **Goal**: Master PyTorch - the industry-standard deep learning framework. Build and train neural networks from scratch.

## Why PyTorch?

**PyTorch = NumPy + GPU + Autograd**

- Tensors work like NumPy arrays
- Runs on GPU (100x faster for deep learning)
- Automatic differentiation (computes gradients for you)
- Most popular in research and increasingly in production

**If you understand NumPy, PyTorch will feel familiar.**

## Table of Contents
1. [Tensors vs NumPy](#tensors-vs-numpy)
2. [GPU Acceleration](#gpu-acceleration)
3. [Autograd](#autograd)
4. [Building Models](#building-models)
5. [Training Loop](#training-loop)
6. [Complete Example](#complete-example)

---

## Tensors vs NumPy

### Creating Tensors

```python
import torch
import numpy as np

# From Python list
tensor = torch.tensor([1, 2, 3, 4, 5])
print(tensor)  # tensor([1, 2, 3, 4, 5])

# Like NumPy
zeros = torch.zeros(3, 4)           # 3x4 zeros
ones = torch.ones(2, 3)              # 2x3 ones
random = torch.rand(2, 3)            # Uniform [0, 1)
randn = torch.randn(2, 3)            # Normal distribution
arange = torch.arange(0, 10, 2)      # [0, 2, 4, 6, 8]
linspace = torch.linspace(0, 1, 5)   # 5 values from 0 to 1

# With specific dtype
tensor = torch.tensor([1, 2, 3], dtype=torch.float32)  # float32 (most common in DL)
tensor = torch.tensor([1, 2, 3], dtype=torch.int64)    # int64
```

### NumPy ↔ PyTorch Conversion

```python
# NumPy → PyTorch
numpy_array = np.array([1, 2, 3, 4, 5])
tensor = torch.from_numpy(numpy_array)  # Shares memory!

# PyTorch → NumPy
tensor = torch.tensor([1, 2, 3, 4, 5])
numpy_array = tensor.numpy()  # Shares memory (if on CPU)

# Note: Modifying one affects the other!
numpy_array[0] = 999
print(tensor)  # tensor([999, 2, 3, 4, 5])
```

### Tensor Operations (Like NumPy)

```python
a = torch.tensor([1, 2, 3, 4, 5])

# Arithmetic
a + 10       # tensor([11, 12, 13, 14, 15])
a * 2        # tensor([2, 4, 6, 8, 10])
a ** 2       # tensor([1, 4, 9, 16, 25])

# Math functions
torch.sqrt(a.float())  # Square root
torch.exp(a.float())   # Exponential
torch.log(a.float())   # Natural log

# Aggregations
torch.sum(a)    # 15
torch.mean(a.float())  # 3.0
torch.max(a)    # 5
torch.min(a)    # 1

# Matrix operations
A = torch.rand(3, 4)
B = torch.rand(4, 5)
C = A @ B  # Matrix multiplication: (3,4) @ (4,5) = (3,5)
```

### Shape Operations

```python
# Reshape
x = torch.arange(12)  # [0, 1, 2, ..., 11]
x = x.reshape(3, 4)   # (3, 4)
x = x.view(2, 6)      # (2, 6) - like reshape but stricter

# Transpose
x = torch.rand(3, 4)
x.T  # (4, 3)

# Add dimensions
x = torch.tensor([1, 2, 3])  # (3,)
x.unsqueeze(0)  # (1, 3) - add at dimension 0
x.unsqueeze(1)  # (3, 1) - add at dimension 1

# Remove dimensions of size 1
x = torch.rand(1, 3, 1, 4)  # (1, 3, 1, 4)
x.squeeze()  # (3, 4)

# Concatenate
a = torch.rand(2, 3)
b = torch.rand(2, 3)
torch.cat([a, b], dim=0)  # (4, 3) - concatenate along rows
torch.cat([a, b], dim=1)  # (2, 6) - concatenate along columns
```

---

## GPU Acceleration

### Moving Tensors to GPU

```python
# Check if GPU is available
print(torch.cuda.is_available())  # True if CUDA GPU available
print(torch.cuda.device_count())  # Number of GPUs

# Create tensor on CPU (default)
cpu_tensor = torch.rand(1000, 1000)

# Move to GPU
gpu_tensor = cpu_tensor.to("cuda")  # or .cuda()
# or create directly on GPU
gpu_tensor = torch.rand(1000, 1000, device="cuda")

# Move back to CPU
cpu_tensor = gpu_tensor.to("cpu")  # or .cpu()

# Device-agnostic code
device = "cuda" if torch.cuda.is_available() else "cpu"
tensor = torch.rand(1000, 1000, device=device)
```

### GPU Operations

```python
# Operations on GPU tensors are MUCH faster
a = torch.rand(5000, 5000, device="cuda")
b = torch.rand(5000, 5000, device="cuda")

# This runs on GPU (fast!)
c = a @ b  # Matrix multiplication on GPU

# ⚠️ Don't mix CPU and GPU tensors!
cpu_tensor = torch.rand(10)
gpu_tensor = torch.rand(10, device="cuda")
# result = cpu_tensor + gpu_tensor  # ERROR!

# ✅ Move one to match the other
result = cpu_tensor.to("cuda") + gpu_tensor
```

### Best Practices

```python
# Pattern: Define device once
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Use everywhere
model = MyModel().to(device)
data = data.to(device)
target = target.to(device)

output = model(data)  # All on same device
loss = criterion(output, target)
```

---

## Autograd

### What is Autograd?

**Autograd = Automatic differentiation.** PyTorch computes gradients automatically.

```python
# In deep learning, we need gradients to update weights
# ∂loss/∂weight = gradient

# ❌ Manual (calculus + code)
def compute_gradient():
    # ... complex math ...
    pass

# ✅ PyTorch (automatic!)
x = torch.tensor([2.0], requires_grad=True)
y = x ** 2
y.backward()  # Compute dy/dx
print(x.grad)  # tensor([4.]) because dy/dx = 2x = 2*2 = 4
```

### Requires Grad

```python
# Enable gradient tracking
x = torch.tensor([1.0, 2.0, 3.0], requires_grad=True)

# Or
x = torch.tensor([1.0, 2.0, 3.0])
x.requires_grad = True

# Check if tracking gradients
print(x.requires_grad)  # True
```

### Computing Gradients

```python
# Example: Linear function
x = torch.tensor([2.0], requires_grad=True)
w = torch.tensor([3.0], requires_grad=True)
b = torch.tensor([1.0], requires_grad=True)

# Forward pass
y = w * x + b  # y = 3*2 + 1 = 7

# Backward pass (compute gradients)
y.backward()

# Gradients
print(x.grad)  # dy/dx = w = 3
print(w.grad)  # dy/dw = x = 2
print(b.grad)  # dy/db = 1 = 1
```

### Neural Network Example

```python
# Simple neural network
x = torch.rand(10, 5, requires_grad=True)   # 10 samples, 5 features
W = torch.rand(5, 3, requires_grad=True)    # 5 inputs → 3 outputs
b = torch.rand(3, requires_grad=True)

# Forward
y = x @ W + b  # (10, 3)

# Loss (mean squared error)
target = torch.rand(10, 3)
loss = ((y - target) ** 2).mean()

# Backward (compute all gradients automatically!)
loss.backward()

# Gradients are now available
print(W.grad.shape)  # (5, 3) - same as W
print(b.grad.shape)  # (3,) - same as b

# Update weights (gradient descent)
learning_rate = 0.01
with torch.no_grad():  # Don't track these operations
    W -= learning_rate * W.grad
    b -= learning_rate * b.grad

    # Zero gradients for next iteration
    W.grad.zero_()
    b.grad.zero_()
```

---

## Building Models

### nn.Module: Base Class

```python
import torch.nn as nn

class SimpleModel(nn.Module):
    def __init__(self, input_size, hidden_size, output_size):
        super().__init__()  # MUST call parent __init__

        # Define layers
        self.fc1 = nn.Linear(input_size, hidden_size)
        self.fc2 = nn.Linear(hidden_size, output_size)

    def forward(self, x):
        # Define forward pass
        x = self.fc1(x)
        x = torch.relu(x)  # Activation
        x = self.fc2(x)
        return x

# Create model
model = SimpleModel(input_size=10, hidden_size=20, output_size=3)

# Use model
x = torch.rand(32, 10)  # Batch of 32 samples
output = model(x)  # Calls forward() automatically
print(output.shape)  # (32, 3)
```

### Common Layers

```python
# Fully connected (Linear)
fc = nn.Linear(in_features=100, out_features=50)

# Convolutional (for images)
conv = nn.Conv2d(in_channels=3, out_channels=64, kernel_size=3, padding=1)

# Batch normalization
bn = nn.BatchNorm2d(64)

# Dropout (regularization)
dropout = nn.Dropout(p=0.5)

# Max pooling
pool = nn.MaxPool2d(kernel_size=2, stride=2)

# Activation functions
relu = nn.ReLU()
sigmoid = nn.Sigmoid()
softmax = nn.Softmax(dim=1)
```

### Image Classification Model

```python
class CNN(nn.Module):
    def __init__(self, num_classes=10):
        super().__init__()

        # Convolutional layers
        self.conv1 = nn.Conv2d(3, 32, kernel_size=3, padding=1)
        self.conv2 = nn.Conv2d(32, 64, kernel_size=3, padding=1)
        self.pool = nn.MaxPool2d(2, 2)

        # Fully connected layers
        self.fc1 = nn.Linear(64 * 8 * 8, 128)  # After 2 poolings: 32→16→8
        self.fc2 = nn.Linear(128, num_classes)

        self.dropout = nn.Dropout(0.5)

    def forward(self, x):
        # x shape: (batch, 3, 32, 32)

        # Conv block 1
        x = self.conv1(x)      # → (batch, 32, 32, 32)
        x = torch.relu(x)
        x = self.pool(x)       # → (batch, 32, 16, 16)

        # Conv block 2
        x = self.conv2(x)      # → (batch, 64, 16, 16)
        x = torch.relu(x)
        x = self.pool(x)       # → (batch, 64, 8, 8)

        # Flatten
        x = x.view(x.size(0), -1)  # → (batch, 64*8*8)

        # FC block
        x = self.fc1(x)        # → (batch, 128)
        x = torch.relu(x)
        x = self.dropout(x)
        x = self.fc2(x)        # → (batch, num_classes)

        return x

model = CNN(num_classes=10)
```

---

## Training Loop

### Complete Training Example

```python
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader, TensorDataset

# 1. Prepare data
X_train = torch.rand(1000, 10)  # 1000 samples, 10 features
y_train = torch.randint(0, 3, (1000,))  # 3 classes

train_dataset = TensorDataset(X_train, y_train)
train_loader = DataLoader(train_dataset, batch_size=32, shuffle=True)

# 2. Define model
model = SimpleModel(input_size=10, hidden_size=20, output_size=3)

# 3. Loss function
criterion = nn.CrossEntropyLoss()

# 4. Optimizer
optimizer = optim.Adam(model.parameters(), lr=0.001)

# 5. Training loop
device = "cuda" if torch.cuda.is_available() else "cpu"
model = model.to(device)

num_epochs = 10
for epoch in range(num_epochs):
    model.train()  # Set to training mode
    epoch_loss = 0

    for batch_X, batch_y in train_loader:
        # Move to device
        batch_X = batch_X.to(device)
        batch_y = batch_y.to(device)

        # Forward pass
        outputs = model(batch_X)
        loss = criterion(outputs, batch_y)

        # Backward pass
        optimizer.zero_grad()  # Clear gradients
        loss.backward()        # Compute gradients
        optimizer.step()       # Update weights

        epoch_loss += loss.item()

    # Print progress
    avg_loss = epoch_loss / len(train_loader)
    print(f"Epoch [{epoch+1}/{num_epochs}], Loss: {avg_loss:.4f}")

# 6. Save model
torch.save(model.state_dict(), "model.pth")
```

### Evaluation

```python
# Load model
model = SimpleModel(input_size=10, hidden_size=20, output_size=3)
model.load_state_dict(torch.load("model.pth"))
model = model.to(device)

# Prepare test data
X_test = torch.rand(200, 10)
y_test = torch.randint(0, 3, (200,))
test_dataset = TensorDataset(X_test, y_test)
test_loader = DataLoader(test_dataset, batch_size=32)

# Evaluate
model.eval()  # Set to evaluation mode
correct = 0
total = 0

with torch.no_grad():  # No gradients needed
    for batch_X, batch_y in test_loader:
        batch_X = batch_X.to(device)
        batch_y = batch_y.to(device)

        outputs = model(batch_X)
        _, predicted = torch.max(outputs, 1)  # Get class with highest score

        total += batch_y.size(0)
        correct += (predicted == batch_y).sum().item()

accuracy = correct / total
print(f"Test Accuracy: {accuracy:.4f}")
```

---

## Complete Example

### MNIST Digit Classification

```python
import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, transforms
from torch.utils.data import DataLoader

# 1. Load MNIST data
transform = transforms.Compose([
    transforms.ToTensor(),
    transforms.Normalize((0.1307,), (0.3081,))  # MNIST mean/std
])

train_dataset = datasets.MNIST(root='./data', train=True, download=True, transform=transform)
test_dataset = datasets.MNIST(root='./data', train=False, transform=transform)

train_loader = DataLoader(train_dataset, batch_size=64, shuffle=True)
test_loader = DataLoader(test_dataset, batch_size=1000, shuffle=False)

# 2. Define model
class MNISTClassifier(nn.Module):
    def __init__(self):
        super().__init__()
        self.conv1 = nn.Conv2d(1, 32, 3, 1)  # 1 input channel (grayscale)
        self.conv2 = nn.Conv2d(32, 64, 3, 1)
        self.fc1 = nn.Linear(9216, 128)      # 64 * 12 * 12 = 9216
        self.fc2 = nn.Linear(128, 10)        # 10 digits

    def forward(self, x):
        x = self.conv1(x)
        x = torch.relu(x)
        x = self.conv2(x)
        x = torch.relu(x)
        x = torch.max_pool2d(x, 2)
        x = x.view(x.size(0), -1)  # Flatten
        x = self.fc1(x)
        x = torch.relu(x)
        x = self.fc2(x)
        return torch.log_softmax(x, dim=1)

# 3. Setup
device = "cuda" if torch.cuda.is_available() else "cpu"
model = MNISTClassifier().to(device)
optimizer = optim.Adam(model.parameters(), lr=0.001)
criterion = nn.NLLLoss()

# 4. Train
def train(epoch):
    model.train()
    for batch_idx, (data, target) in enumerate(train_loader):
        data, target = data.to(device), target.to(device)

        optimizer.zero_grad()
        output = model(data)
        loss = criterion(output, target)
        loss.backward()
        optimizer.step()

        if batch_idx % 100 == 0:
            print(f'Train Epoch: {epoch} [{batch_idx * len(data)}/{len(train_loader.dataset)}]'
                  f' Loss: {loss.item():.6f}')

# 5. Test
def test():
    model.eval()
    test_loss = 0
    correct = 0

    with torch.no_grad():
        for data, target in test_loader:
            data, target = data.to(device), target.to(device)
            output = model(data)
            test_loss += criterion(output, target).item()
            pred = output.argmax(dim=1, keepdim=True)
            correct += pred.eq(target.view_as(pred)).sum().item()

    test_loss /= len(test_loader.dataset)
    accuracy = correct / len(test_loader.dataset)
    print(f'Test set: Average loss: {test_loss:.4f}, Accuracy: {accuracy:.4f}')

# 6. Run
for epoch in range(1, 6):
    train(epoch)
    test()

torch.save(model.state_dict(), "mnist_model.pth")
```

---

## Summary

### Key Concepts

1. **Tensors** = NumPy arrays + GPU + gradients
2. **`.to(device)`** = Move between CPU/GPU
3. **`requires_grad=True`** = Track gradients
4. **`.backward()`** = Compute gradients automatically
5. **`nn.Module`** = Base class for all models
6. **Training loop**: forward → loss → backward → step

### PyTorch Workflow

```python
# 1. Load data
train_loader = DataLoader(dataset, batch_size=32)

# 2. Define model
model = MyModel().to(device)

# 3. Define loss & optimizer
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=0.001)

# 4. Training loop
for epoch in range(epochs):
    for data, target in train_loader:
        optimizer.zero_grad()
        output = model(data)
        loss = criterion(output, target)
        loss.backward()
        optimizer.step()

# 5. Save model
torch.save(model.state_dict(), "model.pth")
```

---

## Next Steps

You now understand PyTorch fundamentals. Next, we'll build a **complete AI project from scratch** - from data loading to model deployment.

**Ready?** → [Module 08: Complete AI Project](./08-complete-ai-project.md)

**Practice:**
1. Train MNIST classifier (above example)
2. Build a binary classifier on custom data
3. Implement a simple CNN for image classification
4. Fine-tune hyperparameters (LR, batch size, epochs)

**You have all the tools to build AI models yourself now!**
