# Module 08: Complete AI Project - Image Classification

> **Goal**: Build a complete image classification system from scratch - data loading, preprocessing, model training, evaluation, and deployment.

## Project Overview

**We'll build**: Cat vs Dog image classifier (binary classification)

**What you'll learn**:
- Complete ML workflow
- Data preprocessing pipeline
- Model architecture design
- Training with proper validation
- Model evaluation & debugging
- Saving & loading models
- Inference & deployment

**This is real-world AI engineering.**

## Project Structure

```
cat-dog-classifier/
├── data/
│   ├── train/
│   │   ├── cats/
│   │   └── dogs/
│   └── test/
│       ├── cats/
│       └── dogs/
├── src/
│   ├── data.py         # Data loading & preprocessing
│   ├── model.py        # Model architecture
│   ├── train.py        # Training loop
│   ├── evaluate.py     # Evaluation metrics
│   └── predict.py      # Inference
├── models/             # Saved models
├── logs/               # Training logs
├── requirements.txt
└── README.md
```

---

## Step 1: Setup & Dependencies

### requirements.txt

```txt
torch==2.0.1
torchvision==0.15.2
numpy==1.24.3
pandas==2.0.3
pillow==10.0.0
matplotlib==3.7.2
tqdm==4.65.0
scikit-learn==1.3.0
```

### Install

```bash
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

---

## Step 2: Data Loading (data.py)

```python
import os
import torch
from torch.utils.data import Dataset, DataLoader
from torchvision import transforms
from PIL import Image

class CatDogDataset(Dataset):
    """Custom Dataset for Cat vs Dog images."""

    def __init__(self, root_dir, transform=None):
        """
        Args:
            root_dir (str): Directory with cats/ and dogs/ subdirectories
            transform (callable, optional): Optional transform to apply
        """
        self.root_dir = root_dir
        self.transform = transform

        # Collect all image paths and labels
        self.image_paths = []
        self.labels = []

        # Load cats (label = 0)
        cats_dir = os.path.join(root_dir, 'cats')
        for filename in os.listdir(cats_dir):
            if filename.endswith(('.jpg', '.jpeg', '.png')):
                self.image_paths.append(os.path.join(cats_dir, filename))
                self.labels.append(0)

        # Load dogs (label = 1)
        dogs_dir = os.path.join(root_dir, 'dogs')
        for filename in os.listdir(dogs_dir):
            if filename.endswith(('.jpg', '.jpeg', '.png')):
                self.image_paths.append(os.path.join(dogs_dir, filename))
                self.labels.append(1)

        print(f"Loaded {len(self.image_paths)} images")
        print(f"  Cats: {self.labels.count(0)}")
        print(f"  Dogs: {self.labels.count(1)}")

    def __len__(self):
        return len(self.image_paths)

    def __getitem__(self, idx):
        # Load image
        img_path = self.image_paths[idx]
        image = Image.open(img_path).convert('RGB')

        # Apply transforms
        if self.transform:
            image = self.transform(image)

        label = self.labels[idx]

        return image, label


def get_data_loaders(train_dir, test_dir, batch_size=32):
    """Create train and test data loaders."""

    # Data augmentation for training
    train_transform = transforms.Compose([
        transforms.Resize((224, 224)),           # Resize to fixed size
        transforms.RandomHorizontalFlip(),       # Random flip (augmentation)
        transforms.RandomRotation(10),           # Random rotation ±10°
        transforms.ColorJitter(brightness=0.2,   # Random brightness/contrast
                               contrast=0.2),
        transforms.ToTensor(),                   # Convert to tensor [0, 1]
        transforms.Normalize(                    # Normalize (ImageNet stats)
            mean=[0.485, 0.456, 0.406],
            std=[0.229, 0.224, 0.225]
        )
    ])

    # No augmentation for testing (only resize & normalize)
    test_transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize(
            mean=[0.485, 0.456, 0.406],
            std=[0.229, 0.224, 0.225]
        )
    ])

    # Create datasets
    train_dataset = CatDogDataset(train_dir, transform=train_transform)
    test_dataset = CatDogDataset(test_dir, transform=test_transform)

    # Create data loaders
    train_loader = DataLoader(
        train_dataset,
        batch_size=batch_size,
        shuffle=True,        # Shuffle training data
        num_workers=4,       # Parallel data loading
        pin_memory=True      # Faster GPU transfer
    )

    test_loader = DataLoader(
        test_dataset,
        batch_size=batch_size,
        shuffle=False,       # Don't shuffle test data
        num_workers=4,
        pin_memory=True
    )

    return train_loader, test_loader
