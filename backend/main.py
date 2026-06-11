from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from rapidfuzz import process, fuzz
from typing import List
from pydantic import BaseModel

app = FastAPI(title="Fuzzy Search API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DATASET = [
    # Languages
    "JavaScript", "TypeScript", "Python", "Rust", "Go", "Java",
    "C++", "C#", "Ruby", "Swift", "Kotlin", "Scala", "Haskell",
    "Elixir", "Clojure", "Dart", "Lua", "PHP", "R", "Julia",
    # Frontend
    "React", "Vue.js", "Angular", "Next.js", "Nuxt.js", "Svelte",
    "Remix", "Astro", "SolidJS", "Qwik", "Ember.js",
    # Backend
    "Django", "FastAPI", "Flask", "Spring Boot", "Express.js",
    "NestJS", "Laravel", "Ruby on Rails", "ASP.NET", "Gin",
    # Data / AI
    "TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy",
    "Keras", "Hugging Face", "LangChain", "OpenCV", "Spark",
    # DevOps / Cloud
    "Docker", "Kubernetes", "Terraform", "Ansible", "Jenkins",
    "GitHub Actions", "AWS", "Azure", "Google Cloud", "Vercel",
    # Databases
    "PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch",
    "SQLite", "DynamoDB", "Cassandra", "InfluxDB", "Supabase",
    # APIs / Messaging
    "GraphQL", "REST API", "gRPC", "WebSockets", "Apache Kafka",
    "RabbitMQ", "NATS", "Protobuf", "OpenAPI", "Webhook",
]


class SearchResult(BaseModel):
    name: str
    score: float


class SearchResponse(BaseModel):
    query: str
    results: List[SearchResult]
    total: int


@app.get("/api/search", response_model=SearchResponse)
async def search(
    q: str = Query("", description="Search query"),
    limit: int = Query(10, ge=1, le=50),
):
    if not q.strip():
        return SearchResponse(query=q, results=[], total=0)

    matches = process.extract(q, DATASET, scorer=fuzz.WRatio, limit=limit)
    results = [
        SearchResult(name=name, score=round(score, 1))
        for name, score, _ in matches
    ]

    return SearchResponse(query=q, results=results, total=len(results))


@app.get("/api/health")
async def health():
    return {"status": "ok"}
