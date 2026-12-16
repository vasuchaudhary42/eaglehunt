# Module 12: Data Processing with Pandas

## Introduction

Pandas is the go-to library for data manipulation in Python. This module covers DataFrames, data cleaning, transformation, and analysis - essential skills for AI/ML work.

## Table of Contents
1. [Pandas Basics](#pandas-basics)
2. [Reading & Writing Data](#reading--writing-data)
3. [Data Selection & Filtering](#data-selection--filtering)
4. [Data Transformation](#data-transformation)
5. [Grouping & Aggregation](#grouping--aggregation)
6. [Handling Missing Data](#handling-missing-data)
7. [Merging & Joining](#merging--joining)

---

## Pandas Basics

### Installation

```bash
poetry add pandas numpy
```

### Series (1D labeled array)

```python
import pandas as pd
import numpy as np

# Create Series
s = pd.Series([1, 2, 3, 4, 5])
print(s)
# 0    1
# 1    2
# 2    3
# 3    4
# 4    5

# With custom index
s = pd.Series([1, 2, 3], index=["a", "b", "c"])
print(s["b"])  # 2

# From dictionary
s = pd.Series({"a": 1, "b": 2, "c": 3})
```

### DataFrame (2D labeled data structure)

```python
# From dictionary
data = {
    "name": ["Alice", "Bob", "Charlie"],
    "age": [25, 30, 35],
    "city": ["NYC", "LA", "Chicago"]
}
df = pd.DataFrame(data)

print(df)
#       name  age     city
# 0    Alice   25      NYC
# 1      Bob   30       LA
# 2  Charlie   35  Chicago

# From list of dictionaries (like JSON)
data = [
    {"name": "Alice", "age": 25, "city": "NYC"},
    {"name": "Bob", "age": 30, "city": "LA"}
]
df = pd.DataFrame(data)

# Basic info
df.shape  # (3, 3) - rows, columns
df.columns  # Index(['name', 'age', 'city'])
df.index  # RangeIndex(start=0, stop=3, step=1)
df.dtypes  # Data types of each column
df.info()  # Detailed info
df.describe()  # Statistical summary
```

---

## Reading & Writing Data

### CSV

```python
import pandas as pd

# Read CSV
df = pd.read_csv("data.csv")

# With custom options
df = pd.read_csv(
    "data.csv",
    sep=",",  # Delimiter
    header=0,  # Row to use as column names
    index_col=0,  # Column to use as index
    usecols=["name", "age"],  # Only read specific columns
    dtype={"age": int},  # Specify data types
    na_values=["NA", "null"],  # Additional null values
    parse_dates=["created_at"]  # Parse as datetime
)

# Write CSV
df.to_csv("output.csv", index=False)
```

### JSON

```python
# Read JSON
df = pd.read_json("data.json")

# From JSON string
json_str = '[{"name": "Alice", "age": 25}]'
df = pd.read_json(json_str)

# Write JSON
df.to_json("output.json", orient="records", indent=2)

# Orient options:
# - "records": [{col: val}, ...] (default)
# - "split": {"columns": [...], "data": [...]}
# - "index": {index: {col: val}}
```

### Excel

```bash
poetry add openpyxl  # For .xlsx
```

```python
# Read Excel
df = pd.read_excel("data.xlsx", sheet_name="Sheet1")

# Write Excel
df.to_excel("output.xlsx", sheet_name="Data", index=False)

# Multiple sheets
with pd.ExcelWriter("output.xlsx") as writer:
    df1.to_excel(writer, sheet_name="Sheet1")
    df2.to_excel(writer, sheet_name="Sheet2")
```

### SQL Database

```bash
poetry add sqlalchemy psycopg2-binary
```

```python
from sqlalchemy import create_engine

engine = create_engine("postgresql://user:pass@localhost/db")

# Read from database
df = pd.read_sql("SELECT * FROM users", engine)
df = pd.read_sql_table("users", engine)
df = pd.read_sql_query("SELECT * FROM users WHERE age > 25", engine)

# Write to database
df.to_sql("users", engine, if_exists="replace", index=False)
# if_exists: "fail", "replace", "append"
```

---

## Data Selection & Filtering

### Selecting Columns

```python
import pandas as pd

df = pd.DataFrame({
    "name": ["Alice", "Bob", "Charlie"],
    "age": [25, 30, 35],
    "city": ["NYC", "LA", "Chicago"]
})

# Single column (returns Series)
df["name"]
df.name  # Dot notation (if column name is valid Python identifier)

# Multiple columns (returns DataFrame)
df[["name", "age"]]

# Select by position
df.iloc[:, 0]  # First column
df.iloc[:, [0, 2]]  # First and third columns
```

### Selecting Rows

```python
# By index
df.iloc[0]  # First row
df.iloc[0:2]  # First two rows
df.iloc[[0, 2]]  # First and third rows

# By label
df.loc[0]  # Row with index label 0
df.loc[0:2]  # Rows 0 to 2 (inclusive!)

# Head and tail
df.head()  # First 5 rows
df.head(10)  # First 10 rows
df.tail()  # Last 5 rows
```

### Boolean Indexing (Filtering)

```python
# Filter rows
df[df["age"] > 25]
df[df["city"] == "NYC"]
df[df["name"].str.startswith("A")]

# Multiple conditions
df[(df["age"] > 25) & (df["city"] == "NYC")]  # AND
df[(df["age"] < 25) | (df["age"] > 35)]  # OR
df[~(df["age"] == 30)]  # NOT

# isin
df[df["city"].isin(["NYC", "LA"])]

# String methods
df[df["name"].str.contains("li", case=False)]
df[df["name"].str.len() > 3]
```

### Complex Selection

```python
# Select specific rows and columns
df.loc[df["age"] > 25, ["name", "city"]]

# Using query (alternative syntax)
df.query("age > 25 and city == 'NYC'")
df.query("age > @min_age")  # Use variables with @
```

---

## Data Transformation

### Adding/Modifying Columns

```python
# Add new column
df["full_name"] = df["first_name"] + " " + df["last_name"]
df["age_next_year"] = df["age"] + 1

# Conditional column
df["age_group"] = df["age"].apply(
    lambda x: "young" if x < 30 else "old"
)

# Using np.where (vectorized, faster)
import numpy as np
df["age_group"] = np.where(df["age"] < 30, "young", "old")

# Using pd.cut (binning)
df["age_group"] = pd.cut(
    df["age"],
    bins=[0, 25, 35, 100],
    labels=["young", "middle", "old"]
)

# Modify existing column
df["age"] = df["age"] + 1

# Drop columns
df.drop(columns=["age_group"], inplace=True)
# Or
df = df.drop(columns=["age_group"])
```

### Apply Functions

```python
# Apply to column
df["name_upper"] = df["name"].apply(str.upper)

# Custom function
def categorize_age(age):
    if age < 30:
        return "young"
    elif age < 40:
        return "middle"
    return "old"

df["age_category"] = df["age"].apply(categorize_age)

# Apply to entire DataFrame
df_normalized = df.apply(lambda x: (x - x.mean()) / x.std())

# Map (dictionary mapping)
city_codes = {"NYC": "NY", "LA": "CA", "Chicago": "IL"}
df["state"] = df["city"].map(city_codes)
```

### Sorting

```python
# Sort by column
df.sort_values("age")  # Ascending
df.sort_values("age", ascending=False)  # Descending

# Sort by multiple columns
df.sort_values(["city", "age"], ascending=[True, False])

# Sort by index
df.sort_index()
```

### Renaming

```python
# Rename columns
df.rename(columns={"name": "full_name", "age": "years"}, inplace=True)

# Or
df.columns = ["full_name", "years", "location"]

# Rename with function
df.columns = df.columns.str.upper()
df.columns = df.columns.str.replace(" ", "_")
```

---

## Grouping & Aggregation

### GroupBy Basics

```python
# Group by single column
grouped = df.groupby("city")

# Aggregate
grouped.mean()  # Mean of all numeric columns
grouped["age"].mean()  # Mean age per city
grouped["age"].sum()
grouped["age"].count()

# Multiple aggregations
grouped.agg({
    "age": ["mean", "min", "max"],
    "salary": ["sum", "mean"]
})

# Custom aggregation
grouped["age"].agg(lambda x: x.max() - x.min())
```

### Advanced GroupBy

```python
# Group by multiple columns
df.groupby(["city", "department"])["salary"].mean()

# Apply custom function
def age_range(series):
    return series.max() - series.min()

df.groupby("city")["age"].apply(age_range)

# Transform (keep original shape)
df["age_normalized"] = df.groupby("city")["age"].transform(
    lambda x: (x - x.mean()) / x.std()
)

# Filter groups
df.groupby("city").filter(lambda x: x["age"].mean() > 30)
```

### Pivot Tables

```python
# Pivot table
pivot = df.pivot_table(
    values="salary",
    index="city",
    columns="department",
    aggfunc="mean",
    fill_value=0
)

# Multiple aggregations
pivot = df.pivot_table(
    values="salary",
    index="city",
    columns="department",
    aggfunc=["mean", "count"]
)
```

---

## Handling Missing Data

### Detecting Missing Data

```python
# Check for null values
df.isnull()  # Boolean DataFrame
df.isna()  # Alias for isnull()

# Count null values
df.isnull().sum()  # Per column
df.isnull().sum().sum()  # Total

# Check if any nulls exist
df.isnull().any()  # Per column
df.isnull().any().any()  # Entire DataFrame
```

### Handling Missing Data

```python
# Drop rows with any null
df.dropna()

# Drop rows where specific columns are null
df.dropna(subset=["age", "city"])

# Drop columns with any null
df.dropna(axis=1)

# Fill null values
df.fillna(0)  # Fill with 0
df.fillna({"age": 0, "city": "Unknown"})  # Fill different values

# Forward fill
df.fillna(method="ffill")  # Use previous value

# Backward fill
df.fillna(method="bfill")  # Use next value

# Fill with mean/median
df["age"].fillna(df["age"].mean(), inplace=True)
df["age"].fillna(df["age"].median(), inplace=True)

# Interpolate
df["age"].interpolate()
```

---

## Merging & Joining

### Concat (Stack DataFrames)

```python
# Vertical concat (add rows)
df3 = pd.concat([df1, df2], ignore_index=True)

# Horizontal concat (add columns)
df3 = pd.concat([df1, df2], axis=1)
```

### Merge (SQL-style joins)

```python
df1 = pd.DataFrame({
    "user_id": [1, 2, 3],
    "name": ["Alice", "Bob", "Charlie"]
})

df2 = pd.DataFrame({
    "user_id": [1, 2, 4],
    "city": ["NYC", "LA", "Chicago"]
})

# Inner join (default)
merged = pd.merge(df1, df2, on="user_id")
# Only rows where user_id exists in both

# Left join
merged = pd.merge(df1, df2, on="user_id", how="left")
# All rows from df1, matched with df2 where possible

# Right join
merged = pd.merge(df1, df2, on="user_id", how="right")

# Outer join
merged = pd.merge(df1, df2, on="user_id", how="outer")
# All rows from both DataFrames

# Join on different column names
merged = pd.merge(
    df1, df2,
    left_on="user_id",
    right_on="id",
    how="inner"
)
```

### Join (Index-based merge)

```python
df1 = df1.set_index("user_id")
df2 = df2.set_index("user_id")

# Join on index
df1.join(df2, how="inner")
```

---

## Practical Examples

### Data Cleaning Pipeline

```python
import pandas as pd

# 1. Read data
df = pd.read_csv("dirty_data.csv")

# 2. Remove duplicates
df = df.drop_duplicates()

# 3. Handle missing values
df["age"].fillna(df["age"].median(), inplace=True)
df.dropna(subset=["email"], inplace=True)

# 4. Clean column names
df.columns = df.columns.str.lower().str.replace(" ", "_")

# 5. Convert data types
df["created_at"] = pd.to_datetime(df["created_at"])
df["age"] = df["age"].astype(int)

# 6. Remove outliers
df = df[df["age"].between(0, 120)]

# 7. Standardize strings
df["name"] = df["name"].str.strip().str.title()

# 8. Save cleaned data
df.to_csv("clean_data.csv", index=False)
```

### Analyzing User Data

```python
import pandas as pd

df = pd.read_csv("users.csv")

# Summary statistics
print(df.describe())

# Group by city
city_stats = df.groupby("city").agg({
    "age": ["mean", "min", "max"],
    "user_id": "count"
})

# Age distribution
age_bins = pd.cut(df["age"], bins=[0, 20, 30, 40, 50, 100])
age_dist = df.groupby(age_bins).size()

# Find top 10 cities by user count
top_cities = df["city"].value_counts().head(10)

# Calculate percentages
df["age_percentile"] = df["age"].rank(pct=True)
```

---

## Summary

### Essential Operations

```python
import pandas as pd

# Create DataFrame
df = pd.DataFrame(data)

# Read/Write
df = pd.read_csv("data.csv")
df.to_csv("output.csv", index=False)

# Selection
df["column"]  # Single column
df[["col1", "col2"]]  # Multiple columns
df[df["age"] > 25]  # Filter rows

# Transformation
df["new_col"] = df["old_col"].apply(func)
df.sort_values("column")
df.groupby("column").mean()

# Missing data
df.dropna()
df.fillna(0)

# Merging
pd.merge(df1, df2, on="key")
pd.concat([df1, df2])
```

### Common Patterns

| Task | Code |
|------|------|
| Read CSV | `pd.read_csv("file.csv")` |
| Filter rows | `df[df["col"] > value]` |
| Group & aggregate | `df.groupby("col").mean()` |
| Add column | `df["new"] = df["old"] * 2` |
| Sort | `df.sort_values("col")` |
| Drop nulls | `df.dropna()` |
| Fill nulls | `df.fillna(0)` |
| Merge | `pd.merge(df1, df2, on="id")` |

### Performance Tips

1. **Use vectorized operations** instead of loops
2. **Use query()** for complex filters
3. **Use categorical dtype** for string columns with few unique values
4. **Use chunks** for large files: `pd.read_csv("file.csv", chunksize=10000)`
5. **Avoid chained indexing**: Use `.loc` or `.iloc`

---

**Next Module:** [Best Practices & Code Quality](./13-best-practices.md)