```

---

## Step 3: Model Architecture (model.py)

```python
import torch
import torch.nn as nn

class CatDogClassifier(nn.Module):
    """CNN for binary image classification."""

    def __init__(self, num_classes=2):
        super().__init__()

        # Convolutional layers
        self.features = nn.Sequential(
            # Block 1: 3 → 64 channels
            nn.Conv2d(3, 64, kernel_size=3, padding=1),
            nn.BatchNorm2d(64),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=2, stride=2),  # 224 → 112

            # Block 2: 64 → 128 channels
            nn.Conv2d(64, 128, kernel_size=3, padding=1),
            nn.BatchNorm2d(128),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=2, stride=2),  # 112 → 56

            # Block 3: 128 → 256 channels
            nn.Conv2d(128, 256, kernel_size=3, padding=1),
            nn.BatchNorm2d(256),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=2, stride=2),  # 56 → 28

            # Block 4: 256 → 512 channels
            nn.Conv2d(256, 512, kernel_size=3, padding=1),
            nn.BatchNorm2d(512),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=2, stride=2),  # 28 → 14
        )

        # Classifier head
        self.classifier = nn.Sequential(
            nn.AdaptiveAvgPool2d((1, 1)),  # Global average pooling
            nn.Flatten(),
            nn.Linear(512, 256),
            nn.ReLU(inplace=True),
            nn.Dropout(0.5),
            nn.Linear(256, num_classes)
        )

    def forward(self, x):
        x = self.features(x)
        x = self.classifier(x)
        return x


def get_model(num_classes=2, device='cuda'):
    """Create and initialize model."""
    model = CatDogClassifier(num_classes=num_classes)
    model = model.to(device)

    # Print model info
    total_params = sum(p.numel() for p in model.parameters())
    trainable_params = sum(p.numel() for p in model.parameters() if p.requires_grad)
    print(f"Total parameters: {total_params:,}")
    print(f"Trainable parameters: {trainable_params:,}")

    return model
```

---

## Step 4: Training (train.py)

```python
import torch
import torch.nn as nn
import torch.optim as optim
from tqdm import tqdm
import matplotlib.pyplot as plt

class Trainer:
    """Handles model training and validation."""

    def __init__(self, model, train_loader, test_loader, device='cuda'):
        self.model = model
        self.train_loader = train_loader
        self.test_loader = test_loader
        self.device = device

        # Loss function
        self.criterion = nn.CrossEntropyLoss()

        # Optimizer
        self.optimizer = optim.Adam(
            model.parameters(),
            lr=0.001,
            weight_decay=1e-4  # L2 regularization
        )

        # Learning rate scheduler
        self.scheduler = optim.lr_scheduler.ReduceLROnPlateau(
            self.optimizer,
            mode='min',
            factor=0.5,
            patience=3,
            verbose=True
        )

        # Training history
        self.history = {
            'train_loss': [],
            'train_acc': [],
            'val_loss': [],
            'val_acc': []
        }

    def train_epoch(self):
        """Train for one epoch."""
        self.model.train()

        running_loss = 0.0
        correct = 0
        total = 0

        pbar = tqdm(self.train_loader, desc='Training')
        for images, labels in pbar:
            images = images.to(self.device)
            labels = labels.to(self.device)

            # Forward pass
            outputs = self.model(images)
            loss = self.criterion(outputs, labels)

            # Backward pass
            self.optimizer.zero_grad()
            loss.backward()
            self.optimizer.step()

            # Metrics
            running_loss += loss.item()
            _, predicted = torch.max(outputs.data, 1)
            total += labels.size(0)
            correct += (predicted == labels).sum().item()

            # Update progress bar
            pbar.set_postfix({
                'loss': f'{loss.item():.4f}',
                'acc': f'{100 * correct / total:.2f}%'
            })

        epoch_loss = running_loss / len(self.train_loader)
        epoch_acc = correct / total

        return epoch_loss, epoch_acc

    def validate(self):
        """Validate model."""
        self.model.eval()

        running_loss = 0.0
        correct = 0
        total = 0

        with torch.no_grad():
            for images, labels in tqdm(self.test_loader, desc='Validation'):
                images = images.to(self.device)
                labels = labels.to(self.device)

                outputs = self.model(images)
                loss = self.criterion(outputs, labels)

                running_loss += loss.item()
                _, predicted = torch.max(outputs.data, 1)
                total += labels.size(0)
                correct += (predicted == labels).sum().item()

        val_loss = running_loss / len(self.test_loader)
        val_acc = correct / total

        return val_loss, val_acc

    def train(self, num_epochs=20, save_path='models/best_model.pth'):
        """Complete training loop."""
        best_val_acc = 0.0

        for epoch in range(num_epochs):
            print(f"\nEpoch {epoch + 1}/{num_epochs}")
            print("-" * 50)

            # Train
            train_loss, train_acc = self.train_epoch()

            # Validate
            val_loss, val_acc = self.validate()

            # Update scheduler
            self.scheduler.step(val_loss)

            # Save history
            self.history['train_loss'].append(train_loss)
            self.history['train_acc'].append(train_acc)
            self.history['val_loss'].append(val_loss)
            self.history['val_acc'].append(val_acc)

            # Print epoch results
            print(f"Train Loss: {train_loss:.4f}, Train Acc: {train_acc:.4f}")
            print(f"Val Loss: {val_loss:.4f}, Val Acc: {val_acc:.4f}")

            # Save best model
            if val_acc > best_val_acc:
                best_val_acc = val_acc
                torch.save(self.model.state_dict(), save_path)
                print(f"✓ Saved best model (val_acc: {val_acc:.4f})")

        print(f"\nTraining complete!")
        print(f"Best validation accuracy: {best_val_acc:.4f}")

        return self.history

    def plot_history(self, save_path='training_history.png'):
        """Plot training history."""
        fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4))

        # Loss
        ax1.plot(self.history['train_loss'], label='Train Loss')
        ax1.plot(self.history['val_loss'], label='Val Loss')
        ax1.set_xlabel('Epoch')
        ax1.set_ylabel('Loss')
        ax1.set_title('Loss vs Epoch')
        ax1.legend()
        ax1.grid(True)

        # Accuracy
        ax2.plot(self.history['train_acc'], label='Train Acc')
        ax2.plot(self.history['val_acc'], label='Val Acc')
        ax2.set_xlabel('Epoch')
        ax2.set_ylabel('Accuracy')
        ax2.set_title('Accuracy vs Epoch')
        ax2.legend()
        ax2.grid(True)

        plt.tight_layout()
        plt.savefig(save_path)
        print(f"Saved training history plot to {save_path}")


