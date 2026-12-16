# Module 05: Pandas for Data Manipulation

> **Goal**: Master Pandas for data loading, cleaning, and preprocessing - the essential skills before any AI model training.

## Why Pandas for AI

**80% of AI work is data preparation:**
- Loading datasets (CSV, JSON, databases)
- Cleaning missing values
- Feature engineering
- Splitting train/test sets
- Exploratory data analysis (EDA)

**Pandas makes this easy.** Think of it as Excel + SQL + NumPy combined.

## Table of Contents
1. [DataFrames vs JS Objects/Arrays](#dataframes-vs-js-objectsarrays)
2. [Creating DataFrames](#creating-dataframes)
3. [Reading & Writing Data](#reading--writing-data)
4. [Data Exploration](#data-exploration)
5. [Selecting & Filtering](#selecting--filtering)
6. [Data Cleaning](#data-cleaning)
7. [Feature Engineering](#feature-engineering)
8. [Grouping & Aggregation](#grouping--aggregation)
9. [Merging & Joining](#merging--joining)
10. [AI Workflow Example](#ai-workflow-example)

---

## DataFrames vs JS Objects/Arrays

### JavaScript: Array of Objects

```javascript
const data = [
    { name: "Alice", age: 25, score: 85 },
    { name: "Bob", age: 30, score: 92 },
    { name: "Charlie", age: 35, score: 78 }
];

// Operations require manual loops
const names = data.map(d => d.name);
const avgScore = data.reduce((sum, d) => sum + d.score, 0) / data.length;
const adults = data.filter(d => d.age >= 30);
```

### Pandas: DataFrame

```python
import pandas as pd

# DataFrame: Table with rows and columns
df = pd.DataFrame({
    "name": ["Alice", "Bob", "Charlie"],
    "age": [25, 30, 35],
    "score": [85, 92, 78]
})

# Built-in operations
names = df["name"]              # Get column
avg_score = df["score"].mean()  # 85.0
adults = df[df["age"] >= 30]    # Filter rows
```

### What is a DataFrame?

```python
# DataFrame = 2D table with labeled rows and columns
df = pd.DataFrame({
    "name": ["Alice", "Bob", "Charlie"],
    "age": [25, 30, 35],
    "score": [85, 92, 78]
})

print(df)
#       name  age  score
# 0    Alice   25     85
# 1      Bob   30     92
# 2  Charlie   35     78

# Components:
print(df.columns)  # Index(['name', 'age', 'score'])
print(df.index)    # RangeIndex(start=0, stop=3, step=1)
print(df.values)   # NumPy array!
```

---

## Creating DataFrames

### From Dictionary

```python
# Column-oriented (most common)
df = pd.DataFrame({
    "name": ["Alice", "Bob", "Charlie"],
    "age": [25, 30, 35],
    "score": [85, 92, 78]
})

# Row-oriented
df = pd.DataFrame([
    {"name": "Alice", "age": 25, "score": 85},
    {"name": "Bob", "age": 30, "score": 92},
    {"name": "Charlie", "age": 35, "score": 78}
])
```

### From NumPy Array

```python
import numpy as np

data = np.array([
    [25, 85],
    [30, 92],
    [35, 78]
])

df = pd.DataFrame(data, columns=["age", "score"])
```

### From Lists

```python
# List of lists
data = [
    ["Alice", 25, 85],
    ["Bob", 30, 92],
    ["Charlie", 35, 78]
]

df = pd.DataFrame(data, columns=["name", "age", "score"])
```

---

## Reading & Writing Data

### Reading CSV (Most Common)

```python
# Read CSV file
df = pd.read_csv("data.csv")

# With options
df = pd.read_csv(
    "data.csv",
    sep=",",              # Delimiter
    header=0,             # Row with column names
    index_col=0,          # Column to use as row index
    usecols=["name", "age"],  # Only read specific columns
    dtype={"age": int},   # Specify types
    na_values=["NA", "missing"]  # Custom missing values
)

# Read from URL
df = pd.read_csv("https://example.com/data.csv")
```

### Writing CSV

```python
# Write to CSV
df.to_csv("output.csv", index=False)  # index=False to not write row numbers

# With options
df.to_csv(
    "output.csv",
    sep=",",
    header=True,
    index=False,
    encoding="utf-8"
)
```

### Other Formats

```python
# JSON
df = pd.read_json("data.json")
df.to_json("output.json", orient="records")

# Excel
df = pd.read_excel("data.xlsx", sheet_name="Sheet1")
df.to_excel("output.xlsx", sheet_name="Results", index=False)

# Parquet (efficient for large datasets)
df = pd.read_parquet("data.parquet")
df.to_parquet("output.parquet")

# SQL
import sqlite3
conn = sqlite3.connect("database.db")
df = pd.read_sql("SELECT * FROM users", conn)
df.to_sql("users", conn, if_exists="replace", index=False)

# NumPy
df.to_numpy()  # Convert to NumPy array
```

---

## Data Exploration

### Basic Info

```python
df = pd.read_csv("data.csv")

# Quick view
df.head()      # First 5 rows
df.head(10)    # First 10 rows
df.tail()      # Last 5 rows

# Shape
df.shape       # (1000, 10) - 1000 rows, 10 columns
len(df)        # 1000 rows

# Column info
df.columns     # Column names
df.dtypes      # Data types of each column
df.info()      # Detailed info: types, non-null counts, memory

# Summary statistics
df.describe()  # Mean, std, min, max, quartiles for numeric columns

# Specific column
df["age"].describe()
df["age"].mean()
df["age"].median()
df["age"].std()
df["age"].min()
df["age"].max()
```

### Value Counts

```python
# Count unique values
df["label"].value_counts()
# cat      150
# dog      100
# bird      50

# With percentages
df["label"].value_counts(normalize=True)
# cat     0.50
# dog     0.33
# bird    0.17

# Unique values
df["label"].unique()        # array(['cat', 'dog', 'bird'])
df["label"].nunique()       # 3
```

### Missing Data

```python
# Check for missing values
df.isnull()          # Boolean DataFrame
df.isnull().sum()    # Count per column

#  age       10
#  score      5
#  name       0

# Percentage missing
df.isnull().sum() / len(df) * 100

# Any missing in row?
df.isnull().any(axis=1)  # Boolean Series
```

---

## Selecting & Filtering

### Selecting Columns

```python
# Single column (returns Series)
df["name"]
df.name  # Alternative (if no spaces in column name)

# Multiple columns (returns DataFrame)
df[["name", "age"]]

# By position
df.iloc[:, 0]     # First column
df.iloc[:, [0, 2]]  # First and third columns
```

### Selecting Rows

```python
# By position (iloc)
df.iloc[0]         # First row
df.iloc[0:5]       # First 5 rows
df.iloc[[0, 2, 4]] # Specific rows

# By label (loc)
df.loc[0]          # Row with index 0
df.loc[0:5]        # Rows 0 through 5 (inclusive!)
```

### Filtering (Boolean Indexing)

```python
# Single condition
df[df["age"] > 30]
df[df["name"] == "Alice"]

# Multiple conditions
df[(df["age"] > 25) & (df["score"] > 80)]  # AND
df[(df["age"] < 25) | (df["score"] > 90)]  # OR
df[~(df["age"] < 25)]                       # NOT

# isin
df[df["name"].isin(["Alice", "Bob"])]

# String operations
df[df["name"].str.startswith("A")]
df[df["name"].str.contains("li")]
df[df["name"].str.len() > 5]

# AI example: Filter by confidence
predictions = pd.DataFrame({
    "image": ["img1", "img2", "img3"],
    "class": ["cat", "dog", "cat"],
    "confidence": [0.9, 0.6, 0.4]
})

confident = predictions[predictions["confidence"] > 0.5]
```

---

## Data Cleaning

### Handling Missing Values

```python
# Drop rows with any missing values
df_clean = df.dropna()

# Drop rows where specific columns are missing
df_clean = df.dropna(subset=["age", "score"])

# Drop columns with any missing values
df_clean = df.dropna(axis=1)

# Fill missing values
df_filled = df.fillna(0)  # Fill with 0
df_filled = df.fillna({"age": 0, "score": df["score"].mean()})

# Forward fill (use previous value)
df_filled = df.fillna(method="ffill")

# Backward fill
df_filled = df.fillna(method="bfill")

# Interpolate
df_filled = df.interpolate()

# AI common practice: Fill with mean/median
df["age"].fillna(df["age"].mean(), inplace=True)
df["score"].fillna(df["score"].median(), inplace=True)
```

### Removing Duplicates

```python
# Check for duplicates
df.duplicated()         # Boolean Series
df.duplicated().sum()   # Count

# Remove duplicates
df_unique = df.drop_duplicates()

# Based on specific columns
df_unique = df.drop_duplicates(subset=["name"])

# Keep first, last, or drop all
df.drop_duplicates(keep="first")   # Keep first occurrence
df.drop_duplicates(keep="last")    # Keep last occurrence
df.drop_duplicates(keep=False)     # Drop all duplicates
```

### Data Type Conversion

```python
# Convert column types
df["age"] = df["age"].astype(int)
df["score"] = df["score"].astype(float)
df["name"] = df["name"].astype(str)

# Convert to category (memory efficient for repeated values)
df["label"] = df["label"].astype("category")

# Convert to datetime
df["date"] = pd.to_datetime(df["date"])
```

### Renaming

```python
# Rename columns
df_renamed = df.rename(columns={
    "old_name": "new_name",
    "age": "Age",
    "score": "Score"
})

# Rename all columns
df.columns = ["Name", "Age", "Score"]

# Clean column names (common preprocessing)
df.columns = df.columns.str.lower().str.replace(" ", "_")
```

---

## Feature Engineering

### Creating New Columns

```python
# Simple operations
df["age_squared"] = df["age"] ** 2
df["is_adult"] = df["age"] >= 18
df["score_normalized"] = df["score"] / 100

# Conditional
df["grade"] = df["score"].apply(lambda x: "A" if x >= 90 else ("B" if x >= 80 else "C"))

# Using np.where (faster)
import numpy as np
df["grade"] = np.where(df["score"] >= 90, "A",
                  np.where(df["score"] >= 80, "B", "C"))

# Using cut (binning)
df["age_group"] = pd.cut(df["age"], bins=[0, 18, 30, 100], labels=["child", "young", "adult"])
```

### String Operations

```python
# Extract information from strings
df["email"] = ["alice@gmail.com", "bob@yahoo.com", "charlie@gmail.com"]

# Extract domain
df["domain"] = df["email"].str.split("@").str[1]

# Extract username
df["username"] = df["email"].str.split("@").str[0]

# String methods
df["name_upper"] = df["name"].str.upper()
df["name_length"] = df["name"].str.len()
df["has_alice"] = df["name"].str.contains("Alice")
```

### DateTime Operations

```python
df["date"] = pd.to_datetime(["2024-01-15", "2024-02-20", "2024-03-10"])

# Extract components
df["year"] = df["date"].dt.year
df["month"] = df["date"].dt.month
df["day"] = df["date"].dt.day
df["dayofweek"] = df["date"].dt.dayofweek  # Monday=0, Sunday=6
df["quarter"] = df["date"].dt.quarter

# Time differences
df["days_since"] = (pd.Timestamp.now() - df["date"]).dt.days
```

### Encoding Categorical Variables

```python
# Label encoding (ordinal)
from sklearn.preprocessing import LabelEncoder
le = LabelEncoder()
df["label_encoded"] = le.fit_transform(df["label"])

# One-hot encoding
df_encoded = pd.get_dummies(df, columns=["label"], prefix="label")
# Original: label = ["cat", "dog", "cat"]
# Result:   label_cat label_dog
#           1         0
#           0         1
#           1         0
```

---

## Grouping & Aggregation

### GroupBy (Like SQL GROUP BY)

```python
# Group by single column
grouped = df.groupby("label")

# Aggregation
grouped.mean()       # Mean of all numeric columns per group
grouped.sum()
grouped.count()
grouped.min()
grouped.max()

# Specific column
df.groupby("label")["score"].mean()

# Multiple aggregations
df.groupby("label").agg({
    "age": ["mean", "min", "max"],
    "score": ["mean", "std"]
})

# Multiple group columns
df.groupby(["label", "age_group"])["score"].mean()

# AI example: Accuracy per class
results = pd.DataFrame({
    "true_label": [0, 1, 0, 1, 0],
    "predicted": [0, 1, 1, 1, 0],
    "confidence": [0.9, 0.8, 0.6, 0.95, 0.85]
})

# Correct predictions per class
results["correct"] = results["true_label"] == results["predicted"]
accuracy_per_class = results.groupby("true_label")["correct"].mean()
```

### Pivot Tables

```python
# Pivot (reshape data)
pivot = df.pivot_table(
    values="score",
    index="label",
    columns="age_group",
    aggfunc="mean"
)

# Multiple aggregations
pivot = df.pivot_table(
    values="score",
    index="label",
    aggfunc=["mean", "count", "std"]
)
```

---

## Merging & Joining

### Merge (Like SQL JOIN)

```python
# Two DataFrames
users = pd.DataFrame({
    "user_id": [1, 2, 3],
    "name": ["Alice", "Bob", "Charlie"]
})

scores = pd.DataFrame({
    "user_id": [1, 2, 4],
    "score": [85, 92, 78]
})

# Inner join (default)
merged = pd.merge(users, scores, on="user_id")
#    user_id     name  score
# 0        1    Alice     85
# 1        2      Bob     92

# Left join (keep all from left)
merged = pd.merge(users, scores, on="user_id", how="left")
#    user_id     name  score
# 0        1    Alice   85.0
# 1        2      Bob   92.0
# 2        3  Charlie    NaN

# Outer join (keep all from both)
merged = pd.merge(users, scores, on="user_id", how="outer")

# Different column names
merged = pd.merge(users, scores, left_on="user_id", right_on="id")
```

### Concatenate

```python
# Vertical concatenation (stack rows)
df1 = pd.DataFrame({"A": [1, 2], "B": [3, 4]})
df2 = pd.DataFrame({"A": [5, 6], "B": [7, 8]})
combined = pd.concat([df1, df2], ignore_index=True)

# Horizontal concatenation (add columns)
combined = pd.concat([df1, df2], axis=1)
```

---

## AI Workflow Example

### Complete Preprocessing Pipeline

```python
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# 1. Load data
df = pd.read_csv("data.csv")

# 2. Explore
print(df.head())
print(df.info())
print(df.describe())

# 3. Handle missing values
df = df.dropna(subset=["target"])  # Drop rows with missing target
df["feature1"] = df["feature1"].fillna(df["feature1"].mean())

# 4. Remove duplicates
df = df.drop_duplicates()

# 5. Feature engineering
df["feature_ratio"] = df["feature1"] / df["feature2"]
df["feature_log"] = np.log1p(df["feature1"])  # log(1 + x)

# 6. Encode categorical
df = pd.get_dummies(df, columns=["category"], drop_first=True)

# 7. Split features and target
X = df.drop("target", axis=1)
y = df["target"]

# 8. Train/test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# 9. Scale features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# 10. Convert to NumPy for PyTorch
X_train_np = X_train_scaled
y_train_np = y_train.values

print(f"Train shape: {X_train_np.shape}")
print(f"Test shape: {X_test_scaled.shape}")
```

---

## Practice Exercises

### Exercise 1: Data Cleaning

```python
# Given messy data, clean it
data = {
    "Name": ["Alice", "Bob", None, "Charlie", "Alice"],
    "Age": [25, None, 30, 35, 25],
    "Score": [85, 92, None, 78, 85]
}
df = pd.DataFrame(data)

# Tasks:
# 1. Remove duplicates
# 2. Fill missing ages with mean
# 3. Drop rows with missing scores
# 4. Create "age_group" column (young: <30, adult: >=30)
```

<details>
<summary>Solution</summary>

```python
# 1. Remove duplicates
df = df.drop_duplicates()

# 2. Fill missing ages
df["Age"].fillna(df["Age"].mean(), inplace=True)

# 3. Drop missing scores
df = df.dropna(subset=["Score"])

# 4. Create age_group
df["age_group"] = df["Age"].apply(lambda x: "young" if x < 30 else "adult")
```
</details>

---

## Summary

### Key Takeaways

1. **DataFrames** = SQL tables in Python
2. **read_csv/to_csv** for data loading
3. **Boolean indexing** for filtering
4. **fillna/dropna** for missing values
5. **groupby** for aggregation
6. **merge** for joining datasets
7. **get_dummies** for encoding
8. Always **explore data first** (head, info, describe)

### Pandas → NumPy Bridge

```python
# Pandas to NumPy
numpy_array = df.values
numpy_array = df.to_numpy()

# Specific column
arr = df["column"].values

# NumPy to Pandas
df = pd.DataFrame(numpy_array, columns=["A", "B", "C"])
```

---

## Next Steps

You can now load, clean, and prepare data for AI models. Next, we'll learn **AI-specific Python patterns** - shape thinking, batch processing, and data pipelines.

**Ready?** → [Module 06: AI-Specific Python Concepts](./06-python-for-ai-concepts.md)

**Need more practice?**
1. Load a Kaggle dataset and explore it
2. Clean missing values and outliers
3. Create new features from existing ones
4. Split into train/val/test sets
5. Export preprocessed data

**Data preprocessing is 80% of AI work. Master Pandas, save countless hours.**
