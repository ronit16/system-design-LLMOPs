export const PHASES = [
  {
    id: 1,
    title: "Foundation",
    subtitle: "Weeks 1–4",
    color: "#2dd4bf",
    accent: "#0d9488",
    icon: "◈",
    sections: [
      {
        heading: "System Design Fundamentals",
        topics: [
          {
            name: "Client-Server Architecture & HTTP/HTTPS deep dive",
            description: "Understand how clients and servers communicate through the request-response cycle, HTTP methods, status codes, headers, cookies, and TLS/SSL encryption.",
            estimatedHours: 3,
          },
          {
            name: "DNS, CDNs, and how the internet actually works",
            description: "Trace how a URL becomes an IP address via DNS resolution, and how CDNs cache and serve content from edge locations geographically close to users.",
            estimatedHours: 2,
          },
          {
            name: "Vertical vs Horizontal Scaling — tradeoffs",
            description: "Compare adding more power to a single machine (vertical) versus adding more machines (horizontal), and understand when each approach hits its limits.",
            estimatedHours: 2,
          },
          {
            name: "Load Balancing strategies (Round Robin, Least Connections, Consistent Hashing)",
            description: "Learn how load balancers distribute traffic across servers, and why consistent hashing minimizes cache misses when nodes are added or removed from a cluster.",
            estimatedHours: 3,
            codeSnippet: {
              language: "python",
              code: `import hashlib, bisect

class ConsistentHash:
    def __init__(self, replicas=150):
        self.ring, self.sorted_keys = {}, []
        self.replicas = replicas

    def add_node(self, node):
        for i in range(self.replicas):
            key = self._hash(f"{node}:{i}")
            self.ring[key] = node
            bisect.insort(self.sorted_keys, key)

    def get_node(self, item):
        key = self._hash(item)
        idx = bisect.bisect_right(self.sorted_keys, key) % len(self.sorted_keys)
        return self.ring[self.sorted_keys[idx]]

    def _hash(self, s):
        return int(hashlib.md5(s.encode()).hexdigest(), 16)`,
            },
          },
          {
            name: "Caching layers — Browser, CDN, Application, Database (Redis, Memcached)",
            description: "Master the multi-tier caching hierarchy, including cache-aside vs write-through patterns, TTL strategies, and eviction policies like LRU and LFU.",
            estimatedHours: 4,
            codeSnippet: {
              language: "python",
              code: `import redis, json

r = redis.Redis(host="localhost", port=6379, decode_responses=True)

def get_user(user_id: str):
    cache_key = f"user:{user_id}"
    # Cache-aside pattern
    cached = r.get(cache_key)
    if cached:
        return json.loads(cached)

    user = db.query("SELECT * FROM users WHERE id = ?", user_id)
    r.setex(cache_key, 3600, json.dumps(user))  # TTL: 1 hour
    return user`,
            },
          },
          {
            name: "Database fundamentals — SQL vs NoSQL, ACID vs BASE",
            description: "Contrast relational databases with document/key-value/graph stores, and understand when eventual consistency (BASE) is acceptable over strict ACID guarantees.",
            estimatedHours: 4,
          },
          {
            name: "CAP Theorem & real-world implications",
            description: "Learn why distributed systems can only guarantee two of Consistency, Availability, and Partition Tolerance — with real examples from Dynamo, Cassandra, and ZooKeeper.",
            estimatedHours: 2,
          },
          {
            name: "API Design — REST, GraphQL, gRPC, WebSockets",
            description: "Design APIs for different use cases: REST for CRUD, GraphQL for flexible client queries, gRPC for high-performance RPC, and WebSockets for real-time bidirectional communication.",
            estimatedHours: 4,
          },
        ],
        resources: [
          { name: "Designing Data-Intensive Applications — Martin Kleppmann", type: "book", url: "https://dataintensive.net/", difficulty: "intermediate" },
          { name: "System Design Primer (GitHub — donnemartin)", type: "repo", url: "https://github.com/donnemartin/system-design-primer", difficulty: "beginner" },
          { name: "ByteByteGo YouTube Channel", type: "video", url: "https://www.youtube.com/@ByteByteGo", difficulty: "beginner" },
          { name: "MIT 6.824 Distributed Systems (OpenCourseWare)", type: "course", url: "https://pdos.csail.mit.edu/6.824/", difficulty: "advanced" },
        ],
      },
      {
        heading: "MLOps / LLMOps Primer",
        topics: [
          {
            name: "What is MLOps? — The ML lifecycle end to end",
            description: "Understand how DevOps principles apply to machine learning — covering data collection, training, evaluation, deployment, and production monitoring in a continuous loop.",
            estimatedHours: 2,
          },
          {
            name: "LLMOps vs MLOps — key differences and overlap",
            description: "Discover how large language models require different operational patterns — prompt management, token cost tracking, hallucination monitoring, and non-deterministic evaluation.",
            estimatedHours: 2,
          },
          {
            name: "Experiment Tracking basics (MLflow, W&B)",
            description: "Log hyperparameters, metrics, and artifacts from training runs to compare experiments systematically and reproduce any result days or weeks later.",
            estimatedHours: 3,
          },
          {
            name: "Model Registries and Versioning concepts",
            description: "Manage model versions through their lifecycle from staging to production, enabling rollbacks and full audit trails for every deployed model.",
            estimatedHours: 2,
          },
          {
            name: "Introduction to CI/CD for ML pipelines",
            description: "Apply continuous integration and deployment to ML workflows — automate testing, validation, and deployment of models when code or data changes.",
            estimatedHours: 3,
            codeSnippet: {
              language: "yaml",
              code: `# .github/workflows/ml-ci.yml
name: ML Pipeline CI
on: [push]
jobs:
  train-and-evaluate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-python@v4
        with: { python-version: "3.11" }
      - run: pip install -r requirements.txt
      - run: python train.py --config config/baseline.yaml
      - run: python evaluate.py --min-accuracy 0.85
      - name: Register model if threshold met
        run: python register_model.py --stage staging`,
            },
          },
          {
            name: "Containerization with Docker for ML workloads",
            description: "Package ML models and their dependencies into Docker containers for reproducible, environment-independent deployment across dev, staging, and production.",
            estimatedHours: 3,
            codeSnippet: {
              language: "dockerfile",
              code: `FROM python:3.11-slim
WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY src/ ./src/
COPY models/ ./models/

ENV MODEL_PATH=/app/models/model.pkl
EXPOSE 8080

CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8080"]`,
            },
          },
        ],
        resources: [
          { name: "Made With ML — MLOps Course by Goku Mohandas", type: "course", url: "https://madewithml.com/", difficulty: "beginner" },
          { name: "MLOps Zoomcamp (DataTalksClub)", type: "course", url: "https://github.com/DataTalksClub/mlops-zoomcamp", difficulty: "intermediate" },
          { name: "Chip Huyen — Designing ML Systems (Book)", type: "book", url: "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/", difficulty: "intermediate" },
        ],
      },
    ],
    projects: [
      {
        name: "🔨 Project: URL Shortener System Design",
        desc: "Design and implement a URL shortener (like bit.ly). Cover hashing strategies, database choice (Cassandra/DynamoDB vs PostgreSQL), caching with Redis, rate limiting, and analytics. Deploy with Docker Compose.",
        skills: ["System Design", "Databases", "Caching", "Docker"],
        milestones: [
          "Define data model, API spec, and capacity estimates (QPS, storage)",
          "Implement base62 encoding and collision-resistant hashing",
          "Add Redis caching layer with TTL for hot URLs",
          "Implement rate limiting per IP using token bucket algorithm",
          "Add click analytics tracking and full Docker Compose setup",
        ],
      },
      {
        name: "🔨 Project: ML Experiment Tracker",
        desc: "Build a simple ML training pipeline for a classification task. Integrate MLflow for experiment tracking, log metrics/parameters/artifacts. Version your datasets with DVC. Containerize the whole thing.",
        skills: ["MLflow", "DVC", "Docker", "Python"],
        milestones: [
          "Set up MLflow tracking server with S3 artifact store",
          "Build sklearn/PyTorch training pipeline with metric logging",
          "Integrate DVC for dataset and model versioning",
          "Add automated hyperparameter comparison across runs",
          "Containerize with Docker and document reproducible setup",
        ],
      },
    ],
    tip: "Start here even if you know basics — filling gaps in fundamentals prevents shaky architecture decisions later. Spend extra time on the Kleppmann book chapters on replication and partitioning.",
  },
  {
    id: 2,
    title: "Core Architecture",
    subtitle: "Weeks 5–10",
    color: "#a78bfa",
    accent: "#7c3aed",
    icon: "◆",
    sections: [
      {
        heading: "Distributed Systems & Architecture Patterns",
        topics: [
          {
            name: "Microservices vs Monolith vs Modular Monolith",
            description: "Evaluate when to decompose into microservices versus keeping a monolith, and how a modular monolith offers a middle ground with clear boundaries and far less operational overhead.",
            estimatedHours: 3,
          },
          {
            name: "Event-Driven Architecture & Message Queues (Kafka, RabbitMQ, SQS)",
            description: "Decouple services using asynchronous messaging, comparing Kafka's append-only log model with RabbitMQ's broker model for different throughput and ordering requirements.",
            estimatedHours: 5,
          },
          {
            name: "CQRS (Command Query Responsibility Segregation)",
            description: "Separate the read and write models of your application to optimize each independently — often paired with Event Sourcing for audit trails and temporal queries.",
            estimatedHours: 3,
          },
          {
            name: "Event Sourcing patterns",
            description: "Store state as an append-only sequence of events rather than current values, enabling time-travel queries, audit logs, and easy event replay for debugging.",
            estimatedHours: 3,
          },
          {
            name: "Database Sharding, Partitioning, and Replication",
            description: "Scale databases horizontally by sharding across nodes, configure read replicas to offload queries, and understand the tradeoffs of partition key selection.",
            estimatedHours: 4,
          },
          {
            name: "Consensus algorithms — Raft, Paxos (conceptual)",
            description: "Understand how distributed systems achieve agreement on a value even when nodes fail or messages are delayed — the foundation of etcd, ZooKeeper, and CockroachDB.",
            estimatedHours: 3,
          },
          {
            name: "Circuit Breaker, Retry, Bulkhead patterns",
            description: "Implement resilience patterns to prevent cascading failures: circuit breakers stop calling failing services, bulkheads isolate failure pools, retries handle transient errors.",
            estimatedHours: 3,
          },
          {
            name: "Distributed Tracing & Observability (OpenTelemetry, Jaeger)",
            description: "Trace a request as it flows across microservices using correlation IDs and spans, then visualize the complete call graph in Jaeger to identify latency bottlenecks.",
            estimatedHours: 3,
          },
          {
            name: "Rate Limiting & Throttling at scale",
            description: "Protect services from abuse using fixed window, sliding window, and token bucket algorithms — implemented at the API gateway or service level with Redis for distributed state.",
            estimatedHours: 2,
            codeSnippet: {
              language: "python",
              code: `import time, threading

class TokenBucket:
    def __init__(self, capacity: int, refill_rate: float):
        self.capacity = capacity
        self.tokens = float(capacity)
        self.refill_rate = refill_rate
        self.last_refill = time.monotonic()
        self._lock = threading.Lock()

    def consume(self, tokens: int = 1) -> bool:
        with self._lock:
            self._refill()
            if self.tokens >= tokens:
                self.tokens -= tokens
                return True
            return False  # Rate limited

    def _refill(self):
        now = time.monotonic()
        elapsed = now - self.last_refill
        self.tokens = min(self.capacity, self.tokens + elapsed * self.refill_rate)
        self.last_refill = now`,
            },
          },
        ],
        resources: [
          { name: "Building Microservices — Sam Newman", type: "book", url: "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/", difficulty: "intermediate" },
          { name: "Martin Fowler's Architecture Blog", type: "blog", url: "https://martinfowler.com/architecture/", difficulty: "intermediate" },
          { name: "Confluent Kafka Documentation & Tutorials", type: "docs", url: "https://docs.confluent.io/", difficulty: "intermediate" },
          { name: "System Design Interview Vol 1 & 2 — Alex Xu", type: "book", url: "https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF", difficulty: "beginner" },
        ],
      },
      {
        heading: "LLMOps — Core Infrastructure",
        topics: [
          {
            name: "LLM Serving — vLLM, TGI, TensorRT-LLM, Ollama",
            description: "Deploy open-source LLMs efficiently using PagedAttention (vLLM), continuous batching (TGI), and quantization — dramatically reducing latency and GPU memory usage.",
            estimatedHours: 5,
            codeSnippet: {
              language: "python",
              code: `from vllm import LLM, SamplingParams

llm = LLM(
    model="meta-llama/Llama-3-8B-Instruct",
    tensor_parallel_size=2,   # 2 GPUs
    max_model_len=8192,
    quantization="awq",       # 4-bit quantization
)

params = SamplingParams(temperature=0.7, max_tokens=512)
outputs = llm.generate(
    ["Explain the CAP theorem", "What is a vector database?"],
    params,
)
for output in outputs:
    print(output.outputs[0].text)`,
            },
          },
          {
            name: "Prompt Management & Versioning (LangSmith, Humanloop)",
            description: "Version, test, and deploy prompts like code — track which prompt version is in production and measure how changes affect output quality and cost.",
            estimatedHours: 3,
          },
          {
            name: "Vector Databases deep dive — Pinecone, Weaviate, Qdrant, pgvector",
            description: "Store and retrieve high-dimensional embeddings using Approximate Nearest Neighbor (ANN) search for semantic similarity at millions-of-vector scale.",
            estimatedHours: 4,
          },
          {
            name: "RAG (Retrieval-Augmented Generation) architecture patterns",
            description: "Ground LLM responses in retrieved documents using a retrieve-then-generate pipeline, progressing from naive RAG to advanced hybrid search with cross-encoder re-ranking.",
            estimatedHours: 5,
            codeSnippet: {
              language: "python",
              code: `from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_qdrant import QdrantVectorStore
from langchain.chains import RetrievalQA

embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
vectorstore = QdrantVectorStore.from_documents(
    documents=docs,
    embedding=embeddings,
    url="http://localhost:6333",
    collection_name="knowledge_base",
)

retriever = vectorstore.as_retriever(
    search_type="mmr",   # Max Marginal Relevance
    search_kwargs={"k": 5, "fetch_k": 20},
)

qa_chain = RetrievalQA.from_chain_type(
    llm=ChatOpenAI(model="gpt-4o"),
    retriever=retriever,
    return_source_documents=True,
)
result = qa_chain.invoke({"query": "What is the CAP theorem?"})`,
            },
          },
          {
            name: "Embedding pipelines — chunking strategies, indexing",
            description: "Transform documents into embeddings with optimal chunking strategies (fixed-size, recursive, semantic), choosing the right embedding model, and building efficient HNSW vector indexes.",
            estimatedHours: 4,
          },
          {
            name: "LLM Evaluation frameworks — RAGAS, DeepEval, custom metrics",
            description: "Measure RAG system quality using faithfulness, answer relevancy, and context recall metrics — and build domain-specific evaluators for production quality gates.",
            estimatedHours: 4,
          },
          {
            name: "Cost optimization — token budgets, caching, model routing",
            description: "Reduce LLM API costs by caching repeated queries semantically, routing simple requests to smaller/cheaper models, and enforcing token budgets per request type.",
            estimatedHours: 3,
          },
          {
            name: "Guardrails & Safety — NeMo Guardrails, Lakera Guard",
            description: "Prevent prompt injection, jailbreaks, and harmful outputs using input/output filtering, content moderation APIs, and structural guardrail frameworks around LLM calls.",
            estimatedHours: 3,
          },
        ],
        resources: [
          { name: "LLM Engineer's Handbook — Paul Iusztin", type: "book", url: "https://github.com/PacktPublishing/LLM-Engineers-Handbook", difficulty: "intermediate" },
          { name: "LangChain / LangGraph Documentation", type: "docs", url: "https://python.langchain.com/", difficulty: "beginner" },
          { name: "Full Stack Retrieval (YouTube — Greg Kamradt)", type: "video", url: "https://www.youtube.com/@GregKamradt", difficulty: "beginner" },
          { name: "Anthropic Prompt Engineering Guide", type: "docs", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview", difficulty: "beginner" },
        ],
      },
    ],
    projects: [
      {
        name: "🔨 Project: Real-time Chat System",
        desc: "Design a WhatsApp-like messaging system. Implement WebSocket connections, message queuing with Kafka, presence detection, read receipts, and media storage with S3. Handle partition tolerance and eventual consistency.",
        skills: ["WebSockets", "Kafka", "Redis", "S3", "System Design"],
        milestones: [
          "Design WebSocket connection manager with session affinity",
          "Implement message persistence with Kafka and Cassandra",
          "Add presence detection (online/offline) and typing indicators",
          "Handle media uploads to S3 with pre-signed URLs",
          "Stress test with 1000+ concurrent connections and document findings",
        ],
      },
      {
        name: "🔨 Project: Production RAG Pipeline",
        desc: "Build an end-to-end RAG system over a large document corpus. Implement smart chunking, hybrid search (dense + sparse), re-ranking with cross-encoders, evaluation with RAGAS, prompt versioning, and deploy behind a FastAPI service with monitoring.",
        skills: ["RAG", "Vector DB", "LLM Serving", "FastAPI", "Evaluation"],
        milestones: [
          "Build document ingestion pipeline with recursive chunking and metadata",
          "Set up Qdrant and implement hybrid dense+sparse search",
          "Add cross-encoder re-ranking to improve retrieval precision",
          "Integrate RAGAS evaluation — faithfulness, relevancy, recall metrics",
          "Deploy FastAPI service with prompt versioning and OpenTelemetry monitoring",
        ],
      },
    ],
    tip: "This is the most dense phase. Don't rush it. Build the RAG project incrementally — start with naive RAG, then add hybrid search, re-ranking, and evaluation one at a time. Read real engineering blogs from companies using these patterns.",
  },
  {
    id: 3,
    title: "Advanced Patterns",
    subtitle: "Weeks 11–16",
    color: "#f472b6",
    accent: "#db2777",
    icon: "◇",
    sections: [
      {
        heading: "Scaling & High Availability",
        topics: [
          {
            name: "Designing for 99.99% availability — redundancy patterns",
            description: "Achieve four-nines uptime through active-active multi-region deployments, automated failover, health checks, and systematically eliminating every single point of failure.",
            estimatedHours: 4,
          },
          {
            name: "Global-scale architecture — multi-region deployments",
            description: "Design systems that serve users globally with low latency by distributing across cloud regions, handling data sovereignty requirements, and managing cross-region replication lag.",
            estimatedHours: 4,
          },
          {
            name: "Data consistency models — Strong, Eventual, Causal",
            description: "Choose the right consistency guarantee: strong consistency for financial transactions, eventual consistency for social feeds, and causal consistency for collaborative editing tools.",
            estimatedHours: 3,
          },
          {
            name: "Distributed caching at scale (Redis Cluster, Consistent Hashing)",
            description: "Scale Redis beyond a single node using Redis Cluster with hash slots, and understand how consistent hashing minimizes rehashing when nodes are added or removed.",
            estimatedHours: 3,
          },
          {
            name: "Search systems — Elasticsearch / OpenSearch architecture",
            description: "Build full-text and structured search using inverted indexes, understand shard routing and replication in Elasticsearch clusters, and optimize for low-latency query performance.",
            estimatedHours: 4,
          },
          {
            name: "Blob storage & CDN architecture for media-heavy apps",
            description: "Store and serve large files (images, videos) using object storage (S3), CloudFront/CDN edge caching, and pre-signed URLs for secure direct client uploads.",
            estimatedHours: 3,
          },
          {
            name: "Back-of-the-envelope estimation techniques",
            description: "Quickly estimate system requirements (QPS, storage, bandwidth, memory) using powers of 2 and the latency numbers every engineer should know by heart.",
            estimatedHours: 2,
          },
          {
            name: "Kubernetes deep dive — StatefulSets, Operators, Autoscaling",
            description: "Manage stateful workloads (databases, queues) with StatefulSets, extend Kubernetes with custom Operators, and auto-scale pods based on CPU, memory, or custom metrics with HPA/KEDA.",
            estimatedHours: 6,
          },
        ],
        resources: [
          { name: "Google SRE Book (free online)", type: "book", url: "https://sre.google/sre-book/table-of-contents/", difficulty: "intermediate" },
          { name: "AWS Well-Architected Framework", type: "docs", url: "https://aws.amazon.com/architecture/well-architected/", difficulty: "intermediate" },
          { name: "Kubernetes in Action — Marko Lukša", type: "book", url: "https://www.manning.com/books/kubernetes-in-action", difficulty: "intermediate" },
          { name: "High Scalability Blog", type: "blog", url: "http://highscalability.com/", difficulty: "intermediate" },
        ],
      },
      {
        heading: "LLMOps — Advanced Patterns",
        topics: [
          {
            name: "LLM Agents architecture — ReAct, Tool Use, Planning loops",
            description: "Build agents that Reason then Act (ReAct), call external tools (APIs, code interpreters, calculators), and execute multi-step plans with self-correction loops.",
            estimatedHours: 5,
            codeSnippet: {
              language: "python",
              code: `from langgraph.graph import StateGraph, END
from langchain_openai import ChatOpenAI
from langchain_core.tools import tool

@tool
def search_web(query: str) -> str:
    """Search the web for current information."""
    return web_search_api(query)

@tool
def run_python(code: str) -> str:
    """Execute Python code in a sandbox."""
    return sandbox.execute(code)

llm = ChatOpenAI(model="gpt-4o").bind_tools([search_web, run_python])

def agent_node(state):
    response = llm.invoke(state["messages"])
    return {"messages": [response]}

graph = StateGraph(AgentState)
graph.add_node("agent", agent_node)
graph.add_node("tools", tool_executor)
graph.set_entry_point("agent")
graph.add_conditional_edges("agent", should_continue)
app = graph.compile()`,
            },
          },
          {
            name: "Multi-Agent orchestration (CrewAI, AutoGen, LangGraph)",
            description: "Coordinate multiple specialized agents that collaborate, delegate sub-tasks, and communicate to solve problems too complex for any single agent.",
            estimatedHours: 5,
          },
          {
            name: "Fine-tuning pipelines — LoRA, QLoRA, full fine-tuning infrastructure",
            description: "Adapt pre-trained LLMs to your domain using parameter-efficient LoRA/QLoRA adapters on consumer GPUs, or set up distributed full fine-tuning on multi-GPU clusters.",
            estimatedHours: 8,
            codeSnippet: {
              language: "python",
              code: `from peft import LoraConfig, get_peft_model, TaskType
from transformers import AutoModelForCausalLM, TrainingArguments
from trl import SFTTrainer

model = AutoModelForCausalLM.from_pretrained(
    "meta-llama/Llama-3-8B",
    load_in_4bit=True,          # QLoRA: 4-bit base model
    device_map="auto",
)

lora_config = LoraConfig(
    task_type=TaskType.CAUSAL_LM,
    r=16,                        # Rank
    lora_alpha=32,
    target_modules=["q_proj", "v_proj"],
    lora_dropout=0.05,
)
model = get_peft_model(model, lora_config)
model.print_trainable_parameters()  # ~0.1% of params!

trainer = SFTTrainer(
    model=model,
    train_dataset=dataset,
    args=TrainingArguments(output_dir="./lora-out", num_train_epochs=3),
)
trainer.train()`,
            },
          },
          {
            name: "RLHF / DPO / ORPO training infrastructure",
            description: "Train models with human feedback using RLHF or the more stable Direct Preference Optimization (DPO) to align model outputs with human preferences at scale.",
            estimatedHours: 6,
          },
          {
            name: "Model Gateway / Router pattern (LiteLLM, Portkey)",
            description: "Route LLM requests to different providers and models based on cost, latency, and capability — exposing a unified OpenAI-compatible API across all backends.",
            estimatedHours: 3,
          },
          {
            name: "LLM Observability — tracing chains, latency profiling, cost tracking",
            description: "Instrument LLM chains with LangSmith or Arize to trace every step, identify slow or expensive operations, and debug unexpected model behaviors in production.",
            estimatedHours: 4,
          },
          {
            name: "Semantic Caching for LLM responses",
            description: "Cache LLM responses by semantic similarity rather than exact string match — so semantically equivalent queries return cached results, cutting API costs and latency by 40–70%.",
            estimatedHours: 3,
          },
          {
            name: "A/B testing LLM responses in production",
            description: "Run controlled experiments comparing prompt versions, model choices, or RAG configurations using traffic splitting and statistical significance testing against business metrics.",
            estimatedHours: 3,
          },
          {
            name: "Continuous evaluation & drift detection for LLM apps",
            description: "Monitor LLM output quality over time, detect prompt injection attacks, and alert when model behavior drifts from baseline using automated evaluation pipelines.",
            estimatedHours: 4,
          },
        ],
        resources: [
          { name: "Hugging Face PEFT & TRL Libraries", type: "docs", url: "https://huggingface.co/docs/peft/", difficulty: "intermediate" },
          { name: "LangGraph Documentation (Agents)", type: "docs", url: "https://langchain-ai.github.io/langgraph/", difficulty: "intermediate" },
          { name: "Hamel Husain's LLM Fine-tuning Blog Posts", type: "blog", url: "https://hamel.dev/", difficulty: "advanced" },
          { name: "Eugene Yan — LLM Patterns Blog", type: "blog", url: "https://eugeneyan.com/", difficulty: "intermediate" },
        ],
      },
    ],
    projects: [
      {
        name: "🔨 Project: Distributed Task Scheduler",
        desc: "Build a distributed cron/task scheduler (like Airflow lite). Implement leader election, task distribution across workers, failure recovery, dead letter queues, and a monitoring dashboard. Deploy on Kubernetes.",
        skills: ["Distributed Systems", "K8s", "Leader Election", "Queues"],
        milestones: [
          "Implement leader election using Redis SETNX or ZooKeeper",
          "Build task queue with priority levels and worker dispatch logic",
          "Add failure recovery with automatic retries and dead letter queue",
          "Create monitoring dashboard showing task status, throughput, and errors",
          "Deploy on Kubernetes with HPA autoscaling and document runbook",
        ],
      },
      {
        name: "🔨 Project: LLM-Powered Code Review Agent",
        desc: "Build a multi-agent system that reviews GitHub PRs. One agent analyzes code quality, another checks security, a third suggests optimizations. Implement tool use (GitHub API), evaluation metrics, prompt versioning, cost tracking, and deploy as a GitHub App.",
        skills: ["LLM Agents", "Multi-Agent", "Tool Use", "GitHub API", "LLMOps"],
        milestones: [
          "Scaffold multi-agent architecture with LangGraph state machine",
          "Implement code quality analysis and security scanning agents",
          "Integrate GitHub API tool for PR diff fetching and comment posting",
          "Add cost tracking per review and evaluation metrics (precision/recall)",
          "Deploy as a GitHub App with webhook handling and prompt versioning",
        ],
      },
    ],
    tip: "Focus on trade-off thinking. For every design decision, document WHY you chose it and what you sacrificed. The Code Review Agent project is portfolio-worthy — make it production-grade with proper error handling, retries, and observability.",
  },
  {
    id: 4,
    title: "Production Mastery",
    subtitle: "Weeks 17–22",
    color: "#fb923c",
    accent: "#ea580c",
    icon: "◉",
    sections: [
      {
        heading: "Real-World System Design",
        topics: [
          {
            name: "Design YouTube / Netflix — video processing & streaming at scale",
            description: "Architect video upload/transcoding pipelines, adaptive bitrate streaming (HLS/DASH), CDN strategy for global delivery, and recommendation systems handling billions of daily views.",
            estimatedHours: 5,
          },
          {
            name: "Design Google Maps — geospatial indexing, routing algorithms",
            description: "Build geospatial search using quadtrees and geohash encoding, implement shortest-path algorithms (Dijkstra, A*), and handle real-time traffic data at global scale.",
            estimatedHours: 5,
          },
          {
            name: "Design Twitter / X — fan-out on write vs read, timeline service",
            description: "Handle the celebrity follower problem by choosing between write-time fan-out (push) vs read-time aggregation (pull), and designing a hybrid timeline service for both cases.",
            estimatedHours: 4,
          },
          {
            name: "Design Uber — real-time matching, geospatial queries, surge pricing",
            description: "Match drivers to riders in milliseconds using geospatial indexes, compute dynamic surge pricing from supply/demand signals, and manage millions of real-time location updates.",
            estimatedHours: 5,
          },
          {
            name: "Design a Payment System — idempotency, saga pattern, reconciliation",
            description: "Build a payment system that prevents double charges using idempotency keys, handles distributed transactions with the saga pattern, and automatically reconciles discrepancies.",
            estimatedHours: 5,
          },
          {
            name: "Design a Notification System — multi-channel, priority queues, batching",
            description: "Deliver push/email/SMS notifications reliably using priority queues, per-user rate limiting, intelligent batching of similar notifications, and delivery status tracking.",
            estimatedHours: 4,
          },
          {
            name: "Trade-off analysis & decision documentation (ADRs)",
            description: "Document architectural decisions with Architecture Decision Records (ADRs) — capturing the context, options considered, decision made, and its long-term consequences.",
            estimatedHours: 2,
          },
        ],
        resources: [
          { name: "System Design Interview Vol 2 — Alex Xu", type: "book", url: "https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119", difficulty: "intermediate" },
          { name: "Engineering Blogs: Uber, Netflix, Stripe, Airbnb", type: "blog", url: "https://netflixtechblog.com/", difficulty: "advanced" },
          { name: "InfoQ Architecture & Design Talks", type: "video", url: "https://www.infoq.com/architecture-design/", difficulty: "advanced" },
        ],
      },
      {
        heading: "Production LLMOps & MLOps Platform",
        topics: [
          {
            name: "Building an internal LLM Platform / Gateway",
            description: "Centralize LLM access through an internal gateway that handles auth, per-team rate limiting, provider routing, cost attribution by project, and compliance logging.",
            estimatedHours: 8,
          },
          {
            name: "Feature Stores for ML (Feast, Tecton)",
            description: "Serve precomputed ML features consistently between training and online inference using a feature store that handles both batch precomputation and real-time feature retrieval.",
            estimatedHours: 5,
          },
          {
            name: "ML Pipeline Orchestration (Kubeflow, ZenML, Metaflow)",
            description: "Build fully reproducible ML pipelines that handle data ingestion, training, evaluation, and deployment with workflow orchestration, retries, and lineage tracking.",
            estimatedHours: 5,
          },
          {
            name: "Model Deployment patterns — Shadow, Canary, Blue-Green for ML",
            description: "Deploy new model versions safely using shadow mode (log predictions but don't serve), canary deployments (small % traffic), and blue-green switches for instant rollback.",
            estimatedHours: 4,
          },
          {
            name: "GPU cluster management & inference optimization (batching, quantization)",
            description: "Maximize GPU utilization through dynamic batching, reduce model size with INT8/INT4 quantization, and manage multi-GPU workloads with optimal scheduling strategies.",
            estimatedHours: 6,
          },
          {
            name: "Data pipelines for LLM training — data quality, dedup, filtering",
            description: "Build high-quality pre-training and fine-tuning datasets with MinHash deduplication, perplexity-based quality filtering, classifier-based content filtering, and PII removal.",
            estimatedHours: 5,
          },
          {
            name: "Compliance & Governance — model cards, audit trails, PII handling",
            description: "Implement responsible AI practices: document capabilities and limitations in model cards, maintain immutable audit trails for regulated industries, and redact PII from training data.",
            estimatedHours: 4,
          },
          {
            name: "Cost modeling — GPU costs, token economics, build vs buy decisions",
            description: "Calculate the true cost of running ML workloads: GPU instance pricing, API token costs, self-hosting vs managed API tradeoffs, and ROI analysis across different deployment options.",
            estimatedHours: 3,
          },
        ],
        resources: [
          { name: "Chip Huyen — Real-Time ML (Book)", type: "book", url: "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/", difficulty: "advanced" },
          { name: "ZenML / Metaflow Documentation", type: "docs", url: "https://docs.zenml.io/", difficulty: "intermediate" },
          { name: "Anyscale Ray Documentation", type: "docs", url: "https://docs.ray.io/", difficulty: "intermediate" },
          { name: "NVIDIA TensorRT-LLM Guides", type: "docs", url: "https://github.com/NVIDIA/TensorRT-LLM", difficulty: "advanced" },
        ],
      },
    ],
    projects: [
      {
        name: "🔨 Capstone: End-to-End LLM Platform",
        desc: "Build a production LLM platform that includes: an API Gateway with rate limiting & auth, model routing (OpenAI / Anthropic / self-hosted), semantic caching layer, RAG pipeline with evaluation, prompt management dashboard, usage analytics & cost tracking, and observability with OpenTelemetry. Deploy on Kubernetes with CI/CD.",
        skills: ["All System Design", "All LLMOps", "K8s", "Full Stack"],
        milestones: [
          "Build API Gateway with JWT auth, rate limiting, and team cost attribution",
          "Add model router (LiteLLM) supporting OpenAI, Anthropic, and self-hosted models",
          "Implement semantic caching layer with Redis and embedding similarity",
          "Integrate RAG pipeline with RAGAS evaluation and prompt versioning dashboard",
          "Add OpenTelemetry observability (traces, metrics, logs) and deploy on Kubernetes",
          "Write CI/CD pipeline with automated quality gates and one-click rollback",
        ],
      },
      {
        name: "🔨 Capstone: ML-Powered Recommendation Engine",
        desc: "Design and build a recommendation system at scale. Implement feature store, real-time feature computation, model training pipeline with A/B testing, online/offline evaluation, Kafka-based event streaming, and a serving layer that handles 10K+ requests/sec. Full MLOps lifecycle.",
        skills: ["MLOps", "Feature Store", "Streaming", "A/B Testing", "Scale"],
        milestones: [
          "Design feature store and Kafka-based real-time event collection pipeline",
          "Build two-tower candidate generation model with offline evaluation",
          "Implement ranking model with A/B testing infrastructure and statistical testing",
          "Optimize serving layer to handle 10K+ RPS with sub-50ms p99 latency",
          "Build online/offline evaluation pipeline with business metric tracking",
          "Open-source the project with architecture diagram and blog post",
        ],
      },
    ],
    tip: "The capstone LLM Platform project should be your showpiece. Build it incrementally, open-source it, write blog posts about each component. This alone can land you senior/staff ML infrastructure roles.",
  },
];