# Main training script
if __name__ == '__main__':
    from data import get_data_loaders
    from model import get_model

    # Setup
    device = 'cuda' if torch.cuda.is_available() else 'cpu'
    print(f"Using device: {device}")

    # Load data
    train_loader, test_loader = get_data_loaders(
        train_dir='data/train',
        test_dir='data/test',
        batch_size=32
    )

    # Create model
    model = get_model(num_classes=2, device=device)

    # Train
    trainer = Trainer(model, train_loader, test_loader, device=device)
    history = trainer.train(num_epochs=20, save_path='models/best_model.pth')

    # Plot results
    trainer.plot_history('training_history.png')
```

---

## Step 5: Evaluation (evaluate.py)

```python
import torch
from sklearn.metrics import classification_report, confusion_matrix
import numpy as np

def evaluate_model(model, test_loader, device='cuda'):
    """Comprehensive model evaluation."""
    model.eval()

    all_predictions = []
    all_labels = []
    all_probabilities = []

    with torch.no_grad():
        for images, labels in test_loader:
            images = images.to(device)

            outputs = model(images)
            probabilities = torch.softmax(outputs, dim=1)
            _, predicted = torch.max(outputs, 1)

            all_predictions.extend(predicted.cpu().numpy())
            all_labels.extend(labels.numpy())
            all_probabilities.extend(probabilities.cpu().numpy())

    all_predictions = np.array(all_predictions)
    all_labels = np.array(all_labels)
    all_probabilities = np.array(all_probabilities)

    # Classification report
    print("Classification Report:")
    print(classification_report(
        all_labels,
        all_predictions,
        target_names=['Cat', 'Dog']
    ))

    # Confusion matrix
    print("\nConfusion Matrix:")
    cm = confusion_matrix(all_labels, all_predictions)
    print(cm)

    # Per-class accuracy
    print("\nPer-Class Accuracy:")
    print(f"Cat: {cm[0, 0] / cm[0].sum():.4f}")
    print(f"Dog: {cm[1, 1] / cm[1].sum():.4f}")

    return all_predictions, all_labels, all_probabilities


