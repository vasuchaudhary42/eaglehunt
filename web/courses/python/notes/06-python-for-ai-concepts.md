# Module 06: AI-Specific Python Patterns

> **Goal**: Master the mental models and patterns that separate beginner AI code from professional AI code.

## What This Module Covers

This isn't about syntax - you know Python now. This is about **thinking like an AI engineer**:
- Understanding tensor shapes intuitively
- Batch processing patterns
- Data pipeline architecture
- Memory-efficient training loops
- Common AI code patterns

**This is where you go from "writing Python" to "writing AI code".**

## Table of Contents
1. [Shape Thinking](#shape-thinking)
2. [Batch Processing](#batch-processing)
3. [Data Loading Patterns](#data-loading-patterns)
4. [Training Loop Architecture](#training-loop-architecture)
5. [Memory Management](#memory-management)
6. [Common AI Patterns](#common-ai-patterns)

---

## Shape Thinking

### Why Shapes Matter

**In AI, shapes are everything.** 90% of bugs are shape mismatches.

```python
# This will error:
image = np.random.rand(224, 224, 3)  # (height, width, channels)
model_expects = (3, 224, 224)         # (channels, height, width)

# model(image)  # ERROR: Shape mismatch!

# Fix: Transpose
image_correct = image.transpose(2, 0, 1)  # Now (3, 224, 224)
```

### Reading Shapes

```python
# Single image
image = np.zeros((224, 224, 3))
# Shape: (height, width, channels)
# Meaning: 224px tall, 224px wide, 3 color channels (RGB)

# Batch of images
batch = np.zeros((32, 224, 224, 3))
# Shape: (batch_size, height, width, channels)
# Meaning: 32 images, each 224x224x3

# PyTorch format
batch_torch = np.zeros((32, 3, 224, 224))
# Shape: (batch_size, channels, height, width)
# PyTorch puts channels first!

# Sequence data (NLP)
sequence = np.zeros((32, 128, 512))
# Shape: (batch_size, sequence_length, embedding_dim)
# Meaning: 32 sentences, each 128 tokens, 512-dim embeddings
```

### Shape Rules

```python
# Rule 1: Batch dimension comes first
single_image = np.random.rand(3, 224, 224)      # (C, H, W)
batch = np.random.rand(32, 3, 224, 224)         # (B, C, H, W)

# Rule 2: Operations preserve or reduce dimensions
images = np.random.rand(32, 3, 224, 224)        # (32, 3, 224, 224)
pooled = np.max(images, axis=(2, 3))            # (32, 3) - pooled over H, W
global_feature = np.mean(images, axis=(1, 2, 3))  # (32,) - mean over C, H, W

# Rule 3: Broadcasting adds dimensions
batch = np.random.rand(32, 3, 224, 224)
mean = np.array([0.485, 0.456, 0.406])          # (3,)
# Broadcast: (3,) → (1, 3, 1, 1) → (32, 3, 224, 224)
normalized = batch - mean.reshape(1, 3, 1, 1)
```

### Shape Debugging Pattern

```python
def debug_shapes(x, name="tensor"):
    """Always print shapes when debugging!"""
    print(f"{name}: shape={x.shape}, dtype={x.dtype}, min={x.min():.3f}, max={x.max():.3f}")
    return x

# Use in pipeline
x = load_data()
x = debug_shapes(x, "after load")
x = preprocess(x)
x = debug_shapes(x, "after preprocess")
x = model(x)
x = debug_shapes(x, "after model")
```

---

## Batch Processing

### Why Batches?

**Single sample is slow:**
```python
# Process one at a time (SLOW)
for sample in dataset:
    output = model(sample)  # GPU mostly idle
```

**Batches are efficient:**
```python
# Process 32 at once (FAST)
for batch in batches:
    output = model(batch)  # GPU fully utilized
```

### Creating Batches

```python
# Method 1: Manual batching
def create_batches(data, batch_size=32):
    for i in range(0, len(data), batch_size):
        yield data[i:i+batch_size]

data = np.arange(100)
for batch in create_batches(data, batch_size=32):
    print(batch.shape)  # (32,) then (32,) then (32,) then (4,)

# Method 2: NumPy reshaping (if evenly divisible)
data = np.arange(96)
batches = data.reshape(-1, 32)  # (3, 32) - 3 batches of 32
```

### Handling Variable Sizes

```python
# Problem: Images of different sizes
images = [
    np.random.rand(224, 224, 3),    # 224x224
    np.random.rand(256, 256, 3),    # 256x256
    np.random.rand(180, 180, 3),    # 180x180
]

# Solution 1: Resize all to same size
from PIL import Image
resized = [Image.fromarray(img).resize((224, 224)) for img in images]
batch = np.stack(resized)  # Now can stack!

# Solution 2: Pad to maximum size
max_h = max(img.shape[0] for img in images)
max_w = max(img.shape[1] for img in images)

padded = []
for img in images:
    h, w, c = img.shape
    padded_img = np.zeros((max_h, max_w, c))
    padded_img[:h, :w, :] = img
    padded.append(padded_img)

batch = np.stack(padded)  # (3, 256, 256, 3)

# Solution 3: Process individually (if unavoidable)
outputs = [model(img[np.newaxis, :]) for img in images]
```

### Dynamic Batching

```python
# Batch by sequence length (NLP common pattern)
def batch_by_length(sequences, batch_size=32):
    # Sort by length
    sorted_seqs = sorted(sequences, key=len)

    # Group into batches
    batches = []
    for i in range(0, len(sorted_seqs), batch_size):
        batch = sorted_seqs[i:i+batch_size]

        # Pad to max length in batch
        max_len = max(len(seq) for seq in batch)
        padded = np.zeros((len(batch), max_len))

        for j, seq in enumerate(batch):
            padded[j, :len(seq)] = seq

        batches.append(padded)

    return batches
```

---

## Data Loading Patterns

### Pattern 1: In-Memory Loading (Small Datasets)

```python
# Load everything into RAM
def load_dataset(path):
    images = []
    labels = []

    for filename in os.listdir(path):
        if filename.endswith(".jpg"):
            img = load_image(filename)
            label = extract_label(filename)
            images.append(img)
            labels.append(label)

    return np.array(images), np.array(labels)

# Use
X, y = load_dataset("data/")
```

### Pattern 2: Generator for Large Datasets

```python
# Load on-demand (doesn't fit in RAM)
def data_generator(path, batch_size=32):
    filenames = os.listdir(path)

    for i in range(0, len(filenames), batch_size):
        batch_files = filenames[i:i+batch_size]

        images = []
        labels = []
        for filename in batch_files:
            img = load_image(filename)  # Load only when needed
            label = extract_label(filename)
            images.append(img)
            labels.append(label)

        yield np.array(images), np.array(labels)

# Use
for X_batch, y_batch in data_generator("data/", batch_size=32):
    loss = model.train_step(X_batch, y_batch)
```

### Pattern 3: PyTorch DataLoader (Industry Standard)

```python
from torch.utils.data import Dataset, DataLoader

class ImageDataset(Dataset):
    def __init__(self, image_paths, labels):
        self.image_paths = image_paths
        self.labels = labels

    def __len__(self):
        return len(self.image_paths)

    def __getitem__(self, idx):
        img = load_image(self.image_paths[idx])
        label = self.labels[idx]
        return img, label

# Create dataset
dataset = ImageDataset(image_paths, labels)

# Create dataloader
dataloader = DataLoader(
    dataset,
    batch_size=32,
    shuffle=True,       # Shuffle each epoch
    num_workers=4,      # Parallel loading
    pin_memory=True     # Faster GPU transfer
)

# Use
for images, labels in dataloader:
    output = model(images)
```

### Pattern 4: Prefetching

```python
# Problem: GPU waits for data loading
# Solution: Load next batch while processing current

class PrefetchGenerator:
    def __init__(self, generator, prefetch=1):
        self.generator = generator
        self.prefetch = prefetch

    def __iter__(self):
        from queue import Queue
        from threading import Thread

        queue = Queue(self.prefetch)

        def producer():
            for item in self.generator:
                queue.put(item)
            queue.put(None)

        thread = Thread(target=producer)
        thread.start()

        while True:
            item = queue.get()
            if item is None:
                break
            yield item

        thread.join()

# Use
dataloader = PrefetchGenerator(data_generator(), prefetch=2)
```

---

## Training Loop Architecture

### Basic Training Loop

```python
def train(model, train_loader, optimizer, criterion, epochs=10):
    for epoch in range(epochs):
        epoch_loss = 0

        # Training phase
        model.train()  # Set to training mode
        for batch_idx, (data, target) in enumerate(train_loader):
            # Forward pass
            output = model(data)
            loss = criterion(output, target)

            # Backward pass
            optimizer.zero_grad()  # Clear gradients
            loss.backward()        # Compute gradients
            optimizer.step()       # Update weights

            epoch_loss += loss.item()

        # Print progress
        avg_loss = epoch_loss / len(train_loader)
        print(f"Epoch {epoch+1}/{epochs}, Loss: {avg_loss:.4f}")
```

### Advanced Training Loop

```python
def train_advanced(model, train_loader, val_loader, optimizer, criterion,
                   epochs=10, device="cuda"):
    best_val_loss = float("inf")

    for epoch in range(epochs):
        # Training phase
        model.train()
        train_loss = 0
        train_correct = 0
        train_total = 0

        for data, target in train_loader:
            data, target = data.to(device), target.to(device)

            # Forward
            output = model(data)
            loss = criterion(output, target)

            # Backward
            optimizer.zero_grad()
            loss.backward()
            optimizer.step()

            # Metrics
            train_loss += loss.item()
            pred = output.argmax(dim=1)
            train_correct += (pred == target).sum().item()
            train_total += target.size(0)

        # Validation phase
        model.eval()  # Set to evaluation mode
        val_loss = 0
        val_correct = 0
        val_total = 0

        with torch.no_grad():  # No gradients needed
            for data, target in val_loader:
                data, target = data.to(device), target.to(device)

                output = model(data)
                loss = criterion(output, target)

                val_loss += loss.item()
                pred = output.argmax(dim=1)
                val_correct += (pred == target).sum().item()
                val_total += target.size(0)

        # Compute metrics
        train_loss /= len(train_loader)
        train_acc = train_correct / train_total
        val_loss /= len(val_loader)
        val_acc = val_correct / val_total

        # Print
        print(f"Epoch {epoch+1}/{epochs}")
        print(f"  Train Loss: {train_loss:.4f}, Acc: {train_acc:.4f}")
        print(f"  Val Loss: {val_loss:.4f}, Acc: {val_acc:.4f}")

        # Save best model
        if val_loss < best_val_loss:
            best_val_loss = val_loss
            torch.save(model.state_dict(), "best_model.pth")
            print("  Saved best model!")
```

---

## Memory Management

### Problem: Out of Memory (OOM)

```python
# ❌ Load entire dataset (OOM if large)
images = [load_image(f) for f in filenames]  # 10GB dataset → crash!

# ✅ Use generator
images = (load_image(f) for f in filenames)  # Loads on demand
```

### Batch Size vs Memory

```python
# Large batch = better GPU utilization BUT more memory
batch_size = 128  # May OOM

# Smaller batch = less memory BUT slower
batch_size = 16   # Fits in memory

# Gradient accumulation: Simulate large batch with small batches
def train_with_accumulation(model, data, optimizer, accum_steps=4):
    optimizer.zero_grad()

    for i, (x, y) in enumerate(data):
        output = model(x)
        loss = criterion(output, y)
        loss = loss / accum_steps  # Scale loss

        loss.backward()  # Accumulate gradients

        if (i + 1) % accum_steps == 0:
            optimizer.step()         # Update weights
            optimizer.zero_grad()    # Clear gradients

# Effectively batch_size * accum_steps
```

### Memory-Efficient Patterns

```python
# 1. Delete intermediate results
output = model(data)
loss = criterion(output, target)
loss.backward()
del output  # Free memory
del loss

# 2. Use torch.no_grad() for inference
with torch.no_grad():  # Don't store gradients
    predictions = model(test_data)

# 3. Clear cache (PyTorch)
import torch
torch.cuda.empty_cache()

# 4. Use float16 (half precision)
model = model.half()  # 50% less memory
data = data.half()

# 5. Gradient checkpointing (trade compute for memory)
from torch.utils.checkpoint import checkpoint
output = checkpoint(model.layer, input)  # Recompute forward during backward
```

---

## Common AI Patterns

### Pattern 1: Train/Val/Test Split

```python
def split_dataset(data, labels, train=0.7, val=0.15, test=0.15):
    assert train + val + test == 1.0

    n = len(data)
    indices = np.random.permutation(n)

    train_end = int(n * train)
    val_end = int(n * (train + val))

    train_idx = indices[:train_end]
    val_idx = indices[train_end:val_end]
    test_idx = indices[val_end:]

    return (
        (data[train_idx], labels[train_idx]),
        (data[val_idx], labels[val_idx]),
        (data[test_idx], labels[test_idx])
    )
```

### Pattern 2: Early Stopping

```python
class EarlyStopping:
    def __init__(self, patience=5, min_delta=0.001):
        self.patience = patience
        self.min_delta = min_delta
        self.counter = 0
        self.best_loss = None
        self.should_stop = False

    def __call__(self, val_loss):
        if self.best_loss is None:
            self.best_loss = val_loss
        elif val_loss > self.best_loss - self.min_delta:
            self.counter += 1
            if self.counter >= self.patience:
                self.should_stop = True
        else:
            self.best_loss = val_loss
            self.counter = 0

# Use
early_stopping = EarlyStopping(patience=5)

for epoch in range(100):
    val_loss = train_epoch()
    early_stopping(val_loss)

    if early_stopping.should_stop:
        print("Early stopping triggered!")
        break
```

### Pattern 3: Learning Rate Scheduling

```python
# Reduce LR when loss plateaus
from torch.optim.lr_scheduler import ReduceLROnPlateau

scheduler = ReduceLROnPlateau(optimizer, mode="min", patience=3, factor=0.5)

for epoch in range(epochs):
    val_loss = train_epoch()
    scheduler.step(val_loss)  # Adjust LR based on val_loss
```

### Pattern 4: Data Augmentation

```python
def augment_image(image):
    # Random horizontal flip
    if np.random.rand() > 0.5:
        image = np.fliplr(image)

    # Random rotation
    angle = np.random.randint(-15, 15)
    image = rotate(image, angle)

    # Random brightness
    factor = np.random.uniform(0.8, 1.2)
    image = np.clip(image * factor, 0, 255)

    return image

# Apply in data loading
def data_generator(paths, augment=True):
    for path in paths:
        image = load_image(path)
        if augment:
            image = augment_image(image)
        yield image
```

### Pattern 5: Model Checkpointing

```python
def save_checkpoint(model, optimizer, epoch, loss, path="checkpoint.pth"):
    torch.save({
        "epoch": epoch,
        "model_state_dict": model.state_dict(),
        "optimizer_state_dict": optimizer.state_dict(),
        "loss": loss
    }, path)

def load_checkpoint(model, optimizer, path="checkpoint.pth"):
    checkpoint = torch.load(path)
    model.load_state_dict(checkpoint["model_state_dict"])
    optimizer.load_state_dict(checkpoint["optimizer_state_dict"])
    epoch = checkpoint["epoch"]
    loss = checkpoint["loss"]
    return epoch, loss

# Use
for epoch in range(epochs):
    train_loss = train_epoch()

    if epoch % 5 == 0:  # Save every 5 epochs
        save_checkpoint(model, optimizer, epoch, train_loss)
```

---

## Summary

### Key Patterns

1. **Shape Thinking**: Always know your tensor shapes
2. **Batch Processing**: Process multiple samples at once
3. **Generators**: Load data on-demand for large datasets
4. **Training Loop**: train() → validate() → save best
5. **Memory Management**: Use generators, clear cache, use float16
6. **Early Stopping**: Stop when no improvement
7. **Checkpointing**: Save model regularly

### From Beginner to Professional

| Beginner | Professional |
|----------|-------------|
| Load all data to RAM | Use generators/DataLoader |
| Process one at a time | Batch processing |
| Ignore shapes | Debug shapes constantly |
| Fixed epochs | Early stopping |
| Hope it fits in memory | Monitor and manage memory |
| Lose progress on crash | Save checkpoints |

---

## Next Steps

You now think like an AI engineer. Next, we dive into **PyTorch** - putting all these patterns into practice with real deep learning.

**Ready?** → [Module 07: PyTorch Fundamentals](./07-pytorch-basics.md)

**Practice:**
1. Write a batch data loader from scratch
2. Implement a training loop with validation
3. Add early stopping and checkpointing
4. Debug shape mismatches in a model

**These patterns are your foundation for production AI code.**
