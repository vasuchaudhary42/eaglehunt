# Module 5: Object-Oriented Programming in Python

## Introduction

Python's OOP model differs significantly from JavaScript. This module covers classes, inheritance, magic methods, properties, and modern patterns like dataclasses and protocols.

## Table of Contents
1. [Classes & Objects](#classes--objects)
2. [Instance vs Class vs Static Methods](#instance-vs-class-vs-static-methods)
3. [Properties & Descriptors](#properties--descriptors)
4. [Inheritance](#inheritance)
5. [Magic Methods (Dunder Methods)](#magic-methods-dunder-methods)
6. [Dataclasses](#dataclasses)
7. [Protocols & Abstract Classes](#protocols--abstract-classes)
8. [Design Patterns](#design-patterns)

---

## Classes & Objects

### Basic Class Definition

```javascript
// JavaScript
class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        return `Hello, I'm ${this.name}`;
    }
}

const user = new User("Vasu", 25);
```

```python
# Python
class User:
    def __init__(self, name: str, age: int):
        self.name = name
        self.age = age

    def greet(self) -> str:
        return f"Hello, I'm {self.name}"

user = User("Vasu", 25)  # No 'new' keyword!
```

**Key Differences:**
- `__init__` instead of `constructor`
- `self` is explicit (like `this`)
- No `new` keyword
- `self` must be first parameter of methods

### The `self` Parameter

```python
class Counter:
    def __init__(self):
        self.count = 0

    def increment(self):
        self.count += 1  # Access via self

    def get_count(self):
        return self.count

# When calling, Python automatically passes self
counter = Counter()
counter.increment()  # Python calls: Counter.increment(counter)
```

### Public vs Private Attributes

```javascript
// JavaScript
class User {
    #privateField;  // Private field

    constructor(name) {
        this.publicField = name;
        this.#privateField = "secret";
    }
}
```

```python
# Python - No true private, use conventions
class User:
    def __init__(self, name: str):
        self.public = name           # Public
        self._protected = "internal" # Protected (convention)
        self.__private = "secret"    # Name-mangled (pseudo-private)

user = User("Vasu")
user.public         # ✅ "Vasu"
user._protected     # ✅ Works but signals "don't touch"
user.__private      # ❌ AttributeError

# Name mangling - can still access if needed
user._User__private # ✅ "secret" - name-mangled form
```

**Naming Conventions:**
- `name` - Public
- `_name` - Protected (internal use)
- `__name` - Private (name-mangled)
- `__name__` - Magic/dunder methods (don't create these)

---

## Instance vs Class vs Static Methods

### Instance Methods

```python
class User:
    def __init__(self, name: str):
        self.name = name

    def greet(self) -> str:  # Instance method
        return f"Hello, I'm {self.name}"

user = User("Vasu")
user.greet()  # "Hello, I'm Vasu"
```

### Class Methods

```python
class User:
    _count = 0  # Class variable

    def __init__(self, name: str):
        self.name = name
        User._count += 1

    @classmethod
    def get_count(cls) -> int:
        """Access class variables, not instance variables."""
        return cls._count

    @classmethod
    def from_dict(cls, data: dict):
        """Factory method - alternative constructor."""
        return cls(data["name"])

# Usage
user1 = User("Alice")
user2 = User("Bob")
User.get_count()  # 2

# Factory method
data = {"name": "Charlie"}
user3 = User.from_dict(data)
```

**JavaScript Equivalent:**

```javascript
// JavaScript
class User {
    static count = 0;

    constructor(name) {
        this.name = name;
        User.count++;
    }

    static getCount() {
        return User.count;
    }

    static fromDict(data) {
        return new User(data.name);
    }
}
```

### Static Methods

```python
class MathUtils:
    @staticmethod
    def add(a: int, b: int) -> int:
        """No access to class or instance - pure utility."""
        return a + b

    @staticmethod
    def validate_email(email: str) -> bool:
        return "@" in email and "." in email

# Usage - no instance needed
MathUtils.add(2, 3)  # 5
MathUtils.validate_email("test@example.com")  # True
```

**When to Use:**
- **Instance method**: Needs instance data (`self`)
- **Class method**: Needs class data or alternative constructor (`cls`)
- **Static method**: Utility function, no class/instance data

---

## Properties & Descriptors

### Properties (Getters/Setters)

```javascript
// JavaScript
class User {
    constructor(name) {
        this._name = name;
    }

    get name() {
        return this._name.toUpperCase();
    }

    set name(value) {
        if (value.length < 2) throw new Error("Too short");
        this._name = value;
    }
}
```

```python
# Python - @property decorator
class User:
    def __init__(self, name: str):
        self._name = name

    @property
    def name(self) -> str:
        """Getter."""
        return self._name.upper()

    @name.setter
    def name(self, value: str) -> None:
        """Setter with validation."""
        if len(value) < 2:
            raise ValueError("Name too short")
        self._name = value

user = User("vasu")
user.name  # "VASU" - uses getter
user.name = "Alice"  # Uses setter
user.name = "A"  # ValueError
```

### Computed Properties

```python
class Rectangle:
    def __init__(self, width: float, height: float):
        self.width = width
        self.height = height

    @property
    def area(self) -> float:
        """Computed property."""
        return self.width * self.height

    @property
    def perimeter(self) -> float:
        return 2 * (self.width + self.height)

rect = Rectangle(10, 20)
rect.area       # 200 - computed, not stored
rect.perimeter  # 60
```

### Read-Only Properties

```python
class User:
    def __init__(self, name: str):
        self._name = name

    @property
    def name(self) -> str:
        return self._name
    # No setter - read-only!

user = User("Vasu")
user.name  # "Vasu"
user.name = "Alice"  # AttributeError: can't set attribute
```

### Lazy Properties

```python
class DataLoader:
    def __init__(self, filepath: str):
        self.filepath = filepath
        self._data = None  # Not loaded yet

    @property
    def data(self):
        """Load data only when accessed."""
        if self._data is None:
            print("Loading data...")
            self._data = self._load_data()
        return self._data

    def _load_data(self):
        # Expensive operation
        with open(self.filepath) as f:
            return f.read()

loader = DataLoader("large_file.txt")
# Data not loaded yet
loader.data  # "Loading data..." - loads now
loader.data  # Uses cached data
```

---

## Inheritance

### Single Inheritance

```javascript
// JavaScript
class Animal {
    constructor(name) {
        this.name = name;
    }
    speak() {
        return "Some sound";
    }
}

class Dog extends Animal {
    speak() {
        return "Woof!";
    }
}
```

```python
# Python
class Animal:
    def __init__(self, name: str):
        self.name = name

    def speak(self) -> str:
        return "Some sound"

class Dog(Animal):
    def speak(self) -> str:
        return "Woof!"

    def fetch(self) -> str:
        return f"{self.name} is fetching"

dog = Dog("Buddy")
dog.speak()  # "Woof!" - overridden
dog.fetch()  # "Buddy is fetching"
```

### Calling Parent Methods

```python
class Animal:
    def __init__(self, name: str):
        self.name = name

    def speak(self) -> str:
        return "Some sound"

class Dog(Animal):
    def __init__(self, name: str, breed: str):
        super().__init__(name)  # Call parent __init__
        self.breed = breed

    def speak(self) -> str:
        parent_sound = super().speak()  # Call parent method
        return f"{parent_sound} - Woof!"

dog = Dog("Buddy", "Golden Retriever")
dog.speak()  # "Some sound - Woof!"
```

### Multiple Inheritance

**Python supports multiple inheritance (JavaScript doesn't):**

```python
class Walker:
    def walk(self) -> str:
        return "Walking..."

class Swimmer:
    def swim(self) -> str:
        return "Swimming..."

class Duck(Walker, Swimmer):
    """Duck can walk and swim."""
    pass

duck = Duck()
duck.walk()  # "Walking..."
duck.swim()  # "Swimming..."
```

### Method Resolution Order (MRO)

```python
class A:
    def method(self):
        return "A"

class B(A):
    def method(self):
        return "B"

class C(A):
    def method(self):
        return "C"

class D(B, C):
    pass

d = D()
d.method()  # "B" - follows MRO: D -> B -> C -> A

# View MRO
D.mro()  # [D, B, C, A, object]
```

### Mixins

**Reusable behavior via multiple inheritance:**

```python
class TimestampMixin:
    """Add created_at/updated_at to any class."""
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        from datetime import datetime
        self.created_at = datetime.now()
        self.updated_at = datetime.now()

    def touch(self):
        from datetime import datetime
        self.updated_at = datetime.now()

class SerializeMixin:
    """Add to_dict method to any class."""
    def to_dict(self) -> dict:
        return {
            k: v for k, v in self.__dict__.items()
            if not k.startswith("_")
        }

class User(TimestampMixin, SerializeMixin):
    def __init__(self, name: str, email: str):
        super().__init__()
        self.name = name
        self.email = email

user = User("Vasu", "vasu@example.com")
user.created_at  # datetime object
user.to_dict()   # {'name': 'Vasu', 'email': '...', 'created_at': ...}
```

---

## Magic Methods (Dunder Methods)

**Special methods with double underscores that define how objects behave.**

### String Representation

```python
class User:
    def __init__(self, name: str, age: int):
        self.name = name
        self.age = age

    def __str__(self) -> str:
        """Human-readable string (for print)."""
        return f"User({self.name}, {self.age})"

    def __repr__(self) -> str:
        """Unambiguous representation (for debugging)."""
        return f"User(name={self.name!r}, age={self.age!r})"

user = User("Vasu", 25)
print(user)     # User(Vasu, 25) - calls __str__
repr(user)      # "User(name='Vasu', age=25)" - calls __repr__
str(user)       # "User(Vasu, 25)" - calls __str__
```

### Comparison Methods

```python
class Version:
    def __init__(self, major: int, minor: int, patch: int):
        self.major = major
        self.minor = minor
        self.patch = patch

    def __eq__(self, other) -> bool:
        """Equal to (==)."""
        return (self.major, self.minor, self.patch) == \
               (other.major, other.minor, other.patch)

    def __lt__(self, other) -> bool:
        """Less than (<)."""
        return (self.major, self.minor, self.patch) < \
               (other.major, other.minor, other.patch)

    def __le__(self, other) -> bool:
        """Less than or equal (<=)."""
        return self < other or self == other

v1 = Version(1, 2, 3)
v2 = Version(1, 2, 4)
v1 < v2   # True
v1 == v2  # False

# Or use @dataclass with order=True (see below)
```

### Container Methods

```python
class CustomList:
    def __init__(self):
        self._items = []

    def __len__(self) -> int:
        """len(obj)."""
        return len(self._items)

    def __getitem__(self, index: int):
        """obj[index]."""
        return self._items[index]

    def __setitem__(self, index: int, value):
        """obj[index] = value."""
        self._items[index] = value

    def __contains__(self, item) -> bool:
        """item in obj."""
        return item in self._items

    def __iter__(self):
        """for item in obj."""
        return iter(self._items)

cl = CustomList()
cl._items = [1, 2, 3]
len(cl)      # 3
cl[0]        # 1
2 in cl      # True
for item in cl:  # Iterate
    print(item)
```

### Arithmetic Methods

```python
class Vector:
    def __init__(self, x: float, y: float):
        self.x = x
        self.y = y

    def __add__(self, other):
        """v1 + v2."""
        return Vector(self.x + other.x, self.y + other.y)

    def __sub__(self, other):
        """v1 - v2."""
        return Vector(self.x - other.x, self.y - other.y)

    def __mul__(self, scalar: float):
        """v * scalar."""
        return Vector(self.x * scalar, self.y * scalar)

    def __str__(self):
        return f"Vector({self.x}, {self.y})"

v1 = Vector(1, 2)
v2 = Vector(3, 4)
v3 = v1 + v2  # Vector(4, 6)
v4 = v1 * 2   # Vector(2, 4)
```

### Context Manager

```python
class FileHandler:
    def __init__(self, filename: str):
        self.filename = filename
        self.file = None

    def __enter__(self):
        """Called when entering 'with' block."""
        self.file = open(self.filename, 'r')
        return self.file

    def __exit__(self, exc_type, exc_val, exc_tb):
        """Called when exiting 'with' block."""
        if self.file:
            self.file.close()
        # Return False to propagate exceptions
        return False

# Usage
with FileHandler("data.txt") as f:
    content = f.read()
# File automatically closed
```

### Callable Objects

```python
class Multiplier:
    def __init__(self, factor: int):
        self.factor = factor

    def __call__(self, x: int) -> int:
        """Make instance callable like a function."""
        return x * self.factor

double = Multiplier(2)
triple = Multiplier(3)

double(5)  # 10 - calls __call__
triple(5)  # 15
```

---

## Dataclasses

**Modern way to create simple classes (Python 3.7+):**

```python
from dataclasses import dataclass, field

@dataclass
class User:
    name: str
    age: int
    email: str = "no-email@example.com"  # Default value
    role: str = "user"

    def greet(self) -> str:
        return f"Hello, I'm {self.name}"

# Auto-generates:
# - __init__
# - __repr__
# - __eq__

user = User("Vasu", 25)
print(user)  # User(name='Vasu', age=25, email='no-email@example.com', role='user')

user1 = User("Vasu", 25)
user2 = User("Vasu", 25)
user1 == user2  # True - __eq__ auto-generated
```

### Advanced Dataclass Features

```python
from dataclasses import dataclass, field, asdict, astuple
from typing import List

@dataclass(frozen=True)  # Immutable
class ImmutableUser:
    name: str
    age: int

user = ImmutableUser("Vasu", 25)
user.age = 26  # FrozenInstanceError

@dataclass(order=True)  # Enable <, <=, >, >=
class Version:
    major: int
    minor: int
    patch: int

v1 = Version(1, 2, 3)
v2 = Version(1, 2, 4)
v1 < v2  # True

@dataclass
class TodoList:
    name: str
    items: List[str] = field(default_factory=list)  # Mutable default!
    # ❌ Don't: items: List[str] = []

todo = TodoList("Work")
todo.items.append("Task 1")

# Convert to dict/tuple
asdict(user)   # {'name': 'Vasu', 'age': 25}
astuple(user)  # ('Vasu', 25)
```

### Post-Init Processing

```python
from dataclasses import dataclass

@dataclass
class Rectangle:
    width: float
    height: float
    area: float = field(init=False)  # Not in __init__

    def __post_init__(self):
        """Called after __init__."""
        self.area = self.width * self.height

rect = Rectangle(10, 20)
rect.area  # 200 - computed in __post_init__
```

---

## Protocols & Abstract Classes

### Protocols (Structural Typing)

**Like TypeScript interfaces:**

```python
from typing import Protocol

class Drawable(Protocol):
    """Any class with a draw() method is Drawable."""
    def draw(self) -> str:
        ...

class Circle:
    def draw(self) -> str:
        return "Drawing circle"

class Square:
    def draw(self) -> str:
        return "Drawing square"

def render(shape: Drawable) -> None:
    print(shape.draw())

# No inheritance needed!
render(Circle())  # ✅ Works
render(Square())  # ✅ Works
```

### Abstract Base Classes

```python
from abc import ABC, abstractmethod

class Animal(ABC):
    @abstractmethod
    def speak(self) -> str:
        """Must be implemented by subclasses."""
        pass

    @abstractmethod
    def move(self) -> str:
        pass

    def breathe(self) -> str:
        """Concrete method - can be used as-is."""
        return "Breathing..."

# ❌ Can't instantiate abstract class
# animal = Animal()  # TypeError

class Dog(Animal):
    def speak(self) -> str:
        return "Woof!"

    def move(self) -> str:
        return "Running"

dog = Dog()  # ✅ All abstract methods implemented
```

---

## Design Patterns

### Singleton

```python
class Singleton:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

s1 = Singleton()
s2 = Singleton()
s1 is s2  # True - same instance
```

### Factory

```python
from abc import ABC, abstractmethod

class Animal(ABC):
    @abstractmethod
    def speak(self) -> str:
        pass

class Dog(Animal):
    def speak(self) -> str:
        return "Woof!"

class Cat(Animal):
    def speak(self) -> str:
        return "Meow!"

class AnimalFactory:
    @staticmethod
    def create(animal_type: str) -> Animal:
        if animal_type == "dog":
            return Dog()
        elif animal_type == "cat":
            return Cat()
        raise ValueError(f"Unknown type: {animal_type}")

animal = AnimalFactory.create("dog")
animal.speak()  # "Woof!"
```

### Builder

```python
class User:
    def __init__(self):
        self.name = None
        self.email = None
        self.role = None

class UserBuilder:
    def __init__(self):
        self.user = User()

    def set_name(self, name: str) -> 'UserBuilder':
        self.user.name = name
        return self  # Enable chaining

    def set_email(self, email: str) -> 'UserBuilder':
        self.user.email = email
        return self

    def set_role(self, role: str) -> 'UserBuilder':
        self.user.role = role
        return self

    def build(self) -> User:
        return self.user

# Usage
user = (UserBuilder()
        .set_name("Vasu")
        .set_email("vasu@example.com")
        .set_role("admin")
        .build())
```

---

## Summary

### Class Checklist

```python
from dataclasses import dataclass
from typing import ClassVar

@dataclass
class MyClass:
    # Instance variables (with type hints)
    name: str
    age: int

    # Class variable
    count: ClassVar[int] = 0

    def __post_init__(self):
        MyClass.count += 1

    # Instance method
    def greet(self) -> str:
        return f"Hello, I'm {self.name}"

    # Class method
    @classmethod
    def get_count(cls) -> int:
        return cls.count

    # Static method
    @staticmethod
    def validate_age(age: int) -> bool:
        return age > 0

    # Property
    @property
    def info(self) -> str:
        return f"{self.name} ({self.age})"

    # String representation
    def __str__(self) -> str:
        return f"MyClass({self.name})"
```

### Key Takeaways

1. **Use dataclasses** for simple data containers
2. **Use protocols** for duck typing (structural subtyping)
3. **Prefer composition** over multiple inheritance
4. **Use properties** instead of getters/setters
5. **Single underscore** for protected, **double** for name-mangling
6. **Implement `__str__` and `__repr__`** for better debugging
7. **Use `@classmethod`** for alternative constructors
8. **Use `@staticmethod`** for utility functions

---

**Next Module:** [Error Handling & Context Managers](./06-error-handling.md)