if __name__ == '__main__':
    from data import get_data_loaders
    from model import get_model

    device = 'cuda' if torch.cuda.is_available() else 'cpu'

    # Load data
    _, test_loader = get_data_loaders('data/train', 'data/test', batch_size=32)

    # Load model
    model = get_model(num_classes=2, device=device)
    model.load_state_dict(torch.load('models/best_model.pth'))

    # Evaluate
    evaluate_model(model, test_loader, device=device)
```

---

## Step 6: Inference (predict.py)

```python
import torch
from torchvision import transforms
from PIL import Image

class CatDogPredictor:
    """Inference for cat vs dog classification."""

    def __init__(self, model_path, device='cuda'):
        from model import get_model

        self.device = device
        self.model = get_model(num_classes=2, device=device)
        self.model.load_state_dict(torch.load(model_path, map_location=device))
        self.model.eval()

        # Preprocessing
        self.transform = transforms.Compose([
            transforms.Resize((224, 224)),
            transforms.ToTensor(),
            transforms.Normalize(
                mean=[0.485, 0.456, 0.406],
                std=[0.229, 0.224, 0.225]
            )
        ])

        self.classes = ['Cat', 'Dog']

    def predict(self, image_path):
        """Predict class for a single image."""
        # Load and preprocess image
        image = Image.open(image_path).convert('RGB')
        image_tensor = self.transform(image).unsqueeze(0)  # Add batch dim
        image_tensor = image_tensor.to(self.device)

        # Inference
        with torch.no_grad():
            output = self.model(image_tensor)
            probabilities = torch.softmax(output, dim=1)
            predicted_class = torch.argmax(probabilities, dim=1).item()
            confidence = probabilities[0][predicted_class].item()

        return {
            'class': self.classes[predicted_class],
            'confidence': confidence,
            'probabilities': {
                'Cat': probabilities[0][0].item(),
                'Dog': probabilities[0][1].item()
            }
        }


if __name__ == '__main__':
    import sys

    if len(sys.argv) < 2:
        print("Usage: python predict.py <image_path>")
        sys.exit(1)

    image_path = sys.argv[1]

    # Load predictor
    predictor = CatDogPredictor('models/best_model.pth')

    # Predict
    result = predictor.predict(image_path)

    print(f"\nPrediction: {result['class']}")
    print(f"Confidence: {result['confidence']:.2%}")
    print(f"\nProbabilities:")
    for cls, prob in result['probabilities'].items():
        print(f"  {cls}: {prob:.2%}")
```

---

## Usage

### Training

```bash
# Organize your data first
mkdir -p data/train/cats data/train/dogs
mkdir -p data/test/cats data/test/dogs

# Place cat images in data/train/cats/ and data/test/cats/
# Place dog images in data/train/dogs/ and data/test/dogs/

# Train model
python src/train.py
```

### Evaluation

```bash
python src/evaluate.py
```

### Prediction

```bash
python src/predict.py path/to/image.jpg
```

---

## Key Takeaways

### What You Built

✅ Custom PyTorch Dataset
✅ Data augmentation pipeline
✅ CNN architecture from scratch
✅ Training loop with validation
✅ Learning rate scheduling
✅ Model checkpointing
✅ Comprehensive evaluation
✅ Inference API

### Professional Patterns Used

1. **Modular code structure** - Separate files for different concerns
2. **Data augmentation** - Improve generalization
3. **Batch normalization** - Stabilize training
4. **Dropout** - Prevent overfitting
5. **Learning rate scheduling** - Adapt during training
6. **Early stopping** (via best model saving)
7. **Proper evaluation** - Confusion matrix, per-class metrics
8. **Clean inference API** - Easy to use in production

---

## Next Steps

**You can now build complete AI systems!**

### Improve This Project

1. Use a pretrained model (ResNet, EfficientNet) - transfer learning
2. Add more data augmentation
3. Implement k-fold cross-validation
4. Try different architectures
5. Deploy with FastAPI
6. Add TensorBoard logging
7. Implement mixed precision training

### Build Your Own Projects

1. **Image Classification**: Custom dataset (flowers, products, etc.)
2. **Object Detection**: YOLO for locating objects
3. **Semantic Segmentation**: Pixel-wise classification
4. **NLP**: Sentiment analysis, text classification
5. **Time Series**: Stock prediction, anomaly detection

---

## Congratulations!

**You've completed the Python for AI learning path.**

You went from JavaScript developer to AI engineer. You can now:
- ✅ Write production Python code
- ✅ Process data with NumPy & Pandas
- ✅ Build neural networks with PyTorch
- ✅ Train models from scratch
- ✅ Deploy ML systems

**This is just the beginning.** Keep building, keep learning, keep shipping.

**Go build something amazing!** 🚀
