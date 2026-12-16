# Module 1: Environment Setup & Development Tools

## Introduction

As a Node.js developer, you're familiar with `nvm`, `npm`/`yarn`/`pnpm`, and `package.json`. Python has equivalent (and in some ways, superior) tooling. This module covers production-grade Python environment setup.

## Table of Contents
1. [Python Version Management](#python-version-management)
2. [Virtual Environments](#virtual-environments)
3. [Package Management](#package-management)
4. [Project Structure](#project-structure)
5. [Development Tools](#development-tools)
6. [IDE Setup](#ide-setup)

---

## Python Version Management

### The Problem: System Python

**Never use system Python for development.** Here's why:

```bash
# ❌ BAD: System Python
/usr/bin/python3  # macOS/Linux system Python
# Issues:
# - Can't upgrade without breaking OS
# - Requires sudo for global packages
# - Different versions across machines
```

### Solution: pyenv (like nvm for Node.js)

**pyenv** manages multiple Python versions, similar to `nvm` for Node.js.

#### Installation

```bash
# macOS
brew install pyenv

# Add to ~/.zshrc or ~/.bashrc
echo 'export PYENV_ROOT="$HOME/.pyenv"' >> ~/.zshrc
echo 'export PATH="$PYENV_ROOT/bin:$PATH"' >> ~/.zshrc
echo 'eval "$(pyenv init --path)"' >> ~/.zshrc
echo 'eval "$(pyenv init -)"' >> ~/.zshrc

# Reload shell
source ~/.zshrc
```

#### Usage

```bash
# List available Python versions
pyenv install --list

# Install Python 3.12 (latest stable)
pyenv install 3.12.0

# Set global Python version
pyenv global 3.12.0

# Set local version for a project (creates .python-version file)
pyenv local 3.12.0

# Check current version
python --version
```

**Comparison to Node.js:**
```bash
# Node.js (nvm)          # Python (pyenv)
nvm install 20.0.0       pyenv install 3.12.0
nvm use 20.0.0           pyenv global 3.12.0
nvm alias default 20     pyenv global 3.12.0
node --version           python --version
```

---

## Virtual Environments

### The Concept

In Node.js, dependencies are isolated per-project via `node_modules`. Python uses **virtual environments** (venvs) - isolated Python installations per project.

### Why Virtual Environments?

```bash
# ❌ Without venv: Global installation conflicts
pip install requests==2.28.0  # Project A needs this
pip install requests==2.31.0  # Project B needs this → CONFLICT!

# ✅ With venv: Isolated dependencies
# Each project has its own packages
```

### Creating Virtual Environments

#### Method 1: Built-in `venv` (Recommended for Beginners)

```bash
# Create venv in project directory
python -m venv .venv

# Activate (macOS/Linux)
source .venv/bin/activate

# Activate (Windows)
.venv\Scripts\activate

# Your prompt changes to show active venv
(.venv) $ which python
/Users/vasu/project/.venv/bin/python

# Deactivate
deactivate
```

#### Method 2: `virtualenv` (More Features)

```bash
# Install virtualenv
pip install virtualenv

# Create venv
virtualenv .venv

# Same activation as above
source .venv/bin/activate
```

#### Method 3: `conda` (For Data Science)

```bash
# Create conda environment
conda create -n myproject python=3.12

# Activate
conda activate myproject

# Deactivate
conda deactivate
```

### Best Practices

```bash
# ✅ Always use .venv as directory name (convention)
python -m venv .venv

# ✅ Add to .gitignore
echo ".venv/" >> .gitignore
echo "*.pyc" >> .gitignore
echo "__pycache__/" >> .gitignore

# ✅ Activate before installing packages
source .venv/bin/activate
pip install requests

# ❌ Don't commit .venv to Git (like node_modules)
```

**Comparison to Node.js:**

| Node.js | Python |
|---------|--------|
| `node_modules/` per project | `.venv/` per project |
| `package.json` tracks deps | `requirements.txt` or `pyproject.toml` |
| `npm install` | `pip install -r requirements.txt` |
| Auto-detected by Node | Must activate manually |

---

## Package Management

### pip: The Basic Package Manager

```bash
# Install package
pip install requests

# Install specific version
pip install requests==2.31.0

# Install with version constraints
pip install 'requests>=2.28.0,<3.0.0'

# Install from requirements.txt
pip install -r requirements.txt

# Upgrade package
pip install --upgrade requests

# Uninstall
pip uninstall requests

# List installed packages
pip list

# Show package info
pip show requests
```

### requirements.txt (like package.json dependencies)

```txt
# requirements.txt
# Production dependencies
fastapi==0.104.1
uvicorn[standard]==0.24.0
pydantic==2.5.0
httpx==0.25.0

# Development dependencies (alternative: requirements-dev.txt)
# ruff==0.1.6
# mypy==1.7.0
```

```bash
# Generate requirements.txt from current environment
pip freeze > requirements.txt

# ⚠️ Problem: Includes ALL packages (even transitive deps)
# Better: Use poetry (see below)
```

### Poetry: Modern Package Management (Recommended)

**Poetry** is like `npm`/`yarn` - it handles dependencies, venvs, and publishing.

#### Installation

```bash
# Install poetry
curl -sSL https://install.python-poetry.org | python3 -

# Add to PATH (add to ~/.zshrc)
export PATH="$HOME/.local/bin:$PATH"
```

#### Usage

```bash
# Create new project
poetry new my-project
cd my-project

# Initialize in existing project
poetry init

# Add dependencies
poetry add fastapi
poetry add uvicorn[standard]

# Add dev dependencies
poetry add --group dev ruff mypy

# Install all dependencies
poetry install

# Update dependencies
poetry update

# Run commands in venv
poetry run python main.py
poetry run uvicorn main:app

# Activate shell in venv
poetry shell
```

#### pyproject.toml (like package.json)

```toml
[tool.poetry]
name = "my-project"
version = "0.1.0"
description = "AI-powered API"
authors = ["Vasu <vasu@example.com>"]
readme = "README.md"
python = "^3.10"

[tool.poetry.dependencies]
python = "^3.10"
fastapi = "^0.104.1"
uvicorn = {extras = ["standard"], version = "^0.24.0"}
pydantic = "^2.5.0"
httpx = "^0.25.0"
openai = "^1.3.0"

[tool.poetry.group.dev.dependencies]
ruff = "^0.1.6"
mypy = "^1.7.0"
ipython = "^8.17.0"

[build-system]
requires = ["poetry-core"]
build-backend = "poetry.core.masonry.api"
```

**Comparison to Node.js:**

| Node.js | Python (Poetry) |
|---------|-----------------|
| `package.json` | `pyproject.toml` |
| `package-lock.json` | `poetry.lock` |
| `npm install` | `poetry install` |
| `npm add express` | `poetry add fastapi` |
| `npm run dev` | `poetry run uvicorn main:app` |
| `npx` | `poetry run` |

### pipx: Install CLI Tools Globally

```bash
# Install pipx
brew install pipx
pipx ensurepath

# Install global CLI tools (isolated from projects)
pipx install ruff
pipx install ipython
pipx install poetry
pipx install httpie

# Now available globally
ruff --version
ipython
```

---

## Project Structure

### Standard Python Project Layout

```
my-project/
├── .venv/                  # Virtual environment (like node_modules)
├── src/
│   └── my_project/         # Main package (use underscores)
│       ├── __init__.py     # Makes it a package
│       ├── main.py         # Entry point
│       ├── config.py       # Configuration
│       ├── models/
│       │   ├── __init__.py
│       │   └── user.py
│       ├── services/
│       │   ├── __init__.py
│       │   └── api.py
│       └── utils/
│           ├── __init__.py
│           └── helpers.py
├── tests/                  # Tests mirror src structure
│   ├── __init__.py
│   ├── test_main.py
│   └── test_services.py
├── .env                    # Environment variables (gitignored)
├── .env.example            # Template
├── .gitignore
├── .python-version         # pyenv version
├── pyproject.toml          # Dependencies & config
├── poetry.lock             # Lock file
└── README.md
```

### `__init__.py` Files

**Critical concept:** `__init__.py` makes a directory a Python package.

```python
# src/my_project/__init__.py
"""My Project - AI-powered API."""

__version__ = "0.1.0"

# Export main classes/functions for easier imports
from my_project.models.user import User
from my_project.services.api import APIService

__all__ = ["User", "APIService"]
```

Now you can:
```python
# Instead of:
from my_project.models.user import User

# You can:
from my_project import User
```

### Environment Variables

```bash
# .env file
DATABASE_URL=postgresql://localhost/mydb
API_KEY=sk-1234567890
DEBUG=True
```

```python
# Using python-dotenv (add with: poetry add python-dotenv)
from dotenv import load_dotenv
import os

load_dotenv()  # Load .env file

api_key = os.getenv("API_KEY")
debug = os.getenv("DEBUG", "False") == "True"
```

**Comparison to Node.js:**
```javascript
// Node.js
require('dotenv').config();
const apiKey = process.env.API_KEY;
```

```python
# Python
from dotenv import load_dotenv
import os

load_dotenv()
api_key = os.getenv("API_KEY")
```

---

## Development Tools

### 1. Ruff: Lightning-Fast Linter & Formatter

**Ruff** replaces `black`, `isort`, `flake8`, and more. It's 10-100x faster.

```bash
# Install
poetry add --group dev ruff

# Configuration in pyproject.toml
```

```toml
[tool.ruff]
line-length = 100
target-version = "py310"

[tool.ruff.lint]
select = [
    "E",    # pycodestyle errors
    "W",    # pycodestyle warnings
    "F",    # pyflakes
    "I",    # isort
    "B",    # flake8-bugbear
    "C4",   # flake8-comprehensions
    "UP",   # pyupgrade
]
ignore = ["E501"]  # Line too long

[tool.ruff.format]
quote-style = "double"
indent-style = "space"
```

```bash
# Check code
ruff check .

# Auto-fix issues
ruff check --fix .

# Format code
ruff format .
```

### 2. mypy: Static Type Checker

```bash
# Install
poetry add --group dev mypy
```

```toml
# pyproject.toml
[tool.mypy]
python_version = "3.10"
strict = true
warn_return_any = true
warn_unused_configs = true
disallow_untyped_defs = true
```

```bash
# Check types
mypy src/
```

### 3. IPython: Enhanced REPL

```bash
# Install
poetry add --group dev ipython

# Use
ipython
```

Features:
- Syntax highlighting
- Tab completion
- Magic commands (`%timeit`, `%run`)
- Auto-reload modules

---

## IDE Setup

### VS Code Configuration

```json
// .vscode/settings.json
{
  "python.defaultInterpreterPath": "${workspaceFolder}/.venv/bin/python",
  "[python]": {
    "editor.defaultFormatter": "charliermarsh.ruff",
    "editor.formatOnSave": true,
    "editor.codeActionsOnSave": {
      "source.fixAll": "explicit",
      "source.organizeImports": "explicit"
    }
  },
  "python.linting.enabled": true,
  "python.linting.mypyEnabled": true,
  "ruff.enable": true
}
```

### Recommended Extensions

1. **Python** (Microsoft) - IntelliSense, debugging
2. **Ruff** - Linting & formatting
3. **Pylance** - Type checking, auto-complete
4. **Python Indent** - Smart indentation

---

## Quick Start Checklist

```bash
# 1. Install pyenv
brew install pyenv

# 2. Install Python
pyenv install 3.12.0
pyenv global 3.12.0

# 3. Install poetry
curl -sSL https://install.python-poetry.org | python3 -

# 4. Create new project
mkdir my-project && cd my-project
poetry init -n
poetry env use 3.12

# 5. Add dependencies
poetry add fastapi uvicorn[standard]
poetry add --group dev ruff mypy ipython

# 6. Create .gitignore
cat > .gitignore << EOF
.venv/
__pycache__/
*.pyc
.env
.DS_Store
EOF

# 7. Activate environment
poetry shell

# 8. Start coding!
```

---

## Summary

### Key Takeaways

1. **Use pyenv** for Python version management (like nvm)
2. **Always use virtual environments** (`.venv` directory)
3. **Use poetry** for modern dependency management (like npm/yarn)
4. **Use ruff** for linting/formatting (100x faster than alternatives)
5. **Use type hints + mypy** for type safety (like TypeScript)
6. **Follow standard project structure** (src layout with `__init__.py`)

### JavaScript → Python Tools Mapping

| Purpose | JavaScript | Python |
|---------|-----------|--------|
| Version Manager | nvm | pyenv |
| Package Manager | npm/yarn/pnpm | pip/poetry |
| Lock File | package-lock.json | poetry.lock |
| Config File | package.json | pyproject.toml |
| Linter | ESLint | ruff |
| Formatter | Prettier | ruff format |
| Type Checker | TypeScript | mypy |
| REPL | node | ipython |
| Task Runner | npm scripts | poetry run |

---

## Next Steps

**Practice Exercise:**

1. Set up a new Python project with poetry
2. Add FastAPI and uvicorn dependencies
3. Configure ruff and mypy
4. Create a basic "Hello World" API
5. Run it with `poetry run uvicorn main:app --reload`

**Next Module:** [Core Syntax: JavaScript to Python](./02-core-syntax.md)
