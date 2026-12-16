# Module 11: AI/ML Libraries & LLMs

## Introduction

Python dominates the AI/ML landscape. This module covers working with LLMs (OpenAI, Anthropic, etc.), LangChain, vector databases, and building production AI applications.

## Table of Contents
1. [LLM APIs (OpenAI, Anthropic)](#llm-apis-openai-anthropic)
2. [LangChain Fundamentals](#langchain-fundamentals)
3. [Vector Databases](#vector-databases)
4. [RAG (Retrieval Augmented Generation)](#rag-retrieval-augmented-generation)
5. [Prompt Engineering](#prompt-engineering)
6. [Production AI Patterns](#production-ai-patterns)

---

## LLM APIs (OpenAI, Anthropic)

### OpenAI SDK

```bash
poetry add openai
```

```python
from openai import OpenAI

client = OpenAI(api_key="your-api-key")

# Chat completion
response = client.chat.completions.create(
    model="gpt-4",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What is Python?"}
    ],
    temperature=0.7,
    max_tokens=500
)

print(response.choices[0].message.content)
```

### Streaming Responses

```python
from openai import OpenAI

client = OpenAI()

stream = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Write a story"}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="")
```

### Function Calling

```python
import json
from openai import OpenAI

client = OpenAI()

# Define functions
functions = [
    {
        "name": "get_weather",
        "description": "Get weather for a location",
        "parameters": {
            "type": "object",
            "properties": {
                "location": {
                    "type": "string",
                    "description": "City name"
                },
                "unit": {
                    "type": "string",
                    "enum": ["celsius", "fahrenheit"]
                }
            },
            "required": ["location"]
        }
    }
]

# Make request
response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "What's the weather in NYC?"}],
    functions=functions,
    function_call="auto"
)

# Handle function call
message = response.choices[0].message
if message.function_call:
    function_name = message.function_call.name
    arguments = json.loads(message.function_call.arguments)

    # Call actual function
    if function_name == "get_weather":
        weather_data = get_weather(**arguments)

        # Send result back to model
        second_response = client.chat.completions.create(
            model="gpt-4",
            messages=[
                {"role": "user", "content": "What's the weather in NYC?"},
                message,
                {
                    "role": "function",
                    "name": function_name,
                    "content": json.dumps(weather_data)
                }
            ]
        )
        print(second_response.choices[0].message.content)
```

### Anthropic Claude SDK

```bash
poetry add anthropic
```

```python
from anthropic import Anthropic

client = Anthropic(api_key="your-api-key")

# Chat completion
message = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "What is Python?"}
    ]
)

print(message.content[0].text)
```

### Async LLM Calls

```python
import asyncio
from openai import AsyncOpenAI

client = AsyncOpenAI()

async def get_completion(prompt: str) -> str:
    response = await client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content

async def main():
    # Concurrent API calls
    prompts = [
        "Explain async programming",
        "What is a decorator?",
        "Describe FastAPI"
    ]

    results = await asyncio.gather(*[
        get_completion(prompt) for prompt in prompts
    ])

    for prompt, result in zip(prompts, results):
        print(f"\nQ: {prompt}")
        print(f"A: {result}\n")

asyncio.run(main())
```

---

## LangChain Fundamentals

### Installation

```bash
poetry add langchain langchain-openai langchain-anthropic
```

### Basic Chain

```python
from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from langchain.schema.output_parser import StrOutputParser

# Initialize LLM
llm = ChatOpenAI(model="gpt-4", temperature=0.7)

# Create prompt template
prompt = ChatPromptTemplate.from_template(
    "Tell me a {adjective} joke about {subject}"
)

# Create chain
chain = prompt | llm | StrOutputParser()

# Run chain
result = chain.invoke({"adjective": "funny", "subject": "Python"})
print(result)
```

### Prompt Templates

```python
from langchain.prompts import PromptTemplate, ChatPromptTemplate
from langchain.prompts import SystemMessagePromptTemplate, HumanMessagePromptTemplate

# Simple template
template = PromptTemplate.from_template(
    "Translate '{text}' to {language}"
)

# Chat template
system_template = "You are a helpful {role}"
human_template = "{user_input}"

chat_prompt = ChatPromptTemplate.from_messages([
    ("system", system_template),
    ("human", human_template)
])

messages = chat_prompt.format_messages(
    role="translator",
    user_input="Hello, how are you?"
)
```

### LLMChain

```python
from langchain.chains import LLMChain
from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate

llm = ChatOpenAI()

prompt = ChatPromptTemplate.from_template(
    "Write a {length} paragraph about {topic}"
)

chain = LLMChain(llm=llm, prompt=prompt)

result = chain.run(length="short", topic="AI in Python")
print(result)
```

### Sequential Chains

```python
from langchain.chains import SequentialChain, LLMChain
from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate

llm = ChatOpenAI()

# Chain 1: Generate outline
outline_prompt = ChatPromptTemplate.from_template(
    "Create an outline for an article about {topic}"
)
outline_chain = LLMChain(
    llm=llm,
    prompt=outline_prompt,
    output_key="outline"
)

# Chain 2: Write article from outline
article_prompt = ChatPromptTemplate.from_template(
    "Write an article based on this outline:\n{outline}"
)
article_chain = LLMChain(
    llm=llm,
    prompt=article_prompt,
    output_key="article"
)

# Sequential chain
overall_chain = SequentialChain(
    chains=[outline_chain, article_chain],
    input_variables=["topic"],
    output_variables=["outline", "article"]
)

result = overall_chain({"topic": "Python for AI"})
print(result["article"])
```

### Memory

```python
from langchain.memory import ConversationBufferMemory
from langchain.chains import ConversationChain
from langchain_openai import ChatOpenAI

llm = ChatOpenAI()
memory = ConversationBufferMemory()

conversation = ConversationChain(
    llm=llm,
    memory=memory,
    verbose=True
)

# Conversation with memory
conversation.predict(input="Hi, my name is Vasu")
conversation.predict(input="What is 1+1?")
conversation.predict(input="What's my name?")  # Remembers "Vasu"
```

---

## Vector Databases

### Embeddings

```python
from openai import OpenAI

client = OpenAI()

def get_embedding(text: str) -> list[float]:
    response = client.embeddings.create(
        model="text-embedding-3-small",
        input=text
    )
    return response.data[0].embedding

# Generate embedding
embedding = get_embedding("Python is a programming language")
print(f"Embedding dimension: {len(embedding)}")  # 1536
```

### ChromaDB (Local Vector DB)

```bash
poetry add chromadb
```

```python
import chromadb
from chromadb.config import Settings

# Initialize ChromaDB
client = chromadb.Client(Settings(
    persist_directory="./chroma_db"
))

# Create collection
collection = client.create_collection(
    name="documents",
    metadata={"description": "My documents"}
)

# Add documents
collection.add(
    documents=[
        "Python is a programming language",
        "FastAPI is a web framework",
        "LangChain helps build LLM apps"
    ],
    metadatas=[
        {"source": "doc1"},
        {"source": "doc2"},
        {"source": "doc3"}
    ],
    ids=["id1", "id2", "id3"]
)

# Query
results = collection.query(
    query_texts=["web development"],
    n_results=2
)

print(results["documents"])
```

### Pinecone (Cloud Vector DB)

```bash
poetry add pinecone-client
```

```python
from pinecone import Pinecone, ServerlessSpec

# Initialize
pc = Pinecone(api_key="your-api-key")

# Create index
pc.create_index(
    name="documents",
    dimension=1536,  # OpenAI embedding size
    metric="cosine",
    spec=ServerlessSpec(cloud="aws", region="us-east-1")
)

# Get index
index = pc.Index("documents")

# Upsert vectors
index.upsert(
    vectors=[
        {
            "id": "doc1",
            "values": embedding_vector,  # 1536-dim vector
            "metadata": {"text": "Python is great", "source": "blog"}
        }
    ]
)

# Query
results = index.query(
    vector=query_embedding,
    top_k=5,
    include_metadata=True
)
```

---

## RAG (Retrieval Augmented Generation)

### Basic RAG Implementation

```python
from openai import OpenAI
import chromadb

client = OpenAI()
chroma_client = chromadb.Client()

# 1. Create vector store
collection = chroma_client.create_collection("knowledge_base")

# 2. Add documents
documents = [
    "Python was created by Guido van Rossum in 1991.",
    "Python is widely used for AI and machine learning.",
    "FastAPI is a modern Python web framework."
]

collection.add(
    documents=documents,
    ids=[f"doc{i}" for i in range(len(documents))]
)

# 3. RAG function
def rag_query(question: str) -> str:
    # Retrieve relevant docs
    results = collection.query(
        query_texts=[question],
        n_results=2
    )

    context = "\n".join(results["documents"][0])

    # Generate answer with context
    response = client.chat.completions.create(
        model="gpt-4",
        messages=[
            {
                "role": "system",
                "content": "Answer based on this context:\n" + context
            },
            {"role": "user", "content": question}
        ]
    )

    return response.choices[0].message.content

# Usage
answer = rag_query("When was Python created?")
print(answer)
```

### LangChain RAG

```python
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain.vectorstores import Chroma
from langchain.chains import RetrievalQA
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.document_loaders import TextLoader

# 1. Load documents
loader = TextLoader("document.txt")
documents = loader.load()

# 2. Split documents
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)
splits = text_splitter.split_documents(documents)

# 3. Create embeddings and vector store
embeddings = OpenAIEmbeddings()
vectorstore = Chroma.from_documents(
    documents=splits,
    embedding=embeddings,
    persist_directory="./chroma_db"
)

# 4. Create RAG chain
llm = ChatOpenAI(model="gpt-4")
qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    chain_type="stuff",
    retriever=vectorstore.as_retriever()
)

# 5. Query
result = qa_chain.run("What is the main topic of the document?")
print(result)
```

---

## Prompt Engineering

### Structured Output with Pydantic

```python
from openai import OpenAI
from pydantic import BaseModel

client = OpenAI()

class Product(BaseModel):
    name: str
    category: str
    price: float
    in_stock: bool

# Request structured output
completion = client.beta.chat.completions.parse(
    model="gpt-4",
    messages=[
        {"role": "system", "content": "Extract product information"},
        {"role": "user", "content": "iPhone 15 Pro is a smartphone priced at $999 and currently available"}
    ],
    response_format=Product
)

product = completion.choices[0].message.parsed
print(f"Name: {product.name}")
print(f"Price: ${product.price}")
```

### Few-Shot Prompting

```python
from openai import OpenAI

client = OpenAI()

def classify_sentiment(text: str) -> str:
    prompt = f"""
    Classify the sentiment of the following text as positive, negative, or neutral.

    Examples:
    Text: "I love this product!"
    Sentiment: positive

    Text: "This is terrible."
    Sentiment: negative

    Text: "It's okay."
    Sentiment: neutral

    Text: "{text}"
    Sentiment:
    """

    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}],
        temperature=0
    )

    return response.choices[0].message.content.strip()

print(classify_sentiment("This is amazing!"))  # positive
```

### Chain of Thought

```python
def solve_with_cot(problem: str) -> str:
    prompt = f"""
    Solve this problem step by step:

    Problem: {problem}

    Let's think through this step by step:
    1.
    """

    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}],
        temperature=0
    )

    return response.choices[0].message.content

result = solve_with_cot("If a car travels 60 km in 1 hour, how far does it travel in 2.5 hours?")
print(result)
```

---

## Production AI Patterns

### Retry with Exponential Backoff

```python
import time
from openai import OpenAI
from tenacity import retry, stop_after_attempt, wait_exponential

client = OpenAI()

@retry(
    stop=stop_after_attempt(3),
    wait=wait_exponential(multiplier=1, min=1, max=60)
)
def get_completion_with_retry(prompt: str) -> str:
    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content
```

### Rate Limiting

```python
import asyncio
from openai import AsyncOpenAI

class RateLimiter:
    def __init__(self, max_requests_per_minute: int):
        self.max_requests = max_requests_per_minute
        self.requests = []

    async def acquire(self):
        now = asyncio.get_event_loop().time()
        # Remove requests older than 1 minute
        self.requests = [t for t in self.requests if now - t < 60]

        if len(self.requests) >= self.max_requests:
            sleep_time = 60 - (now - self.requests[0])
            await asyncio.sleep(sleep_time)
            return await self.acquire()

        self.requests.append(now)

client = AsyncOpenAI()
limiter = RateLimiter(max_requests_per_minute=60)

async def get_completion_rate_limited(prompt: str) -> str:
    await limiter.acquire()
    response = await client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content
```

### Caching Responses

```python
from functools import lru_cache
import hashlib
import json

class LLMCache:
    def __init__(self):
        self.cache = {}

    def _get_cache_key(self, prompt: str, **kwargs) -> str:
        data = {"prompt": prompt, **kwargs}
        return hashlib.md5(json.dumps(data, sort_keys=True).encode()).hexdigest()

    def get(self, prompt: str, **kwargs):
        key = self._get_cache_key(prompt, **kwargs)
        return self.cache.get(key)

    def set(self, prompt: str, response: str, **kwargs):
        key = self._get_cache_key(prompt, **kwargs)
        self.cache[key] = response

cache = LLMCache()

def get_completion_cached(prompt: str) -> str:
    # Check cache
    cached = cache.get(prompt)
    if cached:
        print("Cache hit!")
        return cached

    # Call LLM
    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}]
    )
    result = response.choices[0].message.content

    # Store in cache
    cache.set(prompt, result)
    return result
```

### Cost Tracking

```python
class LLMCostTracker:
    # Pricing per 1M tokens
    PRICING = {
        "gpt-4": {"input": 30.0, "output": 60.0},
        "gpt-3.5-turbo": {"input": 0.5, "output": 1.5},
    }

    def __init__(self):
        self.total_cost = 0.0
        self.requests = []

    def track_request(self, model: str, input_tokens: int, output_tokens: int):
        pricing = self.PRICING[model]
        cost = (
            (input_tokens / 1_000_000) * pricing["input"] +
            (output_tokens / 1_000_000) * pricing["output"]
        )

        self.total_cost += cost
        self.requests.append({
            "model": model,
            "input_tokens": input_tokens,
            "output_tokens": output_tokens,
            "cost": cost
        })

        return cost

tracker = LLMCostTracker()

def get_completion_with_tracking(prompt: str) -> tuple[str, float]:
    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}]
    )

    cost = tracker.track_request(
        model="gpt-4",
        input_tokens=response.usage.prompt_tokens,
        output_tokens=response.usage.completion_tokens
    )

    return response.choices[0].message.content, cost

result, cost = get_completion_with_tracking("Hello, world!")
print(f"Response: {result}")
print(f"Cost: ${cost:.6f}")
print(f"Total cost: ${tracker.total_cost:.6f}")
```

---

## Summary

### Key Libraries

| Library | Purpose | Use Case |
|---------|---------|----------|
| `openai` | OpenAI API | GPT-4, embeddings |
| `anthropic` | Claude API | Claude models |
| `langchain` | LLM framework | Chains, RAG, agents |
| `chromadb` | Vector database | Local embeddings storage |
| `pinecone` | Vector database | Production embeddings |
| `tiktoken` | Token counting | Cost estimation |

### Best Practices

1. **Use async for concurrent requests** - Much faster
2. **Implement rate limiting** - Avoid API throttling
3. **Cache responses** - Save costs and latency
4. **Track costs** - Monitor spending
5. **Use structured output** - Pydantic models
6. **Implement retries** - Handle transient failures
7. **Use RAG for knowledge** - Better than fine-tuning
8. **Test prompts thoroughly** - Invest time in prompt engineering

### Quick Reference

```python
# OpenAI
from openai import OpenAI

client = OpenAI()
response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Hello"}]
)

# LangChain
from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate

llm = ChatOpenAI()
prompt = ChatPromptTemplate.from_template("Translate {text} to {language}")
chain = prompt | llm
result = chain.invoke({"text": "Hello", "language": "Spanish"})

# RAG
from langchain.vectorstores import Chroma
from langchain.chains import RetrievalQA

vectorstore = Chroma.from_documents(documents, embeddings)
qa = RetrievalQA.from_chain_type(llm, retriever=vectorstore.as_retriever())
answer = qa.run("Your question")
```

---

**Next Module:** [Data Processing with Pandas](./12-data-pandas.md)
