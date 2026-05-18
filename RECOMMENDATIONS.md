# Database Recommendations (2025–2026)

Synthesized recommendations on which databases are most valuable to learn or implement, based on where the industry is actually heading: AI-native workloads, serverless separation of compute and storage, HTAP/real-time analytics, edge distribution, and the consolidation of developer experience around managed Postgres and open table formats.

## Executive Summary

- **Learn PostgreSQL deeply.** It has absorbed vector, time-series, geospatial, and JSON workloads via extensions, and it is the default of every modern managed platform (Supabase, Neon, Aurora, Crunchy, Cloud SQL).
- **Add SQLite / libSQL (Turso)** for embedded, local-first, and edge-replicated use cases — including on-device AI.
- **Add one analytics engine — DuckDB for in-process work, ClickHouse for real-time at scale.** Open table formats (Iceberg, Delta) make these portable across engines.
- **Keep Redis / Valkey** for caching, queues, and ephemeral state.
- **Pick one specialization per real need:** a vector-native DB only when `pgvector` ceilings out, distributed SQL only when you genuinely need multi-region OLTP, a graph DB only when relationships dominate the workload.

## Technological Trajectories

- **AI-native workloads.** Embeddings, vector search, and hybrid (BM25 + vector) retrieval are table stakes. `pgvector` + HNSW is "good enough" for most RAG; vector-native engines win at >100M vectors or strict latency SLAs.
- **Serverless and separation of compute and storage.** Neon, Aurora Serverless v2, PlanetScale, and Turso prove the pattern: branchable databases, scale-to-zero, per-request billing.
- **HTAP and real-time analytics.** The OLTP/OLAP boundary is dissolving — TiDB, SingleStore, Postgres-with-columnar extensions, and ClickHouse all chase the same workloads.
- **Edge and globally distributed data.** Turso, Cloudflare D1, Spanner, CockroachDB, and Fauna make data placement a routing decision.
- **Developer experience and managed Postgres dominance.** Branching, instant preview environments, and typed clients (Drizzle, Prisma, sqlc) have made Postgres the lingua franca.
- **Open table formats.** Iceberg and Delta decouple storage from engine — your "data warehouse" is increasingly Parquet on object storage, queried by whichever engine fits.

## Tier 1 — Learn first (highest leverage)

### PostgreSQL
The single highest-ROI database to master. Extensions cover most adjacent workloads:
- `pgvector` — vector search (HNSW, IVF).
- `pg_trgm` / `tsvector` — fuzzy and full-text search.
- **PostGIS** — geospatial, still the industry standard.
- **TimescaleDB** — time-series and continuous aggregates.
- **Citus** — horizontal scale-out when needed.

### SQLite / libSQL (Turso)
Embedded by default in mobile, desktop, and AI tooling. libSQL adds edge replication and HTTP access. Critical for local-first apps, on-device AI caches, and CLI tools.

## Tier 2 — High-value specialization

- **ClickHouse** — real-time analytics, observability, product analytics. Brutally fast on append-heavy columnar workloads.
- **DuckDB** — the "SQLite of OLAP." In-process analytics on Parquet/CSV/Iceberg; ideal for notebooks, ETL, and embedded analytics in apps.
- **Redis / Valkey** — still the default in-memory layer for caching, rate limits, queues, pub/sub, and session state. Valkey is the open-source fork to track post-license-change.

## Tier 3 — Workload-specific (pick when you need them)

| Need | Pick |
|---|---|
| Vector at scale beyond `pgvector` | **Qdrant** or **Weaviate** |
| Multi-region strongly-consistent OLTP | **CockroachDB**, **TiDB**, **Spanner** |
| Flexible-schema document store | **MongoDB** |
| Knowledge graphs / agent memory | **Neo4j** |
| Search (lexical + facets) | **OpenSearch**, **Typesense**, **Meilisearch** |
| Time-series at very high cardinality | **InfluxDB**, **Timescale**, **QuestDB** |

## Skip or deprioritize

- **Cassandra / ScyllaDB** unless you have their exact write-heavy, wide-row scale profile — the operational tax is high.
- **Niche NewSQL with thin ecosystems** — pick the survivors (CockroachDB, TiDB, Spanner).
- **Standalone graph DBs for "maybe-someday" graph features** — start with recursive CTEs in Postgres or Apache AGE.
- **Vendor-locked proprietary stores** when an open equivalent (Postgres, ClickHouse, DuckDB) covers 90% of the need.

## Decision matrix

| Workload | First choice | Scale-up choice |
|---|---|---|
| General app / SaaS backend | Postgres | Postgres + Citus or Aurora |
| Embedded / local-first / edge | SQLite / libSQL | Turso |
| Product / event analytics | DuckDB | ClickHouse |
| Cache, queue, rate limit | Redis / Valkey | Redis Cluster |
| RAG / semantic search | Postgres + `pgvector` | Qdrant / Weaviate |
| Time-series | Timescale | ClickHouse / QuestDB |
| Geospatial | PostGIS | PostGIS + Citus |
| Multi-region OLTP | CockroachDB | Spanner |
| Lake / warehouse | Parquet + Iceberg + DuckDB | ClickHouse / Snowflake / Databricks |

## Suggested learning path

1. **PostgreSQL** — schema design, indexes, `EXPLAIN`, transactions, isolation levels, replication.
2. **SQLite / libSQL** — embedded patterns, WAL mode, edge replication.
3. **DuckDB** — columnar thinking, Parquet, Iceberg.
4. **Redis / Valkey** — caching patterns, streams, Lua scripting.
5. **ClickHouse** — materialized views, `MergeTree` family, real-time pipelines.
6. **One vector DB** (start with `pgvector`, graduate to Qdrant if needed).
7. **One distributed SQL** (CockroachDB or TiDB) — only when multi-region consistency is a real requirement.

## Bottom line

If you only learn three databases for the next two years, learn **PostgreSQL**, **SQLite/libSQL**, and **one analytics engine (DuckDB or ClickHouse)**. Everything else is a workload-specific specialization to add when the evidence demands it.
