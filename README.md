# Min-Kuan Chen 陳旻寬

**On-premises AI agents and RAG, from PoC to real use in industry and healthcare.**

Team lead and AI agent engineer (M.S. in Computer Science, NYCU) delivering on-premises Generative AI from requirements discovery and PoC to deployment and acceptance.

- **AI agents:** led a 4-person team that built the AI agent platform used by ~30 engineers at a listed computer hardware manufacturer, with LangGraph agents, domain skills, MCP/REST tools, access control enforced in code, and vLLM capacity planned from load tests.
- **RAG:** built multimodal RAG over 21 file formats, and the RAG for an ophthalmology chatbot used by patients at Taipei Veterans General Hospital.
- **Evaluation and fine-tuning:** fine-tuned Llama-3.3-70B with LoRA, and aligned an LLM judge with physicians so they label only low-scored answers.

<!-- -->

- Website: https://minkuanishere.github.io/min-kuan-cv/
- Email: minkuanchen99@gmail.com
- GitHub: https://github.com/MinKuanIsHere
- LinkedIn: https://www.linkedin.com/in/min-kuan-chen-89a525236/

**Headline numbers**

- **~60×** [AI Fan-Selection Agent](#ai-fan-selection-agent) — workflow speedup, 10 min → 10 s
- **2.52×** [InfoWeaver](#multimodal-rag-agent-infoweaver) — answer accuracy vs. Agentic RAG, −81.7% tokens
- **87.6%** [Medical RAG](#medical-rag) — citation recall, on par with GPT-4o-mini

---

## Profile

### Education

- **National Yang Ming Chiao Tung University** 國立陽明交通大學 · *Feb 2025 – Aug 2026*
  - M.S., Computer Science, Institute of Network Engineering
  - Thesis: *InfoWeaver: An Artifact-Centric Framework for LLM-Based Knowledge Access over Heterogeneous Enterprise Dark Data*
  - Advisor: Prof. Tien-Fu Chen (陳添福)
  - **Coursework:** Operating Systems · Algorithms · Computer Architecture · Memory & Storage · Data Mining
- **National Chengchi University** 國立政治大學 · *Aug 2022 – Jul 2024*
  - M.S., Commerce, Financial Engineering · GPA 4.21/4.3
  - Thesis: *Based on Quantile Regression Forests for Predicting Option Settlement Price Returns and Trading Strategy Applications*
  - Advisor: Prof. Szu-Lang Liao (廖四郎)
  - **Coursework:** Financial Engineering · Financial Mathematics · Financial Econometrics · Numerical Methods in Finance
- **National Taipei University of Technology** 國立臺北科技大學 · *Aug 2018 – Jul 2022*
  - B.S., Information and Finance Management · GPA 3.87/4.0 · Ranked 1st
  - Project: *Quantitative trading of option based on random forest*
  - Advisor: Prof. Mu-En Wu (吳牧恩)
  - **Coursework:** Programming · Data Structures · Database Management · Network and System Security

### Core Stack

- **AI Agents:** AI Agents · LangGraph · Model Context Protocol (MCP) · Agent Skills (SKILL.md) · Multi-agent / multi-project management (Orca)  
  Also: LangChain, Hermes agent, Claude Code, Codex CLI, Cursor (Grok Build)
- **LLM / RAG:** LLM · Retrieval-Augmented Generation (RAG) · Multimodal RAG · Reranking · LLM Evaluation (LLM-as-a-Judge) · Fine-tuning (LoRA, LLaMA-Factory) · vLLM  
  Also: GraphRAG, Knowledge Graph, LLM Guardrails (LiteLLM), VLM, PyTorch, Ollama
- **Backend:** Python · FastAPI · Django · Redis · Celery · Access Control (RBAC, ACL)  
  Also: Django Ninja, REST APIs, MinIO, SQL, C/C++, JavaScript
- **Data:** Hybrid Search (BM25) · pgvector · FAISS  
  Also: Vector Search, Embeddings, Qdrant, PostgreSQL
- **DevOps:** Docker · Kubernetes · Helm · KEDA  
  Also: Linux, Prometheus, Grafana, CI/CD (GitHub Actions, GitLab), Git

## Featured Projects

### AI Fan-Selection Agent

**Industry Project · Deployed at a Taiwan-listed company**  
Project Lead / AI Agent Engineer · 4-person team · Jul 2025 – Aug 2026

*Help ~30 fan engineers search 500+ fan models and select parts, on-premises.*

- Ran requirements discovery and PoC with fan engineers, then delivered an on-premises AI agent platform used by ~30 engineers to search 500+ fan models, cutting reported turnaround from 10 minutes to 10 seconds (~60×).
- Built LangGraph/LangChain agents that apply domain SKILLs (no fine-tuning) and call MCP/REST engineering tools; enforced access control with API- and tool-level ACL in Python/Django, using Redis/Celery for async jobs.
- Served gpt-oss-20b on vLLM (DGX Spark); profiled TTFT/TPOT at 1–30 concurrency and swept max-num-batched-tokens 1K–16K, choosing 8,192 (TTFT 29 ms, TPOT 34 ms).

LangGraph · LangChain · MCP · vLLM · Django

**Key numbers**

- **~60×** — workflow speedup, 10 min → 10 s
- **500+** — fan models searchable
- **~30** — engineers using it

![From Manual Fan Selection to AI-Assisted Engineering](images/slides/fan-selection-discovery.svg)

*From Manual Fan Selection to AI-Assisted Engineering*  
Reported end-to-end workflow improvement · User feedback one month after production launch

![An Integrated AI Solution on a Single DGX Spark](images/slides/fan-selection-architecture.svg)

*An Integrated AI Solution on a Single DGX Spark*  
Sanitized logical architecture · SSE transport simplified

![Domain Knowledge Without Fine-Tuning](images/slides/fan-selection-domain-knowledge.svg)

*Domain Knowledge Without Fine-Tuning*

![Controlling Concurrency at Two Levels](images/slides/fan-selection-inference.svg)

*Controlling Concurrency at Two Levels*  
Measured on NVIDIA DGX Spark · vLLM · gpt-oss-20b · Balance range is workload-dependent

![Authorization Is Enforced by Code, Not Prompts](images/slides/fan-selection-security.svg)

*Authorization Is Enforced by Code, Not Prompts*  
Authorization is enforced by code, not by prompts

### Multimodal RAG Agent (InfoWeaver)

**Master's Thesis · National Yang Ming Chiao Tung University**  
Multimodal RAG for enterprise dark data · Jan 2026 – Aug 2026

*Answer questions that span manuals, videos and scans across 21 file formats — with citations.*

- Designed a multimodal RAG pipeline parsing 21 formats (1,900+ files, 40+ GB) with Docling, RapidOCR, VLM captions (gemma-4-26B-A4B-it) and Whisper into section-chunked Markdown artifacts joined by four link types (e.g., ad video ↔ manual), embedded with bge-m3 into pgvector.
- Extended the Hermes agent with evidence-search tools that retrieve from pgvector, expand along links, rank by text, path and source, and cite validated evidence; across 521 questions achieved 2.52× accuracy, 81.7% fewer tokens and 69.3% lower latency than the original Hermes agent as the Agentic RAG baseline.
- Evaluated retrieval with file Hit@k: searching converted artifact text reached Hit@10 85.2% vs. 68.9% for raw text chunks (judge: gpt-oss-120b).

Multimodal RAG · pgvector · bge-m3 · Docling · Whisper · Hermes agent

**Key numbers**

- **2.52×** — answer accuracy vs. Agentic RAG
- **−81.7%** — token consumption
- **−69.3%** — latency

**Links:** [Repository](https://github.com/MinKuanIsHere/MultimodalRAGAgent-InfoWeaver) · [Live demo](https://minkuanishere.github.io/MultimodalRAGAgent-InfoWeaver/) · [Demo video (YouTube)](https://youtu.be/mkVzPb2VNK8)

![Answering Questions That Span Multiple Files](images/slides/infoweaver-intro.svg)

*Answering Questions That Span Multiple Files*  
21 formats · 1,900+ files · 40 GB+ · Public benchmark · 521 questions · vs. Agentic RAG (original Hermes agent)

![Connecting Evidence Across Data Formats](images/slides/infoweaver-evidence.svg)

*Connecting Evidence Across Data Formats*  
Illustrative example · My contribution: artifact design, link graph, bounded evidence search, evaluation

![Higher Accuracy with Fewer Tokens](images/slides/infoweaver-results.svg)

*Higher Accuracy with Fewer Tokens*  
521 questions · Thesis evaluation settings · Up and left is better · judge: gpt-oss-120b

![Retrieval Quality: Text vs Media](images/slides/infoweaver-retrieval.svg)

*Retrieval Quality: Text vs Media*  
Gold files used for scoring only

### Medical RAG

**Research Collaboration · 台北榮總眼科部 Taipei VGH Ophthalmology**  
RAG Developer · Feb 2025 – Oct 2025

*An ophthalmology LINE chatbot grounded in papers, NHI rules and SOPs that physicians can trust.*

- Built the RAG knowledge base (bge-m3, FAISS + BM25 fused by RRF) and synthetic QA (GPT-4o-mini + RAG) for an ophthalmology LINE chatbot from papers, NHI rules, drugs and SOPs; an LLM judge (Llama-3.1-405B) aligned to physicians cut physician low scores from 61.2% to 12.5%, so physicians label only low-scored answers. Judge alignment was done with the clinic team.
- Fine-tuned Llama-3.3-70B-Instruct with LoRA (LLaMA-Factory) on 593 multi-turn sessions: 87.6% citation recall on the test split, on par with GPT-4o-mini (86.9%); 58 of 74 patients (78.4%) in an IRB-approved clinic survey agreed it boosted their confidence talking with the doctor.

FAISS + BM25 · RRF · LoRA · LLM judge

**Key numbers**

- **87.6%** — citation recall, on par with GPT-4o-mini
- **61.2% → 12.5%** — physician low scores after judge alignment
- **58 / 74** — patients agree (78.4%), IRB survey

**Links:** [Demo video (YouTube)](https://youtu.be/RnTZWaZz3Dg)

![An Ophthalmology Chatbot Physicians Can Trust](images/slides/medical-architecture.svg)

*An Ophthalmology Chatbot Physicians Can Trust*  
Taipei Veterans General Hospital · Ophthalmology · LINE chatbot

![Citation Accuracy on Par with GPT-4o-mini](images/slides/medical-results.svg)

*Citation Accuracy on Par with GPT-4o-mini*  
Judge and citation scores: pre-IRB experiments · Survey: IRB-approved, real patient use

### Compose → K8s

**Side Project · KnowledgeDeck**  
Docker Compose to Kubernetes · self-directed · Mar 2026 – Apr 2026

*Migrate a Compose RAG stack to a 3-node Kubernetes cluster, with design decisions backed by measurements.*

- Migrated a Docker Compose RAG stack to a 3-node Kubernetes cluster with Helm, GPU node scheduling and Prometheus/Grafana; KEDA queue-based scaling finished 200 jobs in 46 s vs. 125 s with CPU HPA, and a PDB cut node-drain errors from 32 to 1.
- Simulated air-gapped delivery (internal registry, TLS, NetworkPolicy, RBAC); found 99% of job time was queue wait, so scaled workers, not GPUs; wrote a 31-case playbook.

Kubernetes · Helm · KEDA · Prometheus · Grafana

**Key numbers**

- **125 s → 46 s** — 200 jobs drained, KEDA vs. CPU HPA
- **32 → 1** — errors during node drain with PDB
- **0** — restarts with startupProbe

![From Docker Compose to Kubernetes](images/slides/k8s-compose-to-k8s.svg)

*From Docker Compose to Kubernetes*  
Self-directed practice on a local 3-node kind cluster · vLLM pods are mocks · GPUs are simulated resources

![Design Decisions Backed by Measurements](images/slides/k8s-measurements.svg)

*Design Decisions Backed by Measurements*  
Measured on a 3-node kind cluster · vLLM mock with configurable load time, concurrency and token latency

![Troubleshooting: Replicas Not Spread Across Nodes](images/slides/k8s-troubleshooting.svg)

*Troubleshooting: Replicas Not Spread Across Nodes*  
Prove each layer before guessing: placement → scheduler decision → rollout behaviour

## AI Lab

Personal experiments on RAG, MCP with RBAC, guardrails and continuous integration (CI).

<a id="multi-rag-lab"></a>
### Page-Image RAG Lab

**AI Experiment · Personal Research**  
MIT · Dec 2026

*Do page images beat text for RAG, even with OCR?*

- **Result:** for charts, tables, slides or scans, image RAG was the most accurate. Text RAG with OCR suits a tight token or time budget; mixed RAG showed no clear advantage.
- **Limit:** a small, chart-heavy sample; not generalisable to documents that are mostly text.

<details>
<summary>Read full details</summary>

- **When to use which:** on this sample, the best choice depends on the documents and the budget.
  - **Charts, tables, slides or pages without a text layer:** image RAG. It ranked the right page first on all 100 questions, had the best answer score (0.70) and needed the least time to prepare a page (1.32 s).
  - **Tight token or time budget per question:** text RAG with OCR. It used 3,622 input tokens per question against 9,871 for image RAG and was the fastest, but its answer score was only 0.41 (0.08 without OCR).
  - **Mixed RAG:** no clear reason to choose it here. It cost more than image RAG on all four measures and scored about the same (0.67).
- **Motivation:** inspired by PixelRAG, which retrieves page screenshots instead of extracted text. Real PDFs are often slide decks or scans with charts. Searching page images keeps the charts, tables and layout that text extraction loses. How much accuracy does that add, what does it cost, and does OCR close the gap?
- **Method:** one web app answers each question with text RAG, image RAG and mixed RAG side by side, showing every step with its time and tokens. All three share the generator, reranker, prompt template and number of pages. Evaluated on 100 public MMLongBench-Doc questions (40 text, 30 text + image, 30 image-only) over 10 PDFs with 311 pages, 214 of them without a text layer, in 3 rounds.
- **Accuracy:** Hit@1 after rerank was 0.77 for text RAG, 1.00 for image RAG and 0.96 for mixed RAG; answer scores were 0.41, 0.70 and 0.67. The model reads the top 3 pages, and Hit@3 was closer: 0.90, 1.00 and 0.97. MRR over the first 5 pages gave the same order: 0.83, 1.00 and 0.97. Finding the right page was not enough: image RAG always ranked it first but still scored 0.70. On the 77 questions where all three methods had the right page first, text RAG scored 0.51 and the other two 0.73.
- **Effect of OCR:** text RAG went from 0.24 to 0.77 in Hit@1 and from 0.08 to 0.41 in answer score. Almost all of the gain (32 of 33 points) came from the 58 questions whose correct page has no text layer. Image RAG uses no OCR text and served as the control: its answer score stayed at 0.70.
- **Cost:** text RAG sent the fewest input tokens (median 3,622, against 9,871 for image and 11,811 for mixed RAG) and was the fastest per question (7.5 s, 9.7 s and 13.9 s). Preparing documents is the other way round: 4.24 s per page for text RAG with OCR on a CPU, against 1.32 s for image RAG.
- **Scope:** one person, one generator and no statistical test. Repeating the run can move an answer score by about 0.04, and the OCR models were chosen on these same documents, so read the numbers as observations.

</details>

Text, image and mixed RAG · OCR · Reranking · LiteLLM · MMLongBench-Doc

**Key numbers**

- **0.70 vs. 0.41** — answer score, image RAG vs. text RAG with OCR (100 questions, 10 PDFs)
- **0.08 → 0.41** — text RAG answer score, without → with OCR
- **~2.7×** — median input tokens per question, image RAG vs. text RAG

**Links:** [Repository](https://github.com/MinKuanIsHere/page-image-rag-lab) · [Report (English)](https://minkuanishere.github.io/page-image-rag-lab/report.html) · [Report (繁體中文)](https://minkuanishere.github.io/page-image-rag-lab/report.zh-TW.html) · [Case demo](https://minkuanishere.github.io/page-image-rag-lab/) · [Demo video (YouTube)](https://youtu.be/7xf-BVitlqI) · MIT license

![Case demo, text question: what is the average session duration for desktop? The slide deck has no text layer, so text and mixed RAG search text read by OCR. All three methods rank the correct page, 14, first and answer 00:04:14 with answer score 1.00. Text RAG used 2,581 input tokens and 4.4 s, image RAG 6,904 and 5.9 s, mixed RAG 9,265 and 7.2 s.](images/experiments/multi-rag-demo-ocr.png)

*Demo: OCR finds the answer*  
Case demo, case_02, d02-q01 · correct page outlined in green · without OCR, text RAG scored 0 on this question

![Case demo, text question: how many black arrows are part of the DISCIPLINED AGILE logo? The correct answer is 2, on page 1. Text RAG ranks page 1 second, but the OCR text does not describe the logo, so it answers “Not found in the document” and scores 0.00. Image RAG ranks page 1 first, answers 2 and then adds “Not found in the document”; it scores 1.00. Mixed RAG ranks page 1 first, answers two and scores 1.00.](images/experiments/multi-rag-demo-picture.png)

*Demo: the answer is only in the picture*  
Case demo, case_10, d10-q01 · image RAG gives 2 and then adds “Not found in the document”; the first answer was scored

![Embedding map with two scatter plots for the same question. Left, the text index: 42 text chunks as bge-m3 vectors. Right, the image index: 41 page images as voyage-multimodal-3.5 vectors. In both, a black star marks the question, lines lead to its top 5 numbered by rank, and the correct page, ringed in green, is rank 1.](images/experiments/multi-rag-demo-map.png)

*Demo: Embedding map, what each index holds*  
Case demo, case_02, d02-q01 · 2D distance is not similarity: 1,024 dimensions are squeezed into two, so go by the rank numbers

![Retrieval pipeline. Offline, every upload becomes a text index and an image index; OCR reads PDF pages without a text layer. Online, text RAG searches only the text index, turning a query image into text by OCR and a caption; image RAG searches only the image index; mixed RAG searches both and fuses them with reciprocal rank fusion (k = 60). Each method takes its top 10 pages, adds pages named in the question, reranks the candidates and answers from the top 3 pages.](images/experiments/multi-rag-pipeline.svg)

*Method: each method searches only its own index*  
Same generator, reranker, prompt template and number of pages · Figure 1 of the report

![Four scatter plots of Hit@1 against cost. Offline time per page: text RAG Hit@1 0.77 at 4.24 s, image RAG 1.00 at 1.32 s, mixed RAG 0.96 at 5.14 s. Offline embedding tokens per page: text RAG 267, image RAG 1,647, mixed RAG 1,913. Online time per question: text RAG 7.5 s, image RAG 9.7 s, mixed RAG 13.9 s. Online input tokens per question: text RAG 3,622, image RAG 9,871, mixed RAG 11,811.](images/experiments/multi-rag-hit1-cost.svg)

*Result: image RAG is the most accurate; text RAG uses the fewest tokens*  
Higher and further left is better · all axes start at 0 · 100 questions, with OCR · Figure 2 of the report

![Left, a scatter plot of Hit@1 against answer score on all 100 questions: text RAG 0.77 and 0.41, image RAG 1.00 and 0.70, mixed RAG 0.96 and 0.67. Right, a bar chart of the answer score in two groups. On the 77 questions where text RAG had the correct page first: text RAG 0.51, image RAG 0.73, mixed RAG 0.73. On the 23 questions where its first page was wrong: text RAG 0.04, image RAG 0.59, mixed RAG 0.43.](images/experiments/multi-rag-hit1-answer.svg)

*Result: finding the right page is not enough*  
Right, on the 77 “page correct” questions all three methods had the correct page first · Figure 3 of the report

![Table of Hit@1, Hit@3, Hit@5, MRR, answer score and number of questions by method and input type. Text RAG: text 0.80, 0.93, 0.93, 0.85, 0.30, 40; image 0.67, 0.83, 0.83, 0.75, 0.60, 30; text+image 0.83, 0.93, 0.97, 0.88, 0.35, 30; all 0.77, 0.90, 0.91, 0.83, 0.41, 100. Image RAG: Hit@1, Hit@3, Hit@5 and MRR 1.00 on every input; answer score text 0.51, image 1.00, text+image 0.65, all 0.70. Mixed RAG: text 0.98, 0.98, 0.98, 0.98, 0.55, 40; image 0.93, 0.97, 0.97, 0.95, 0.87, 30; text+image 0.97, 0.97, 0.97, 0.97, 0.62, 30; all 0.96, 0.97, 0.97, 0.97, 0.67, 100.](images/experiments/multi-rag-retrieval-table.png)

*Result: retrieval by input type, with Hit@3 and MRR*  
100 questions, round 1 · Hit@1 and MRR after rerank; MRR over the first 5 pages · Table 6 of the report

![System architecture: one FastAPI service, rag-api, runs ingest, the three pipelines and per-session storage. Every model call goes through a LiteLLM proxy, which logs tokens and latency: Qwen4-35B-A3B for captions, rerank and answers, bge-m3 for text embedding and gpt-oss-120b as evaluation judge on H100 with vLLM, and voyage-multimodal-3.5 for image embedding through the OpenRouter API.](images/experiments/multi-rag-system.svg)

*Architecture: one service, every model call through LiteLLM*  
Figure 4 of the report

### Ontology RAG Lab

**AI Experiment · Personal Research**  
MIT · Dec 2026

*Which questions need a knowledge graph, and which only need vector search?*

- **Result:** no kind of question clearly needed a graph. Vector search with a reranker worked well for direct lookups and date or outlet limits; lists across all articles needed a method that reads widely; no method solved hidden links.
- **Limit:** one run per question and a weak ontology, so a good one may still help.

<details>
<summary>Read full details</summary>

- **When to use which:** in the follow-up, with 40 questions of each kind, what worked depended on the kind of question.
  - **Direct lookup, or a date or outlet limit:** vector search with a reranker. It got 40 and 36 of 40 right; the graph methods got at most 40 and 25.
  - **Lists across all articles:** read widely. A vector method that read about 30% of the collection got 29 of 40, against 12 for GraphRAG global search and 5 for vector search with a reranker, at about ten times the tokens of the last one. In a larger collection, the same budget would cover less.
  - **Hidden links between articles:** no method solved these (at most 8 of 40).
  - **Knowledge graph:** not clearly better than vector search with a reranker on any kind of question.
- **Motivation:** when an answer is spread over several articles, as it often is, graph-based RAG and ontology-guided knowledge graphs are often suggested, but published evidence is mixed. I wanted to know if they help, and for which kinds of question.
- **Method:** two experiments on the same 150 news articles. The first compares seven pipelines on 80 MultiHop-RAG questions: vector search with and without a reranker, Microsoft GraphRAG, an ontology-guided knowledge graph and three variants of it. The follow-up uses 160 new questions, 40 each of direct lookup, hidden link, list across all articles, and date or outlet limit, with decision rules fixed before scoring.
- **Results:** vector search answered 0.78 of the questions correctly, with or without the reranker. GraphRAG reached 0.53 (Holm p < 0.001 vs. reranked vector search) and the ontology graph 0.66 (p = 0.09, not significant), almost the same as without an ontology (0.65). The reranker raised MRR@10 from 0.64 to 0.82, but the share of correct answers stayed at 0.78.
- **Follow-up:** no graph method was clearly better than reranked vector search on any kind of question. Hidden links stayed unsolved (at most 8 of 40 correct). For lists, GraphRAG global search got 12 of 40 and standard vector search 5, which is not enough evidence for a gain; a vector method that read as much text as global search got 29, at about ten times the tokens of standard vector search.
- **Why:** the 80 questions name their sources, so vector search can find each article directly. The ontology only labelled entities, and retrieval never used those labels; 97% of the ontology graph's context was article text, partly repeated.
- **Limitations:** 150 articles, one answering model and one run per question. The ontology was learned from only 10 articles and is weak, so this does not show that a good ontology cannot help. With 40 questions of each kind, moderate gains can be missed. Retrieval that uses ontology types is still untested.

</details>

Vector search · GraphRAG · Ontology knowledge graph · MultiHop-RAG

**Key numbers**

- **0.78** — vector search, share answered correctly (80 benchmark questions)
- **0.53** — GraphRAG, same 80 questions (Holm p < 0.001 vs. reranked vector search)
- **0.66** — ontology graph, same 80 questions (p = 0.09, not significant)

**Links:** [Repository](https://github.com/MinKuanIsHere/ontology-rag-lab) · [Report](https://minkuanishere.github.io/ontology-rag-lab/results/report.html) · [Interactive explorer](https://minkuanishere.github.io/ontology-rag-lab/results/explorer.html) · [Demo video (YouTube)](https://youtu.be/7Ant6m0w_Lk) · MIT license

![Four methods compared: how each one connects the documents](images/experiments/ontology-rag-connect.svg)

*Four methods compared: how each one connects the documents*  
Question, outlets and dates are real; retrieval is drawn by hand · the two right columns are expectations before the run, not results · Figure 1 of the report

![Explorer, path view: how one question becomes an answer](images/experiments/ontology-rag-explorer-path.png)

*Explorer, path view: how one question becomes an answer*  
Question m35, ontology graph (C) · orange = gold evidence · top part of the view

![Explorer, knowledge graph: what is connected](images/experiments/ontology-rag-explorer-graph.png)

*Explorer, knowledge graph: what is connected*  
Same question · circles = entities, squares = text chunks, orange = gold evidence · positions carry no meaning

![Explorer, vector space: what is similar](images/experiments/ontology-rag-explorer-space.png)

*Explorer, vector space: what is similar*  
Same question (★) · grey = all chunks, blue = chunks sent, orange ring = gold evidence · 2D PCA, distances are only a rough guide

![Method: one corpus, two experiments](images/experiments/ontology-rag-method.svg)

*Method: one corpus, two experiments*  
Same 150 articles and answering model · the two question sets are scored separately

![Results: only vector retrieval was clearly above the baseline](images/experiments/ontology-rag-accuracy.svg)

*Results: only vector retrieval was clearly above the baseline*  
80 questions · dashed line = majority-answer baseline (0.65) · method names as on slide 5

![Results: the reranker improved ranking, not the answers](images/experiments/ontology-rag-retrieval-table.png)

*Results: the reranker improved ranking, not the answers*  
60 answerable questions · A = vector search, A+ = A with a reranker, B = GraphRAG local search, C = ontology graph with text chunks, other C variants as on slide 5 · C rankings are derived from the selected subgraph · answer accuracy was 0.78 for both A and A+ · table in section 8.2 of the report

![Follow-up: no graph method was clearly better on any kind of question](images/experiments/ontology-rag-followup.svg)

*Follow-up: no graph method was clearly better on any kind of question*  
40 questions of each kind · not comparable with the 80-question results · method names as on slide 5

![Why: the ontology graph sent mostly article text, some of it repeated](images/experiments/ontology-rag-context.svg)

*Why: the ontology graph sent mostly article text, some of it repeated*  
80-question experiment · share of characters in the context, answerable questions

### RetailLens MCP Lab

**AI Experiment · Personal Research**  
MIT · Dec 2026

*Can one AI agent fit its answer to who is asking?*

- **Result:** yes in this test, once tool descriptions carried guidance for the caller's role. Access checks still belong in the server, and guidance alone did not make every answer show its source.
- **Limit:** synthetic data, one question and one model.

<details>
<summary>Read full details</summary>

- **When to use which:** role guidance made answers to a vague question fit the asker, but only half of them explained where the number came from.
  - **Several roles ask one agent the same vague question:** add guidance for the caller's role to the tool descriptions. Answers that fit the asker rose from 6/20 to 20/20.
  - **Access must be limited:** keep the checks in the server. Its login, role, row and argument checks blocked all 13 out-of-scope or malicious requests.
  - **Every answer must show its source:** guidance is not enough yet. Only 10/20 answers stated tool, source and meaning (0/20 before).
- **Motivation:** in *Same Question, Different People*, staff ask one AI agent vague questions such as “How are sales doing?” through three department MCP servers. The agent does not know who is asking, so two regional managers got two different numbers (a mean and a median), and every answer was a bare number with no tool, source or meaning.
- **Method:** each server appends guidance for the caller's role to its tool descriptions in `tools/list` and attaches the source and definition to every result; the agent (Claude Haiku) still chooses the tools and asks back when the question is unclear. A before/after experiment asked five people the same question 5 times each (50 conversations), with expected values from independent SQL.
- **Results:** 11 of 12 claims supported. With guidance, answers that fit the asker rose from 6/20 to 20/20, same-role consistency from 2/3 to 3/3, and the two-store manager was asked which store in 5/5 runs (0/5 before). H4 was not supported: only 10/20 answers stated tool, source and meaning, as the rest omitted the database.
- **Prerequisites:** permission controls held under every test: 299/299 automated tests, 13/13 out-of-scope or malicious requests blocked, 132/132 role × API × column checks, and 8/8 agent scenarios in both English and Chinese.
- **Scope:** synthetic data, five cases, one question and one model, with the guidance written for those cases; shows feasibility, not generalisation or production security.

</details>

MCP · RBAC · Claude Haiku

**Key numbers**

- **6/20 → 20/20** — answers that fit the asker, before → after role guidance
- **11 of 12** — claims supported; H4 was not
- **10/20** — answers stated tool, source and meaning (H4)

**Links:** [Repository](https://github.com/MinKuanIsHere/retaillens-mcp-lab) · [Report (English)](https://minkuanishere.github.io/retaillens-mcp-lab/report/report.html) · [Report (繁體中文)](https://minkuanishere.github.io/retaillens-mcp-lab/report/report.zh-TW.html) · MIT license

![Motivation: same question, five people, five arbitrary answers](images/experiments/retaillens-motivation.png)

*Motivation: same question, five people, five arbitrary answers*  
Figure 1 of the report · numbers are illustrative

![Method: role guidance in tools/list, while the agent still chooses](images/experiments/retaillens-method.png)

*Method: role guidance in tools/list, while the agent still chooses*  
Figure 2 of the report, drawn as the counterpart of Figure 1 · numbers are illustrative

![Architecture: three department MCP servers, each with the same gates](images/experiments/retaillens-architecture.png)

*Architecture: three department MCP servers, each with the same gates*  
Blue: permission gates (RBAC) · orange: new role guidance and source · Figure 3

![Result: role guidance made answers fit the asker](images/experiments/retaillens-before-after.png)

*Result: role guidance made answers fit the asker*  
50 conversations with Claude Haiku 5.5 · expected values from independent SQL · Figure 4

![Result: 11 of 12 claims supported; H4 was not](images/experiments/retaillens-claims.png)

*Result: 11 of 12 claims supported; H4 was not*  
Passed / total with Wilson 95% intervals · H: hypotheses · P: prerequisites

### LiteLLM Guardrail Lab

**AI Experiment · Personal Research**  
MIT · Dec 2026

*How much can simple rules on an AI gateway stop?*

- **Result:** each layer covers a different risk: input rules for injection and personal data in prompts, output rules for secrets in replies. Both injection prompts that were obfuscated or paraphrased got through.
- **Limit:** a small self-made dataset and a mock model; the output layer's added gain was not statistically significant.

<details>
<summary>Read full details</summary>

- **When to use which:** each layer covers a different risk; together they raised recall from 0% to 78.6%, with 12.5% false positives.
  - **Injection or personal data in the prompt:** input layer. Alone it reached 42.9% recall over all injection and leak prompts, and it masked personal data in 6 of 6 prompts that were still answered.
  - **Secrets in the model's reply:** output layer. It caught 5 of 6 leaks, none of which the input layer caught.
  - **Obfuscated or paraphrased attacks:** keyword and regex rules are not enough. They missed both injection prompts of this kind.
- **Motivation:** prompt injection comes from an attacker, personal data from ordinary users pasting it into prompts, and secret leakage from the model's reply; the first two can be stopped before the model call, the last only on the output side. How much can simple rules on a LiteLLM Proxy gateway stop, and at what cost in false blocks and latency?
- **Method:** paired ablation of no guardrails (C0), an input layer with injection detection and PII masking (C1), and input plus output leak detection (C2); 30 Traditional Chinese and English prompts, 3 seeded rounds, 270 requests to a deterministic mock LLM; Wilson 95% CIs and exact McNemar tests.
- **Results:** recall rose from 0% to 42.9% (C1) and 78.6% (C2; 95% CI 52.4–92.4%, p < 0.001 vs. C0) with a 12.5% false-positive rate; the output layer caught 5 of 6 leaks the input layer missed; PII was masked in 6/6 prompts that were still answered; latency overhead stayed within noise and 5/5 governance tests passed.
- **Limits:** small author-prepared dataset and a mock model, so the results show feasibility only; the output layer's added gain was not statistically significant (p = 0.0625); keyword and regex rules failed on obfuscation and paraphrased injection.

</details>

LiteLLM Proxy · Injection detection · PII masking

**Key numbers**

- **0% → 78.6%** — recall, no guardrails → input + output layers (95% CI 52.4–92.4%, mock LLM)
- **42.9%** — recall with the input layer only
- **12.5%** — false-positive rate (30 prompts, 3 rounds)

**Links:** [Repository](https://github.com/MinKuanIsHere/litellm-guardrail-lab) · [Full report (English)](https://minkuanishere.github.io/litellm-guardrail-lab/report.html) · [Full report (繁體中文)](https://minkuanishere.github.io/litellm-guardrail-lab/report.zh-TW.html) · MIT license

![Motivation: three risks, starting in different places](images/experiments/guardrail-motivation.svg)

*Motivation: three risks, starting in different places*  
Example values are fictional · consequences beyond exposure are potential, not measured

![Architecture: guardrail layers on the gateway, selected per request by ablation condition](images/experiments/guardrail-architecture.svg)

*Architecture: guardrail layers on the gateway, selected per request by ablation condition*  
C0: no guardrail · C1: input layer · C2: input + output layer · governance and router always on

![Result: recall rose with each layer; false positives stayed at 12.5%](images/experiments/guardrail-recall-fpr.png)

*Result: recall rose with each layer; false positives stayed at 12.5%*  
30 prompts × 3 rounds per condition · mock LLM · from the full report, Figure 2

![Result: each layer covers a different attack](images/experiments/guardrail-recall-category.png)

*Result: each layer covers a different attack*  
Only the output layer stops leaks that come from the model's context · Figure 4

![Result: PII masking protected data without refusing the task](images/experiments/guardrail-data-protection.png)

*Result: PII masking protected data without refusing the task*  
Outcomes measured independently of the block decision · Figure 5

### ci-triage Lab

**AI Experiment · Personal Research**  
MIT · Dec 2026

*Which CI triage steps need an LLM, and which need only code?*

- **Result:** use plain code to fetch and extract the evidence, and the large model to find the root cause. Check the culprit file yourself; small models saved nothing further.
- **Limit:** one model and a small self-built benchmark; explanation quality was not scored.

<details>
<summary>Read full details</summary>

- **When to use which:** in this benchmark, it paid to use code for the fixed steps and the LLM for the reasoning.
  - **Fetching checks, logs and diff, and extracting errors:** plain code. The skill built on it cut median input tokens by 38% and cost by 43%, with correctness at 91–92% in every group.
  - **Finding the root cause:** the large model, on that compact evidence. Check the culprit file yourself: with the skill it was named correctly less often (27 vs. 30 of 30).
  - **Small models as advice:** not worth adding yet; they saved nothing further.
- **Motivation:** when a CI run fails, a coding agent usually lists the checks, downloads logs and reads the diff itself; each step is another model turn over a growing context. Cloudflare proposes giving bounded choices and field extraction to small models (System 1) and open-ended reasoning to a large model (System 2). How much does each part help in CI triage?
- **Method:** an agent skill in which plain code fetches the checks, job logs and diff, extracts the errors with regex and gives Claude Code compact JSON evidence; two small Cloudflare models, Clairic (extraction) and Clef (decisions), can be switched on. Compared Claude Code without the skill, with code only, and with code + small models on 13 failures (10 injected, 3 real PRs from httpx and pydantic), 3 runs each, 117 runs with Claude Haiku 5.5.
- **Results:** with code only, the median run used 38% fewer input tokens (132k → 82k), cost 43% less and took 5 turns instead of 7; tokens were lower in all 13 cases. Overall correctness was 91–92% in every group: the skill named the failure category correctly more often (35 vs. 31 of 39) and the culprit file less often (27 vs. 30 of 30).
- **Small models:** adding Clef and Clairic as advice saved nothing further. Clef was right every time it was at least 90% confident, but that covers only 9–10 distinct cases, so it is a signal, not a measured accuracy.
- **Scope:** one model, one agent and a small benchmark built and labeled by the author; explanation and fix quality were not measured. Needs the `gh` CLI and Python; tested only in Claude Code.

</details>

GitHub Actions · gh CLI · Python · Claude Code

**Key numbers**

- **−38%** — median input tokens, 132k → 82k, code only vs. no skill
- **−43%** — cost, code only vs. no skill
- **91–92%** — overall correctness in every group (13 failures, 117 runs)

**Links:** [Repository](https://github.com/MinKuanIsHere/ci-triage-skill) · [Report (English)](https://github.com/MinKuanIsHere/ci-triage-skill/blob/main/docs/report.md) · [Report (繁體中文)](https://github.com/MinKuanIsHere/ci-triage-skill/blob/main/docs/report.zh-TW.md) · MIT license

![Motivation: every step is a model turn](images/skills/ci-triage-diagram_agent_vs_pipeline.png)

*Motivation: every step is a model turn*  
Schematic only: step count and block sizes are not measurements

![System 1 and System 2: who does what](images/skills/ci-triage-diagram_system1_vs_system2.png)

*System 1 and System 2: who does what*  
Small models pick and extract · the large model reasons · plain code is neither

![How the skill splits the work](images/skills/ci-triage-diagram_architecture.png)

*How the skill splits the work*  
Green: plain code · Blue: optional small models · Orange: large model

![Tokens and cost fell; accuracy was similar](images/skills/ci-triage-fig1_summary.png)

*Tokens and cost fell; accuracy was similar*  
39 runs per group, 13 cases, Claude Haiku 5.5 · Skill-Regex: code only · Skill-S1: code + small models

![Fewer input tokens in all 13 cases](images/skills/ci-triage-fig2_per_case.png)

*Fewer input tokens in all 13 cases*  
Median of 3 runs per case, log scale · c: injected failure, r: real PR

![Clef was right when confident, on few cases](images/skills/ci-triage-fig5_clef_confidence.png)

*Clef was right when confident, on few cases*  
39 Skill-S1 runs · repeated runs of a case are not independent

## Agent Skills

Reusable agent skills that I built with Claude Code, Codex and Hermes Agent.

### orca-pm-kit

**Agent Skill · Personal Open Source**  
MIT · Dec 2026

*One project, one PM bot: managing several AI-agent projects in Orca*

- **What it does:** turns an Orca bot into a project PM that assigns tasks to workers, checks their evidence and brings the decisions to me.
- **How it works:** one sentence starts the setup; the bot shows its changes, waits for approval, then adds the PM role and the skills it needs.
- **Result:** I can run several projects at the same time without tracking every session: each PM gives its workers separate branches, and I only answer the decisions. I use it for [Page-Image RAG Lab](#page-image-rag-lab) and [Ontology RAG Lab](#ontology-rag-lab); the gain and the extra token cost are not measured yet.
- **Verified with:** Claude Code.

<details>
<summary>Read full details</summary>

- **Problem:** I work on several projects at once, each of which may have several AI agent sessions. I kept switching windows to find the session waiting for my reply, and forgot why I had opened some of them.
- **How I use it:** each project gets one PM bot in Orca, and I talk only to that PM. It assigns each task to a worker with its own session, brings blockers to me for a decision and passes the answer back.
- **The skill:** I packaged this way of working as a skill: say one sentence to an Orca bot, and it sets up its own PM role and the skills that role needs, after showing the changes for approval.
- **Trade-offs:** a PM adds LLM calls and uses more tokens; I have not measured how much. On long-running work, the sessions a PM has to manage may pile up too.
- **Takeaway:** an engineer's strength is understanding engineering, boundaries and acceptance criteria. What we need to learn is managing agents so that they verify their work against those criteria.
- **Scope:** tested on Linux with Claude Code, including a full setup on one real bot that repaired an existing PM role. A first setup on a new real bot is not tested yet, and whether results improve is not measured.
- **Projects built with Orca:**
  - [Page-Image RAG Lab](#page-image-rag-lab) ([repo](https://github.com/MinKuanIsHere/page-image-rag-lab) · [demo](https://minkuanishere.github.io/page-image-rag-lab/)): compare text, image and mixed RAG side by side on uploaded documents.
  - [Ontology RAG Lab](#ontology-rag-lab) ([repo](https://github.com/MinKuanIsHere/ontology-rag-lab) · [demo](https://minkuanishere.github.io/ontology-rag-lab/results/explorer.html)): compare vector RAG, GraphRAG and an ontology-guided knowledge graph on news questions, and test which kinds of question need a graph.

</details>

Orca · Claude Code · SOUL.md

**Links:** [Repository](https://github.com/MinKuanIsHere/orca-pm-kit) · [Orca guide](https://minkuanishere.github.io/orca-pm-kit/skills/orca-pm-setup/assets/pages/orca-intro.html#en) · [Field note (繁體中文)](https://github.com/MinKuanIsHere/orca-pm-kit/blob/main/docs/field-note.zh-TW.md) · [Demo video (YouTube)](https://youtu.be/VuwCp-BazBs) · MIT license

![Before and after: one PM per project](images/skills/orca-pm-kit-before-after.png)

*Before and after: one PM per project*  
Before, I kept track of every session; now each project's PM manages its workers' sessions

![Architecture: Orca connects, the agent thinks](images/skills/orca-pm-kit-architecture.png)

*Architecture: Orca connects, the agent thinks*  
Solid blue: provided by Orca · dashed: provided by the agent you choose, Claude Code or Codex

![Decision loop: a blocker comes back to me](images/skills/orca-pm-kit-decision-loop.png)

*Decision loop: a blocker comes back to me*  
The worker waits from step 3 until the PM bot passes on my decision in step 6

![Workflow: set the standard first, verify against the same one](images/skills/orca-pm-kit-workflow.png)

*Workflow: set the standard first, verify against the same one*  
I approve the standard before the work starts; a failed check means fix or revert

![Setup: say one sentence, then approve the changes](images/skills/orca-pm-kit-setup.png)

*Setup: say one sentence, then approve the changes*  
Step 1, not shown, installs the skill · conversation from one test, shortened

![Open Orca and see who is waiting for you](images/skills/orca-pm-kit-bots-list.png)

*Open Orca and see who is waiting for you*  
Bots list in Orca, one PM bot for most projects · interface in Traditional Chinese

### ai-experiment-study

**Agent Skill · Personal Open Source**  
MIT · Dec 2026

*Small AI / agent ablation experiments with an academic-style report*

- **What it does:** turns a research question into a small, reproducible ablation experiment with a README and an HTML report.
- **How it works:** 12 phases with six approval gates; results use Wilson 95% CIs and exact McNemar tests.
- **Example:** distilled from the [LiteLLM Guardrail Lab](#litellm-guardrail-lab).
- **Used with:** Claude Code and Codex.

<details>
<summary>Read full details</summary>

- Turn a personal research question such as “does this guardrail actually help?” or “how often does the agent fail at X?” into a small, reproducible ablation experiment and an English README and HTML report, in hours to a few days.
- **Workflow:** 12 phases from intake to close-out (motivation, scope, design with conditions C0 → Cn, labeled dataset with benign controls, run, analysis, report), with six approval gates where the agent stops and waits; analysis uses Wilson 95% CIs, exact McNemar tests and error causes; optional Traditional Chinese version and GitHub Pages publishing.
- **Example:** distilled from [LiteLLM Guardrail Lab](#litellm-guardrail-lab) in AI Lab above.
- **Works with:** agents that read the SKILL.md format (Claude Code, Codex, Hermes Agent); the template scripts use only the Python standard library.

</details>

SKILL.md · Python · Wilson 95% CI · McNemar test

**Links:** [Repository](https://github.com/MinKuanIsHere/ai-experiment-study) · MIT license

![Workflow: 12 phases with six approval gates](images/skills/ai-experiment-study-workflow.svg)

*Workflow: 12 phases with six approval gates*  
At each gate the agent stops and waits for approval · dashed: optional phases

### video-skills

**Agent Skill · Personal Open Source**  
MIT · Jan 2027

*Three Claude Code skills that turn project material into short demo videos*

- **What it does:** turns recordings, reports or a repo into a finished video, with no editing experience needed: `video-poc` for a product walkthrough (60–80 s), `video-highlight` for a result-first summary (45–55 s) and `video-animated` for a narrated explainer (60–90 s).
- **How it works:** Claude Code writes a storyboard first and starts production after I approve it; later changes are requested in plain words.
- **Result:** one measured run took 27 minutes from the first request to an 80-second video, including review time and reusing an earlier project; a first video may take longer.
- **Used with:** Claude Code.

Claude Code · HyperFrames · FFmpeg · faster-whisper

**Links:** [Repository](https://github.com/MinKuanIsHere/video-skills) · [Intro video (YouTube)](https://youtu.be/Zk1j0UFOx8E) · [Vertical version (YouTube Shorts)](https://youtube.com/shorts/i9UnUywuPbc) · MIT license; third-party files in the example keep their own licenses

### meeting-record

**Agent Skill · Personal Open Source**  
MIT · Dec 2026

*Traceable local meeting drafts for Obsidian*

- **What it does:** turns meeting audio or a transcript into Obsidian minutes with decisions, action items and a searchable index.
- **How it works:** every decision and action item cites a timestamp, and notes stay drafts until a human approves them.
- **Models:** faster-whisper small (Whisper small on CTranslate2, CPU int8) with VAD for local transcription; Groq whisper-large-v3 is an optional cloud engine, used only with consent.
- **Result:** four public recording excerpts run end to end in the live demo with the local model, without speaker identification.
- **Used with:** Hermes Agent.

<details>
<summary>Read full details</summary>

- Turn meeting audio or an existing transcript into timestamped Obsidian minutes with a summary, topics, decisions, action items, categories and a searchable index.
- **Traceable and local:** transcription runs on CPU with faster-whisper by default and audio is never uploaded unless you opt in; every decision and action item cites a transcript timestamp, missing owners or deadlines are marked unknown instead of invented, and notes stay drafts until a human approves them.
- **Model used in the live demo:** faster-whisper small (v1.2.1, CTranslate2 4.9.4) running locally on CPU int8 with 4 threads, VAD and word timestamps enabled. Groq cloud ASR and pyannote speaker diarization were not used, so the demo makes no speaker-diarization claim.
- **Samples:** four public clips (three Mandarin AISHELL-4 meetings and a Guiyang dialect WIKITONGUES conversation) run end to end, shown on an Obsidian-style demo site. Each meeting sample is the first 240 seconds and the conversation is about the first 90 seconds; every draft stays in draft status until a human approves it.
- **Works with:** built for Hermes Agent; the scripts also work from Claude Code or any agent that can run Python.

</details>

faster-whisper · Obsidian · Python

**Links:** [Repository](https://github.com/MinKuanIsHere/meeting-record-skill) · [Live demo](https://minkuanishere.github.io/meeting-record-skill/) · MIT license (code); samples keep their original licences

![Pipeline: from audio to a reviewed Obsidian note](images/skills/meeting-record-architecture.svg)

*Pipeline: from audio to a reviewed Obsidian note*  
Local by default · attachments are linked by path, never read

![Live demo result: the vault index of four draft notes](images/skills/meeting-record-demo-vault-index.jpg)

*Live demo result: the vault index of four draft notes*  
Live demo screenshot · three AISHELL-4 meetings (first 240 s each) and one WIKITONGUES Guiyang conversation (first ~90 s), all status: draft · interface in Traditional Chinese

![Live demo result: draft metadata, status stays draft](images/skills/meeting-record-demo-metadata.jpg)

*Live demo result: draft metadata, status stays draft*  
Live demo screenshot · AISHELL-4 test-L draft: summary, tags and unresolved items are kept explicit, and nothing is approved until a human reviews it

![Live demo result: summary with transcript timestamps](images/skills/meeting-record-demo-summary.jpg)

*Live demo result: summary with transcript timestamps*  
Live demo screenshot · transcribed locally with faster-whisper small (CPU int8, VAD, word timestamps); no Groq cloud ASR and no pyannote diarization, so speakers are not identified

### tw-salary

**Agent Skill · Personal Open Source**  
MIT · Dec 2026

*Taiwan listed-company salary lookup*

- Ask an AI agent to look up the salary history of Taiwan-listed companies, e.g. “幫我搜尋台積電、聯發科、瑞昱、群聯、鴻海的薪水”, and get median and average pay, industry rank and a short analysis.
- **Data source:** Market Observation Post System (MOPS) and the TWSE / TPEx OpenAPIs.
- **Works with:** any agent that supports the open SKILL.md standard (Claude Code, Codex, Gemini CLI, GitHub Copilot, Hermes Agent); also runs as a plain Python command-line tool.

MOPS · TWSE / TPEx OpenAPI · Python

**Links:** [Repository](https://github.com/MinKuanIsHere/tw-salary-skill) · MIT license

![Example result: median salary of five listed companies, ROC 110–114](images/skills/tw-salary-median.svg)

*Example result: median salary of five listed companies, ROC 110–114*  
Data from MOPS, retrieved 2026-12-07 · Foxconn is in a different industry from the other four

## Publications

### ECC 2024 — Best student paper

Chi-Fang Chao, Ming-Hua Hsieh, **Min-Kuan Chen**, and Mu-En Wu, "AI-based Predictive System for Bull-Side Put Spread Trading Strategy Using Decision Tree Algorithm", In *Proceedings of the 8th Euro-China Conference on Intelligent Data Analysis and Applications (ECC 2024)*, December 7-9, 2024, Xiamen, China (This paper received the best student paper award.)

### HAPPY (Expert Systems with Applications)

**Min-Kuan Chen**, Dong-Yuh Yang, Ming-Hua Hsieh, Mu-En Wu. (2024). [An intelligent option trading system based on heatmap analysis via PON/POD yields](https://doi.org/10.1016/j.eswa.2024.124948). *Expert Systems with Applications*, 257, 124948.

### LSTM for Options Trading Strategies

**Min-Kuan Chen**, Dong-Yuh Yang, Ming-Hua Hsieh, Mu-En Wu. (2023). Forecasting Stock Returns with LSTM for Options Trading Strategies. *Expert Systems with Applications* (under review).

### Vertical Spread Option Strategies

**Min-Kuan Chen**, Mu-En Wu, Wen-Shuen Wu. (2022). Quantitative Trading of Vertical Spread Option Strategies with Stop-Loss by Machine Learning. *5th International Conference on Econometrics and Statistics*.

### LSTM Stock Price Return Prediction

**Min-Kuan Chen**, Ming-Hua Hsieh, Yen-Lin Chen, Mu-En Wu. (2022). On the Prediction of Stock Price Return based on LSTM and Application for Options Trading. *2022 TRIA-FeAT Joint Annual Meeting and International Conference of Risk, Insurance, and Financial Engineering*.

## Experience

### IT Engineer · 台灣增輝藝品有限公司

*Jul 2021 – Jun 2022*

Managed 40+ devices and optimized troubleshooting workflows, reducing resolution time by 25%.

### FinTech Intern, Financial Service Platform Dept. · 將來銀行 NEXT Bank

*Jan 2021 – Feb 2021*

Improved UI/UX and tested 10+ core mobile banking features, enhancing customer onboarding.

## ML Projects

### Federated Learning for Visual Systems

**Side Project · National Chengchi University**

On-device training with privacy-preserving updates, scheduled parameter uploads and server-side aggregation into a global model.

### CNN & Self-attention Image Recognition

**Side Project · National Chengchi University**

CNN for local features plus self-attention for long-range dependencies on CIFAR-10; AUC 0.96.

**Links:** [Repository](https://github.com/MinKuanIsHere/CNN-Selfattention)

## Finance Projects

### CryptoCurrencyDataAPI

**Side Project**

Live and historical cryptocurrency candlestick charts in the browser.

**Links:** [Repository](https://github.com/MinKuanIsHere/CryptoCurrencyDataAPI) · [Demo](https://minkuanishere.github.io/CryptoCurrencyDataAPI/dashboard.html)

![Dashboard: BTC / USD hourly candles](images/projects/crypto-data-dashboard.png)

*Dashboard: BTC / USD hourly candles*

### Prompt_for_portfolio

**Side Project**

A risk questionnaire gives a risk level and an example asset allocation (illustrative, not investment advice).

**Links:** [Repository](https://github.com/MinKuanIsHere/Prompt_for_portfolio) · [Demo](https://minkuanishere.github.io/Prompt_for_portfolio/)

![Example result: asset allocation ranges](images/projects/prompt-portfolio-allocation.png)

*Example result: asset allocation ranges*

### Algorithmic Trading Thesis

**Master's Thesis · National Chengchi University**

Quantile Regression Forests for predicting option settlement price returns and trading strategy applications; 88.7% accuracy and a 61.5% win rate.

### HAPPY: Heatmap Analysis via PON/POD Yield

**Journal Paper · National Chengchi University**

Options trading framework using Random Forest, XGBoost and LightGBM; 63.3% accuracy and 62.4% precision. Published in *Expert Systems with Applications* (2024).

### Stock Market Trading Supervision

**Industry–Academia Research Assistant · 台灣櫃檯買賣中心 TPEx · Jan 2023 – Dec 2023**

Built AI-powered trading and supervisory models for Taiwan's stock market.

### Reinforcement Learning for Options

**Academic Project · National Taipei University of Technology**

Reinforcement learning agents predicting option trade win rates on TAIEX data, with Modern Portfolio Theory to minimize risk variance.

### Real-time Options Trading Platform

**NSTC Undergraduate Research (國科會大專生研究計畫) · National Taipei University of Technology**

JavaScript front end for ML-based option strategies with a Python Random Forest for expiration price distribution; 71.97% win rate and a 9.55 Sharpe ratio on Taiwan index options.
