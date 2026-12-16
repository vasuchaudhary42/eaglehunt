# Module 14: Final Projects

## Introduction

Apply everything you've learned by building production-ready projects. Each project combines multiple concepts from the course and solves real-world problems.

## Table of Contents
1. [Project 1: CLI Tool with AI](#project-1-cli-tool-with-ai)
2. [Project 2: RAG-Powered Chatbot API](#project-2-rag-powered-chatbot-api)
3. [Project 3: Data Pipeline & Analysis](#project-3-data-pipeline--analysis)
4. [Project 4: Full-Stack AI Application](#project-4-full-stack-ai-application)
5. [Next Steps](#next-steps)

---

## Project 1: CLI Tool with AI

### Overview

Build a command-line tool that uses AI to help with development tasks.

**Skills Used:**
- CLI argument parsing
- OpenAI API
- File I/O
- Error handling
- Configuration management

### Project: AI Code Reviewer

```python
# ai_reviewer.py
"""
AI-powered code reviewer CLI tool.

Usage:
    python ai_reviewer.py review file.py
    python ai_reviewer.py explain file.py --function=my_function
    python ai_reviewer.py test file.py
"""

import click
from pathlib import Path
from openai import OpenAI
from pydantic_settings import BaseSettings
import sys

class Settings(BaseSettings):
    openai_api_key: str

    class Config:
        env_file = ".env"

settings = Settings()
client = OpenAI(api_key=settings.openai_api_key)

@click.group()
def cli():
    """AI Code Reviewer - Your AI pair programmer."""
    pass

@cli.command()
@click.argument("filepath", type=click.Path(exists=True))
def review(filepath: str):
    """Review code and provide suggestions."""
    code = Path(filepath).read_text()

    prompt = f"""
    Review this Python code and provide:
    1. Code quality issues
    2. Potential bugs
    3. Performance improvements
    4. Best practice violations

    Code:
    ```python
    {code}
    ```
    """

    click.echo("Reviewing code...")

    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3
    )

    click.echo("\n=== Review Results ===")
    click.echo(response.choices[0].message.content)

@cli.command()
@click.argument("filepath", type=click.Path(exists=True))
@click.option("--function", help="Specific function to explain")
def explain(filepath: str, function: str):
    """Explain code functionality."""
    code = Path(filepath).read_text()

    if function:
        prompt = f"Explain what the '{function}' function does in this code:\n\n{code}"
    else:
        prompt = f"Explain what this code does:\n\n{code}"

    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}]
    )

    click.echo(response.choices[0].message.content)

@cli.command()
@click.argument("filepath", type=click.Path(exists=True))
def test(filepath: str):
    """Generate unit tests for code."""
    code = Path(filepath).read_text()

    prompt = f"""
    Generate comprehensive pytest unit tests for this Python code:

    ```python
    {code}
    ```

    Include:
    - Normal cases
    - Edge cases
    - Error cases
    - Fixtures if needed
    """

    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}]
    )

    # Save tests to file
    test_file = Path(filepath).stem
    output_path = Path(f"test_{test_file}.py")
    output_path.write_text(response.choices[0].message.content)

    click.echo(f"Tests written to {output_path}")

if __name__ == "__main__":
    cli()
```

### Extensions

1. **Add commit message generation** - Analyze git diff and generate commit messages
2. **Code refactoring suggestions** - Suggest refactorings with diffs
3. **Documentation generation** - Auto-generate docstrings
4. **Security scanner** - Detect potential security issues

---

## Project 2: RAG-Powered Chatbot API

### Overview

Build a FastAPI backend that uses RAG to answer questions about your documentation.

**Skills Used:**
- FastAPI
- Vector databases (ChromaDB)
- LangChain
- Async programming
- Pydantic models

### Project Structure

```
rag-chatbot-api/
├── src/
│   └── chatbot/
│       ├── __init__.py
│       ├── main.py
│       ├── config.py
│       ├── models.py
│       ├── services/
│       │   ├── __init__.py
│       │   ├── embeddings.py
│       │   └── rag.py
│       └── api/
│           ├── __init__.py
│           └── routes.py
├── data/
│   └── documents/
├── tests/
├── .env.example
├── pyproject.toml
└── README.md
```

### Implementation

```python
# config.py
from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    openai_api_key: str
    chroma_persist_directory: str = "./chroma_db"
    app_name: str = "RAG Chatbot API"

    class Config:
        env_file = ".env"

@lru_cache
def get_settings() -> Settings:
    return Settings()

# models.py
from pydantic import BaseModel

class Query(BaseModel):
    question: str
    max_sources: int = 3

class Answer(BaseModel):
    answer: str
    sources: list[dict]

class DocumentUpload(BaseModel):
    content: str
    metadata: dict = {}

# services/rag.py
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain.vectorstores import Chroma
from langchain.chains import RetrievalQA
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.docstore.document import Document

class RAGService:
    def __init__(self, persist_directory: str, api_key: str):
        self.embeddings = OpenAIEmbeddings(openai_api_key=api_key)
        self.vectorstore = Chroma(
            persist_directory=persist_directory,
            embedding_function=self.embeddings
        )
        self.llm = ChatOpenAI(
            model="gpt-4",
            temperature=0,
            openai_api_key=api_key
        )

    def add_documents(self, texts: list[str], metadatas: list[dict] = None):
        """Add documents to vector store."""
        text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=200
        )

        docs = [Document(page_content=text, metadata=meta or {})
                for text, meta in zip(texts, metadatas or [{}] * len(texts))]

        splits = text_splitter.split_documents(docs)
        self.vectorstore.add_documents(splits)

    def query(self, question: str, max_sources: int = 3) -> dict:
        """Query the RAG system."""
        # Retrieve relevant documents
        docs = self.vectorstore.similarity_search(question, k=max_sources)

        # Build context
        context = "\n\n".join([doc.page_content for doc in docs])

        # Generate answer
        prompt = f"""
        Answer the question based on the following context. If you cannot answer
        based on the context, say so.

        Context:
        {context}

        Question: {question}

        Answer:
        """

        response = self.llm.invoke(prompt)

        return {
            "answer": response.content,
            "sources": [
                {
                    "content": doc.page_content[:200] + "...",
                    "metadata": doc.metadata
                }
                for doc in docs
            ]
        }

# main.py
from fastapi import FastAPI, Depends, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from config import get_settings, Settings
from models import Query, Answer, DocumentUpload
from services.rag import RAGService
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="RAG Chatbot API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_rag_service(settings: Settings = Depends(get_settings)) -> RAGService:
    return RAGService(
        persist_directory=settings.chroma_persist_directory,
        api_key=settings.openai_api_key
    )

@app.post("/query", response_model=Answer)
async def query_chatbot(
    query: Query,
    rag_service: RAGService = Depends(get_rag_service)
):
    """Query the chatbot."""
    try:
        result = rag_service.query(query.question, query.max_sources)
        return Answer(**result)
    except Exception as e:
        logger.error(f"Query failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/documents")
async def add_document(
    doc: DocumentUpload,
    rag_service: RAGService = Depends(get_rag_service)
):
    """Add a document to the knowledge base."""
    try:
        rag_service.add_documents([doc.content], [doc.metadata])
        return {"status": "success", "message": "Document added"}
    except Exception as e:
        logger.error(f"Document upload failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/documents/upload")
async def upload_file(
    file: UploadFile,
    rag_service: RAGService = Depends(get_rag_service)
):
    """Upload a file to the knowledge base."""
    try:
        content = (await file.read()).decode("utf-8")
        rag_service.add_documents(
            [content],
            [{"filename": file.filename}]
        )
        return {"status": "success", "filename": file.filename}
    except Exception as e:
        logger.error(f"File upload failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

### Extensions

1. **Add conversation history** - Remember previous messages
2. **User authentication** - JWT auth for different users
3. **Rate limiting** - Limit API calls per user
4. **Caching** - Cache common queries
5. **WebSocket support** - Real-time streaming responses

---

## Project 3: Data Pipeline & Analysis

### Overview

Build a data pipeline that fetches, processes, and analyzes data.

**Skills Used:**
- Async programming
- Pandas
- Data visualization
- CSV/JSON handling
- Error handling

### Project: GitHub Analytics Dashboard

```python
# github_analytics.py
"""
GitHub repository analytics pipeline.

Fetches data from GitHub API, processes it, and generates insights.
"""

import asyncio
import httpx
import pandas as pd
from datetime import datetime, timedelta
from pathlib import Path
import json

class GitHubAnalytics:
    def __init__(self, token: str):
        self.token = token
        self.base_url = "https://api.github.com"

    async def fetch_repo_data(self, owner: str, repo: str) -> dict:
        """Fetch repository information."""
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{self.base_url}/repos/{owner}/{repo}",
                headers={"Authorization": f"token {self.token}"}
            )
            response.raise_for_status()
            return response.json()

    async def fetch_commits(
        self,
        owner: str,
        repo: str,
        since: datetime
    ) -> list[dict]:
        """Fetch commits since a date."""
        commits = []
        page = 1

        async with httpx.AsyncClient() as client:
            while True:
                response = await client.get(
                    f"{self.base_url}/repos/{owner}/{repo}/commits",
                    headers={"Authorization": f"token {self.token}"},
                    params={
                        "since": since.isoformat(),
                        "page": page,
                        "per_page": 100
                    }
                )
                response.raise_for_status()

                page_commits = response.json()
                if not page_commits:
                    break

                commits.extend(page_commits)
                page += 1

        return commits

    async def fetch_issues(self, owner: str, repo: str) -> list[dict]:
        """Fetch all issues."""
        issues = []
        page = 1

        async with httpx.AsyncClient() as client:
            while True:
                response = await client.get(
                    f"{self.base_url}/repos/{owner}/{repo}/issues",
                    headers={"Authorization": f"token {self.token}"},
                    params={"state": "all", "page": page, "per_page": 100}
                )
                response.raise_for_status()

                page_issues = response.json()
                if not page_issues:
                    break

                issues.extend(page_issues)
                page += 1

        return issues

    def process_commits(self, commits: list[dict]) -> pd.DataFrame:
        """Process commits into DataFrame."""
        data = []
        for commit in commits:
            data.append({
                "sha": commit["sha"],
                "message": commit["commit"]["message"],
                "author": commit["commit"]["author"]["name"],
                "date": commit["commit"]["author"]["date"],
                "additions": commit.get("stats", {}).get("additions", 0),
                "deletions": commit.get("stats", {}).get("deletions", 0)
            })

        df = pd.DataFrame(data)
        df["date"] = pd.to_datetime(df["date"])
        return df

    def analyze_commits(self, df: pd.DataFrame) -> dict:
        """Generate commit insights."""
        return {
            "total_commits": len(df),
            "unique_authors": df["author"].nunique(),
            "top_authors": df["author"].value_counts().head(5).to_dict(),
            "commits_by_date": df.groupby(df["date"].dt.date).size().to_dict(),
            "total_additions": df["additions"].sum(),
            "total_deletions": df["deletions"].sum()
        }

    def process_issues(self, issues: list[dict]) -> pd.DataFrame:
        """Process issues into DataFrame."""
        data = []
        for issue in issues:
            # Skip pull requests
            if "pull_request" in issue:
                continue

            data.append({
                "number": issue["number"],
                "title": issue["title"],
                "state": issue["state"],
                "created_at": issue["created_at"],
                "closed_at": issue.get("closed_at"),
                "labels": [label["name"] for label in issue["labels"]]
            })

        df = pd.DataFrame(data)
        df["created_at"] = pd.to_datetime(df["created_at"])
        df["closed_at"] = pd.to_datetime(df["closed_at"])
        return df

    def analyze_issues(self, df: pd.DataFrame) -> dict:
        """Generate issue insights."""
        open_issues = df[df["state"] == "open"]
        closed_issues = df[df["state"] == "closed"]

        # Calculate average time to close
        closed_with_time = closed_issues.dropna(subset=["closed_at"])
        if len(closed_with_time) > 0:
            time_to_close = (
                closed_with_time["closed_at"] - closed_with_time["created_at"]
            )
            avg_days = time_to_close.mean().days
        else:
            avg_days = 0

        return {
            "total_issues": len(df),
            "open_issues": len(open_issues),
            "closed_issues": len(closed_issues),
            "avg_days_to_close": avg_days,
            "issues_by_state": df["state"].value_counts().to_dict()
        }

    async def generate_report(self, owner: str, repo: str, days: int = 30):
        """Generate complete analytics report."""
        since = datetime.now() - timedelta(days=days)

        # Fetch data concurrently
        repo_data, commits, issues = await asyncio.gather(
            self.fetch_repo_data(owner, repo),
            self.fetch_commits(owner, repo, since),
            self.fetch_issues(owner, repo)
        )

        # Process data
        commits_df = self.process_commits(commits)
        issues_df = self.process_issues(issues)

        # Generate insights
        commit_insights = self.analyze_commits(commits_df)
        issue_insights = self.analyze_issues(issues_df)

        # Create report
        report = {
            "repository": f"{owner}/{repo}",
            "period_days": days,
            "generated_at": datetime.now().isoformat(),
            "repo_info": {
                "stars": repo_data["stargazers_count"],
                "forks": repo_data["forks_count"],
                "open_issues": repo_data["open_issues_count"]
            },
            "commit_insights": commit_insights,
            "issue_insights": issue_insights
        }

        # Save report
        output_dir = Path("reports")
        output_dir.mkdir(exist_ok=True)

        report_path = output_dir / f"{owner}_{repo}_{datetime.now().strftime('%Y%m%d')}.json"
        report_path.write_text(json.dumps(report, indent=2))

        # Save CSVs
        commits_df.to_csv(output_dir / f"{owner}_{repo}_commits.csv", index=False)
        issues_df.to_csv(output_dir / f"{owner}_{repo}_issues.csv", index=False)

        print(f"Report generated: {report_path}")
        return report

# Usage
async def main():
    analytics = GitHubAnalytics(token="your-github-token")
    report = await analytics.generate_report("fastapi", "fastapi", days=30)
    print(json.dumps(report, indent=2))

if __name__ == "__main__":
    asyncio.run(main())
```

### Extensions

1. **Add visualization** - Create charts with matplotlib/plotly
2. **Scheduled pipeline** - Run daily with APScheduler
3. **Multiple repositories** - Compare multiple repos
4. **Email reports** - Send reports via email
5. **Web dashboard** - Display with FastAPI + React

---

## Project 4: Full-Stack AI Application

### Combined Project: AI-Powered Document Q&A Platform

**Architecture:**
- Backend: FastAPI (Python)
- Frontend: React (JavaScript - your expertise!)
- Database: PostgreSQL
- Vector DB: Pinecone/ChromaDB
- AI: OpenAI GPT-4

**Features:**
1. User authentication (JWT)
2. Document upload (PDF, TXT, MD)
3. RAG-based Q&A
4. Conversation history
5. Real-time streaming responses
6. Usage analytics

This combines everything from the course into one production-ready application.

---

## Next Steps

### Continue Learning

1. **Advanced AI/ML**
   - Fine-tuning models
   - LangChain agents
   - Vector database optimization

2. **Production Deployment**
   - Docker & Kubernetes
   - CI/CD pipelines
   - Monitoring & logging

3. **Advanced Python**
   - Metaclasses
   - Descriptors
   - Context variables

### Resources

- **Official Docs**: https://docs.python.org/3/
- **FastAPI**: https://fastapi.tiangolo.com/
- **LangChain**: https://docs.langchain.com/
- **Real Python**: https://realpython.com/
- **Python Package Index**: https://pypi.org/

### Building Your Portfolio

1. **Open Source**: Contribute to Python projects
2. **Blog**: Write about your learning journey
3. **GitHub**: Publish your projects
4. **LinkedIn**: Share your progress

---

## Congratulations!

You've completed this Python course! You now have:

✅ Strong Python fundamentals
✅ Modern Python development skills
✅ FastAPI web development expertise
✅ AI/ML application development
✅ Production-ready coding practices

**Keep building, keep learning, and welcome to the Python community!**

---

**Course Complete!** 🎉

For questions or improvements, please contribute to this course or reach out to the community.
