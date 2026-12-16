// The Python course: two tracks of chapters. Each chapter is one markdown file in notes/.
// id: the unit id saved in progress and sync. Never change one once it is in use.
// file: the note under notes/. A link in a note to another note's file opens that chapter here.
const TRACKS = [
  {
    id: 'core',
    n: 'Python for JavaScript developers',
    d: 'The language and the everyday tools, each compared with what you already do in JavaScript and Node.js. Ends with FastAPI, HTTP clients, LLM APIs and three projects.',
    chapters: [
      { id: 'setup', file: '01-setup-and-environment.md', n: 'Setup and environment', d: 'pyenv, venv, pip and Poetry, mapped to nvm, node_modules and npm.', hrs: '3-4' },
      { id: 'core-syntax', file: '02-core-syntax.md', n: 'Core syntax', d: 'Variables, operators, control flow, strings, truthiness, scope and imports.', hrs: '4-6' },
      { id: 'data-structures', file: '03-data-structures.md', n: 'Data structures and collections', d: 'Lists, dicts, sets, tuples, comprehensions and the collections module.', hrs: '4-6' },
      { id: 'functions', file: '04-functions-decorators.md', n: 'Functions and decorators', d: 'Arguments, closures, lambdas, generators and decorators.', hrs: '4-6' },
      { id: 'oop', file: '05-oop-python.md', n: 'Object-oriented Python', d: 'Classes, inheritance, magic methods, properties and dataclasses.', hrs: '4-6' },
      { id: 'errors-files', file: '06-error-handling.md', n: 'Errors and file I/O', d: 'try/except, custom exceptions, context managers and files.', hrs: '3-5' },
      { id: 'ecosystem', file: '07-ecosystem-tools.md', n: 'Ecosystem and tools', d: 'Testing with pytest, debugging, linting, formatting and packaging.', hrs: '3-5' },
      { id: 'async', file: '08-async-programming.md', n: 'Async programming', d: 'asyncio compared with the Node.js event loop, tasks and concurrency.', hrs: '4-6' },
      { id: 'fastapi', file: '09-fastapi-web.md', n: 'Web APIs with FastAPI', d: 'Routes, validation with Pydantic, dependencies and middleware.', hrs: '4-6' },
      { id: 'http', file: '10-apis-http.md', n: 'Calling APIs over HTTP', d: 'requests and httpx, sync and async, retries and errors.', hrs: '3-4' },
      { id: 'llms', file: '11-ai-ml-llms.md', n: 'AI libraries and LLMs', d: 'LLM APIs, LangChain, vector databases and building AI apps.', hrs: '4-6' },
      { id: 'pandas-basics', file: '12-data-pandas.md', n: 'Data processing with pandas', d: 'DataFrames, cleaning, transforming and summarising data.', hrs: '3-5' },
      { id: 'best-practices', file: '13-best-practices.md', n: 'Best practices and code quality', d: 'PEP 8, type hints, docstrings and project layout.', hrs: '3-4' },
      { id: 'projects', file: '14-final-projects.md', n: 'Final projects', d: 'Projects that combine the whole track.', hrs: '8-12' },
    ],
  },
  {
    id: 'ai',
    n: 'Python for AI',
    d: 'From Python basics to NumPy, pandas and PyTorch, ending with a complete image classifier. Do the setup chapter of the first track first.',
    chapters: [
      { id: 'ai-fundamentals', file: '02-python-fundamentals.md', n: 'Python fundamentals', d: 'Syntax, functions, scope and the execution model, with AI work in mind.', hrs: '6-8' },
      { id: 'ai-data-structures', file: '03-data-structures-deep-dive.md', n: 'Data structures for AI', d: 'Lists, comprehensions, dicts and generators for data work.', hrs: '6-8' },
      { id: 'numpy', file: '04-numpy-essentials.md', n: 'NumPy essentials', d: 'Arrays, vectorisation, broadcasting and thinking in shapes. The most important chapter of this track.', hrs: '10-12' },
      { id: 'pandas', file: '05-pandas-data-manipulation.md', n: 'pandas for data preparation', d: 'Loading, cleaning, grouping, joining and feature engineering.', hrs: '8-10' },
      { id: 'ai-patterns', file: '06-python-for-ai-concepts.md', n: 'Patterns in AI code', d: 'Shape debugging, batching, data loading and the training loop.', hrs: '6-8' },
      { id: 'pytorch', file: '07-pytorch-basics.md', n: 'PyTorch fundamentals', d: 'Tensors, autograd, nn.Module and a full training loop.', hrs: '10-12' },
      { id: 'ai-project', file: '08-complete-ai-project.md', n: 'Complete project: image classifier', d: 'Data pipeline, CNN, training with checkpoints, evaluation and serving.', hrs: '8-10' },
    ],
  },
];
const CHAPTERS = TRACKS.flatMap(t => t.chapters.map((c, i) => Object.assign(c, { track: t.id, no: i + 1 })));
if (typeof module !== 'undefined') module.exports = { TRACKS, CHAPTERS };
