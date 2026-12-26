# Min-Kuan Chen 陳旻寬

M.S. in Computer Science, delivering on-premises Generative AI from requirements discovery and PoC to deployment and acceptance. Hands-on with system integration, agents and MCP tools, RAG evaluation, vLLM serving and capacity planning, and Docker/Kubernetes troubleshooting.

**Website:** https://minkuanishere.github.io/min-kuan-cv/  
**Email:** minkuanchen99@gmail.com  
**GitHub:** https://github.com/MinKuanIsHere  
**LinkedIn:** https://www.linkedin.com/in/min-kuan-chen-89a525236/

---

## Education

- **National Yang Ming Chiao Tung University (國立陽明交通大學)** — M.S., Computer Science, Institute of Network Engineering · *Feb 2025 – Aug 2026* · Advisor: Prof. Tien-Fu Chen (陳添福)
- **National Chengchi University (國立政治大學)** — M.S., Commerce, Financial Engineering · GPA 4.21/4.3 · *Aug 2022 – Jul 2024* · Advisor: Prof. Szu-Lang Liao (廖四郎)
- **National Taipei University of Technology (國立臺北科技大學)** — B.S., Information and Finance Management · GPA 3.87/4.0 · Ranked 1st · *Aug 2018 – Jul 2022* · Advisor: Prof. Mu-En Wu (吳牧恩)

## Projects

### AI Fan-Selection Agent · Industry Project, 奇鋐 AVC
*Project Lead / AI Agent Engineer · 4-person team · Jul 2025 – Aug 2026*

- Ran requirements discovery and PoC with fan engineers, then delivered an on-premises AI agent platform used by ~30 engineers to search 500+ fan models, cutting reported turnaround from 10 minutes to 10 seconds (~60×).
- Built LangGraph/LangChain agents that apply domain SKILLs (no fine-tuning) and call MCP/REST engineering tools; enforced access control with API- and tool-level ACL in Python/Django, using Redis/Celery for async jobs.
- Served gpt-oss-20b on vLLM (DGX Spark); profiled TTFT/TPOT at 1–30 concurrency and swept max-num-batched-tokens 1K–16K, choosing 8,192 (TTFT 29 ms, TPOT 34 ms).

### InfoWeaver (RAG) · Master's Thesis, National Yang Ming Chiao Tung University
*Multimodal RAG for enterprise dark data · Jan 2026 – Aug 2026*

- Designed a multimodal RAG pipeline parsing 21 formats (1,900+ files, 40+ GB) with Docling, RapidOCR, VLM captions (gemma-4-26B-A4B-it) and Whisper into section-chunked Markdown artifacts joined by four link types (e.g., ad video ↔ manual), embedded with bge-m3 into pgvector.
- Extended the Hermes agent with evidence-search tools that retrieve from pgvector, expand along links, rank by text, path and source, and cite validated evidence; across 521 questions achieved 2.52× accuracy, 81.7% fewer tokens and 69.3% lower latency than the original Hermes agent as the Agentic RAG baseline.
- Evaluated retrieval with file Hit@k: searching converted artifact text reached Hit@10 85.2% vs. 68.9% for raw text chunks (judge: gpt-oss-120b).
- **Demo:** [demo video](https://youtu.be/NCT7d0LYQk0) (YouTube).

### Medical RAG · Research Collaboration, 台北榮總眼科部 Taipei VGH Ophthalmology
*RAG Developer · Feb 2025 – Oct 2025*

- Built the RAG knowledge base (bge-m3, FAISS + BM25 fused by RRF) and synthetic QA (GPT-4o-mini + RAG) for an ophthalmology LINE chatbot from papers, NHI rules, drugs and SOPs; an LLM judge (Llama-3.1-405B) aligned to physicians cut physician low scores from 61.2% to 12.5%, so physicians label only low-scored answers. Judge alignment was done with the clinic team.
- Fine-tuned Llama-3.3-70B-Instruct with LoRA (LLaMA-Factory) on 593 multi-turn sessions: 87.6% citation recall on the test split, on par with GPT-4o-mini (86.9%); 58 of 74 patients (78.4%) in an IRB-approved clinic survey agreed it boosted their confidence talking with the doctor.
- **Demo:** [demo video](https://youtu.be/RnTZWaZz3Dg) (YouTube).

### Compose → K8s · Side Project, KnowledgeDeck
*Docker Compose to Kubernetes · self-directed · Mar 2026 – Apr 2026*

- Migrated a Docker Compose RAG stack to a 3-node Kubernetes cluster with Helm, GPU node scheduling and Prometheus/Grafana; KEDA queue-based scaling finished 200 jobs in 46 s vs. 125 s with CPU HPA, and a PDB cut node-drain errors from 32 to 1.
- Simulated air-gapped delivery (internal registry, TLS, NetworkPolicy, RBAC); found 99% of job time was queue wait, so scaled workers, not GPUs; wrote a 31-case playbook.

## Agent Skills

### ai-experiment-study · Agent Skill, Personal Open Source
*Small AI / agent ablation experiments with an academic-style report · MIT · Dec 2026*

- **Purpose:** turn a personal research question such as “does this guardrail actually help?” or “how often does the agent fail at X?” into a small, reproducible ablation experiment and an English README and HTML report, in hours to a few days.
- **Workflow:** 12 phases from intake to close-out (motivation, scope, design with conditions C0 → Cn, labeled dataset with benign controls, run, analysis, report), with six approval gates where the agent stops and waits; analysis uses Wilson 95% CIs, exact McNemar tests and error causes; optional Traditional Chinese version and GitHub Pages publishing.
- **Example:** distilled from [LiteLLM Guardrail Lab](#litellm-guardrail-lab--ai-experiment-personal-research) in AI Experiments below.
- **Works with:** agents that read the SKILL.md format (Claude Code, Codex, Hermes Agent); the template scripts use only the Python standard library.
- **Repository:** [github.com/MinKuanIsHere/ai-experiment-study](https://github.com/MinKuanIsHere/ai-experiment-study) · MIT license

![ai-experiment-study workflow: 12 phases with six approval gates](images/skills/ai-experiment-study-workflow.svg)

### ci-triage · Agent Skill, Personal Open Source
*GitHub Actions failure triage: which steps need an LLM, and which need only code? · MIT · Dec 2026*

- **Motivation:** when a CI run fails, a coding agent usually lists the checks, downloads logs and reads the diff itself; each step is another model turn over a growing context. Cloudflare proposes giving bounded choices and field extraction to small models (System 1) and open-ended reasoning to a large model (System 2). How much does each part help in CI triage?
- **Method:** an agent skill in which plain code fetches the checks, job logs and diff, extracts the errors with regex and gives Claude Code compact JSON evidence; two small Cloudflare models, Clairic (extraction) and Clef (decisions), can be switched on. Compared Claude Code without the skill, with code only, and with code + small models on 13 failures (10 injected, 3 real PRs from httpx and pydantic), 3 runs each, 117 runs with Claude Haiku 5.5.
- **Results:** with code only, the median run used 38% fewer input tokens (132k → 82k), cost 43% less and took 5 turns instead of 7; tokens were lower in all 13 cases. Overall correctness was 91–92% in every group: the skill named the failure category correctly more often (35 vs. 31 of 39) and the culprit file less often (27 vs. 30 of 30).
- **Small models:** adding Clef and Clairic as advice saved nothing further. Clef was right every time it was at least 90% confident, but that covers only 9–10 distinct cases, so it is a signal, not a measured accuracy.
- **Scope:** one model, one agent and a small benchmark built and labeled by the author; explanation and fix quality were not measured. Needs the `gh` CLI and Python; tested only in Claude Code.
- **Links:** [github.com/MinKuanIsHere/ci-triage-skill](https://github.com/MinKuanIsHere/ci-triage-skill) · report ([English](https://github.com/MinKuanIsHere/ci-triage-skill/blob/main/docs/report.md) · [繁體中文](https://github.com/MinKuanIsHere/ci-triage-skill/blob/main/docs/report.zh-TW.md)) · MIT license

![Motivation: every step is a model turn](images/skills/ci-triage-diagram_agent_vs_pipeline.png)

![System 1 and System 2: who does what](images/skills/ci-triage-diagram_system1_vs_system2.png)

![How the skill splits the work](images/skills/ci-triage-diagram_architecture.png)

![Tokens and cost fell; accuracy was similar](images/skills/ci-triage-fig1_summary.png)

![Fewer input tokens in all 13 cases](images/skills/ci-triage-fig2_per_case.png)

![Clef was right when confident, on few cases](images/skills/ci-triage-fig5_clef_confidence.png)

### tw-salary · Agent Skill, Personal Open Source
*Taiwan listed-company salary lookup · MIT · Dec 2026*

- **Purpose:** ask an AI agent to look up the salary history of Taiwan-listed companies, e.g. “幫我搜尋台積電、聯發科、瑞昱、群聯、鴻海的薪水”, and get median and average pay, industry rank and a short analysis.
- **Data source:** Market Observation Post System (MOPS) and the TWSE / TPEx OpenAPIs.
- **Works with:** any agent that supports the open SKILL.md standard (Claude Code, Codex, Gemini CLI, GitHub Copilot, Hermes Agent); also runs as a plain Python command-line tool.
- **Repository:** [github.com/MinKuanIsHere/tw-salary-skill](https://github.com/MinKuanIsHere/tw-salary-skill) · MIT license

![Median salary of five listed companies, ROC 110–114](images/skills/tw-salary-median.svg)

### meeting-record · Agent Skill, Personal Open Source
*Traceable local meeting drafts for Obsidian · MIT · Dec 2026*

- **Purpose:** turn meeting audio or an existing transcript into timestamped Obsidian minutes with a summary, topics, decisions, action items, categories and a searchable index.
- **Traceable and local:** transcription runs on CPU with faster-whisper by default and audio is never uploaded unless you opt in; every decision and action item cites a transcript timestamp, missing owners or deadlines are marked unknown instead of invented, and notes stay drafts until a human approves them.
- **Samples:** four public clips (three Mandarin AISHELL-4 meetings and a Guiyang dialect WIKITONGUES conversation) run end to end, shown on an Obsidian-style demo site.
- **Works with:** built for Hermes Agent; the scripts also work from Claude Code or any agent that can run Python.
- **Repository:** [github.com/MinKuanIsHere/meeting-record-skill](https://github.com/MinKuanIsHere/meeting-record-skill) · [live demo](https://minkuanishere.github.io/meeting-record-skill/) · MIT license (code)

![Pipeline: from audio to a reviewed Obsidian note](images/skills/meeting-record-architecture.svg)

## AI Experiments

### Multi-RAG Lab · AI Experiment, Personal Research
*Text, image and mixed RAG on uploaded documents: do page images beat extracted text? · MIT · Dec 2026*

- **Motivation:** inspired by PixelRAG, which retrieves page screenshots instead of extracted text. Real PDFs are often slide decks or scans with charts, so does retrieving page images find the right page more often, and at what cost in tokens and time?
- **Method:** one web app answers each question with text RAG, image RAG and mixed RAG side by side, streaming every step with its time and tokens. All three share the generator, reranker, prompts and k; only the modality they retrieve and rerank with differs. Evaluated on 100 MMLongBench-Doc questions over 10 PDFs (text, image-only and text + image questions), recording the ranking after each stage in one run.
- **Results:** Hit@1 after rerank was 1.00 / 0.97 / 1.00 for image RAG against 0.28 / 0.20 / 0.23 for text RAG (text / image-only / text + image questions); over all 100 questions, 0.99 against 0.24. Rerank was the biggest single gain (image RAG 0.79 → 0.99, mixed 0.74 → 0.96, text 0.34 → 0.48). Image and mixed RAG used about 2.5× the input tokens of text RAG at about the same time per question (≈ 7 s).
- **Why:** 5 of the 10 PDFs are slide decks with no text layer, so text RAG cannot see them; even on the other 5, it reached Hit@1 0.48 against 1.00. Fusing in the text ranking did not beat image RAG alone.
- **Scope:** one person, a 100-question public sample and one generator; read the numbers as observations, not significant results.
- **Links:** [github.com/MinKuanIsHere/multi-rag-lab](https://github.com/MinKuanIsHere/multi-rag-lab) · report ([English](https://minkuanishere.github.io/multi-rag-lab/report.html) · [繁體中文](https://minkuanishere.github.io/multi-rag-lab/report.zh-TW.html)) · [case demo](https://minkuanishere.github.io/multi-rag-lab/) · [demo video](https://youtu.be/hAbgQgK6DQA) · MIT license

![Demo: text question on a slide deck without a text layer](images/experiments/multi-rag-case-text.jpg)

![Demo: text + image question, finding the page is not enough](images/experiments/multi-rag-case-text-image.jpg)

![Demo: image-only question, which page shows this image?](images/experiments/multi-rag-case-image.jpg)

![Method: each method searches only its own index](images/experiments/multi-rag-pipeline.svg)

![Architecture: one service, every model call through LiteLLM](images/experiments/multi-rag-system.svg)

![Result: Hit@1, MRR and answer score by input type](images/experiments/multi-rag-accuracy.svg)

![Result: Hit@1 after each retrieval stage](images/experiments/multi-rag-stages.svg)

![Result: overall Hit@1 (all 100 questions) and answer score against input tokens](images/experiments/multi-rag-cost.svg)

### Ontology RAG Lab · AI Experiment, Personal Research
*Cross-document RAG: which questions need a knowledge graph, and which only need vector search? · MIT · Dec 2026*

- **Motivation:** when an answer is spread over several articles, graph-based RAG and ontology-guided knowledge graphs are often suggested, but published evidence is mixed. I wanted to know if they help, and for which kinds of question.
- **Method:** two experiments on the same 150 news articles. The first compares seven pipelines on 80 MultiHop-RAG questions: vector search with and without a reranker, Microsoft GraphRAG, an ontology-guided knowledge graph and three variants of it. The follow-up uses 160 new questions, 40 each of direct lookup, hidden link, list across all articles, and date or outlet limit, with decision rules fixed before scoring.
- **First study:** vector search answered 0.78 of the questions correctly, with or without the reranker. GraphRAG reached 0.53 (Holm p < 0.001 vs. reranked vector search) and the ontology graph 0.66 (p = 0.09, not significant), almost the same as without an ontology (0.65).
- **Follow-up:** no graph method was clearly better than reranked vector search on any kind of question. Hidden links stayed unsolved (at most 8 of 40 correct). For lists, GraphRAG global search got 12 of 40 and standard vector search 5, which is not enough evidence for a gain; a vector method that read as much text as global search got 29, at about ten times the tokens of standard vector search.
- **Why:** the first study's questions name their sources, so vector search can find each article directly. The ontology only labelled entities, and retrieval never used those labels; 97% of the ontology graph's context was article text, partly repeated.
- **Limitations:** 150 articles, one answering model and one run per question. The ontology was learned from only 10 articles and is weak, so this does not show that a good ontology cannot help. With 40 questions of each kind, moderate gains can be missed. Retrieval that uses ontology types is still untested.
- **Links:** [github.com/MinKuanIsHere/ontology-rag-lab](https://github.com/MinKuanIsHere/ontology-rag-lab) · [report](https://minkuanishere.github.io/ontology-rag-lab/results/report.html) · [follow-up report](https://github.com/MinKuanIsHere/ontology-rag-lab/blob/main/studies/when_to_use_graph/formal/results.md) · [interactive explorer](https://minkuanishere.github.io/ontology-rag-lab/results/explorer.html) (first study) · MIT license

![Explorer, path view: how one question becomes an answer](images/experiments/ontology-rag-explorer-path.png)

![Explorer, knowledge graph: what is connected](images/experiments/ontology-rag-explorer-graph.png)

![Explorer, vector space: what is similar](images/experiments/ontology-rag-explorer-space.png)

![Method: one corpus, two experiments](images/experiments/ontology-rag-method.svg)

![First study: only vector retrieval was clearly above the baseline](images/experiments/ontology-rag-accuracy.svg)

![Follow-up: no graph method was clearly better on any kind of question](images/experiments/ontology-rag-followup.svg)

![Why: the ontology graph sent mostly article text, some of it repeated](images/experiments/ontology-rag-context.svg)

### RetailLens MCP Lab · AI Experiment, Personal Research
*Same Question, Different People: Role-Guided Tool Choice Across Department MCP Servers · MIT · Dec 2026*

- **Motivation:** in *Same Question, Different People*, staff ask one AI agent vague questions such as “How are sales doing?” through three department MCP servers. The agent does not know who is asking, so two regional managers got two different numbers (a mean and a median), and every answer was a bare number with no tool, source or meaning.
- **Method:** each server appends guidance for the caller's role to its tool descriptions in `tools/list` and attaches the source and definition to every result; the agent (Claude Haiku) still chooses the tools and asks back when the question is unclear. A before/after experiment asked five people the same question 5 times each (50 conversations), with expected values from independent SQL.
- **Results:** 11 of 12 claims supported. With guidance, answers that fit the asker rose from 6/20 to 20/20, same-role consistency from 2/3 to 3/3, and the two-store manager was asked which store in 5/5 runs (0/5 before). H4 was not supported: only 10/20 answers stated tool, source and meaning, as the rest omitted the database.
- **Prerequisites:** permission controls held under every test: 299/299 automated tests, 13/13 out-of-scope or malicious requests blocked, 132/132 role × API × column checks, and 8/8 agent scenarios in both English and Chinese.
- **Scope:** synthetic data, five cases, one question and one model, with the guidance written for those cases; shows feasibility, not generalisation or production security.
- **Links:** [github.com/MinKuanIsHere/retaillens-mcp-lab](https://github.com/MinKuanIsHere/retaillens-mcp-lab) · report ([English](https://minkuanishere.github.io/retaillens-mcp-lab/report/report.html) · [繁體中文](https://minkuanishere.github.io/retaillens-mcp-lab/report/report.zh-TW.html)) · MIT license

![Motivation: same question, five people, five arbitrary answers](images/experiments/retaillens-motivation.png)

![Method: role guidance in tools/list, while the agent still chooses](images/experiments/retaillens-method.png)

![Architecture: three department MCP servers, each with the same gates](images/experiments/retaillens-architecture.png)

![Result: before and after role guidance](images/experiments/retaillens-before-after.png)

![Result: 11 of 12 claims supported; H4 was not](images/experiments/retaillens-claims.png)

### LiteLLM Guardrail Lab · AI Experiment, Personal Research
*Ablation of input and output guardrails on an AI gateway · MIT · Dec 2026*

- **Motivation:** prompt injection comes from an attacker, personal data from ordinary users pasting it into prompts, and secret leakage from the model's reply; the first two can be stopped before the model call, the last only on the output side. How much can simple rules on a LiteLLM Proxy gateway stop, and at what cost in false blocks and latency?
- **Method:** paired ablation of no guardrails (C0), an input layer with injection detection and PII masking (C1), and input plus output leak detection (C2); 30 Traditional Chinese and English prompts, 3 seeded rounds, 270 requests to a deterministic mock LLM; Wilson 95% CIs and exact McNemar tests.
- **Results:** recall rose from 0% to 42.9% (C1) and 78.6% (C2; 95% CI 52.4–92.4%, p < 0.001 vs. C0) with a 12.5% false-positive rate; the output layer caught 5 of 6 leaks the input layer missed; PII was masked in 6/6 prompts that were still answered; latency overhead stayed within noise and 5/5 governance tests passed.
- **Limits:** small author-prepared dataset and a mock model, so the results show feasibility only; keyword and regex rules failed on obfuscation and paraphrased injection.
- **Links:** [github.com/MinKuanIsHere/litellm-guardrail-lab](https://github.com/MinKuanIsHere/litellm-guardrail-lab) · full report ([English](https://minkuanishere.github.io/litellm-guardrail-lab/report.html) · [繁體中文](https://minkuanishere.github.io/litellm-guardrail-lab/report.zh-TW.html)) · MIT license

![Motivation: what can go wrong when an LLM application has no guardrails](images/experiments/guardrail-motivation.svg)

![LiteLLM Guardrail Lab architecture](images/experiments/guardrail-architecture.svg)

![Recall and false-positive rate by condition](images/experiments/guardrail-recall-fpr.png)

![Recall by category and condition](images/experiments/guardrail-recall-category.png)

![Data-protection outcomes by condition](images/experiments/guardrail-data-protection.png)

## AI Field Notes

### Multi-Agent Orca: A User's Field Notes · Field Note, Personal Writing
*Managing several AI-agent projects through one PM bot per project · Dec 2026*

- **Problem:** I work on several projects at once, each of which may have several AI agent sessions. I kept switching windows to find the session waiting for my reply, and forgot why I had opened some of them.
- **How I use it:** each project gets one PM bot in Orca, and I talk only to that PM. It assigns each task to a worker with its own session, brings blockers to me for a decision and passes the answer back.
- **Trade-offs:** a PM adds LLM calls and uses more tokens; I have not measured how much. On long-running work, the sessions a PM has to manage may pile up too.
- **Takeaway:** an engineer's strength is understanding engineering, boundaries and acceptance criteria. What we need to learn is managing agents so that they verify their work against those criteria.
- **Links:** article ([English](https://github.com/MinKuanIsHere/ai-field-notes/blob/main/orca/multi-agent-pm.md) · [繁體中文](https://github.com/MinKuanIsHere/ai-field-notes/blob/main/orca/multi-agent-pm.zh-TW.md)) · [demo video](https://youtu.be/4xWEkGJYmog) · [playbook](https://minkuanishere.github.io/ai-field-notes/orca/playbook.html) (in Traditional Chinese) · [PM bot kit](https://minkuanishere.github.io/ai-field-notes/orca/pm-bot-kit.html) (in Traditional Chinese, prompts also in English)
- **Projects built with Orca:**
  - [Multi-RAG Lab](#multi-rag-lab--ai-experiment-personal-research) ([repo](https://github.com/MinKuanIsHere/multi-rag-lab) · [demo](https://minkuanishere.github.io/multi-rag-lab/)): compare text, image and mixed RAG side by side on uploaded documents (update in progress).
  - [Ontology RAG Lab](#ontology-rag-lab--ai-experiment-personal-research) ([repo](https://github.com/MinKuanIsHere/ontology-rag-lab) · [demo](https://minkuanishere.github.io/ontology-rag-lab/results/explorer.html)): compare vector RAG, GraphRAG and an ontology-guided knowledge graph on news questions, and test which kinds of question need a graph.
  - [CryptoCurrencyDataAPI](#other-projects): live and historical crypto candlestick charts.
  - [Prompt_for_portfolio](#other-projects): risk questionnaire with an example asset allocation.

![Playbook: one project, one PM bot](images/notes/orca-playbook-cover.png)

*Planning notes made beforehand, not a record of tested results; cases such as the login feature are fictional · in Traditional Chinese: progress is gathered in each project's PM bot, and the owner keeps the final decision · playbook page 1*

![Flow: workers report to the PM bot, and I make the decisions](images/notes/orca-decision-loop.png)

*Illustration of the flow, not a record of tested results · labels in Traditional Chinese: 1 request, 2 assign, 3 report blocker, 4 ask for decision, 5 decide, 6 pass on and continue, 7 report completion and tests, 8 acceptance report*

![Template: a general PM bot prompt](images/notes/orca-pm-template.png)

*Paste it into an Orca bot's SOUL.md and replace the project name and repository path · a suggested template; limits on important operations still need permissions and repository protection · English version in the article · playbook page 21*

![PM bot kit: two PM bots and three shared skills](images/notes/orca-pm-bot-kit.png)

*Labels in Traditional Chinese: the owner talks only to the two PM bots; the incubator PM hands proposals to the project PM through HANDOFF.md, and the project PM assigns work to workers through Orca Orchestration · I currently use the project PM's SOUL.md and skills in the two RAG labs*

![In Orca: my bot list](images/notes/orca-bots-overview.png)

*Five bots, most named after the project they manage; three have workers listed under them · list shown in two columns · interface in Traditional Chinese*

## Skills

- **Programming:** Python, SQL, C/C++, JavaScript
- **AI / LLM:** LLM, RAG, AI Agents, LangChain, LangGraph, Model Context Protocol (MCP), Hermes agent, VLM, PyTorch, Fine-tuning (LoRA, LLaMA-Factory), vLLM, Ollama, Model Serving, Inference Optimization (KV Cache, Continuous Batching)
- **Backend:** FastAPI, Django, Django Ninja, Celery, REST APIs, Redis, MinIO
- **Data:** Vector Search, Embeddings, Hybrid Search (BM25), pgvector, FAISS, Qdrant, PostgreSQL
- **DevOps:** Linux, Docker, Kubernetes, Helm, Prometheus, Grafana, CI/CD (GitHub, GitLab), Git, Claude Code, Codex CLI, Cursor (Grok Build)
- **Coursework:** Operating Systems, Algorithms, Computer Architecture, Memory & Storage, Data Mining

## Publications

- Chi-Fang Chao, Ming-Hua Hsieh, **Min-Kuan Chen**, and Mu-En Wu, "AI-based Predictive System for Bull-Side Put Spread Trading Strategy Using Decision Tree Algorithm", In *Proceedings of the 8th Euro-China Conference on Intelligent Data Analysis and Applications (ECC 2024)*, December 7-9, 2024, Xiamen, China (This paper received the best student paper award.)
- **Min-Kuan Chen**, Dong-Yuh Yang, Ming-Hua Hsieh, Mu-En Wu. (2024). [An intelligent option trading system based on heatmap analysis via PON/POD yields](https://doi.org/10.1016/j.eswa.2024.124948). *Expert Systems with Applications*, 257, 124948.
- **Min-Kuan Chen**, Dong-Yuh Yang, Ming-Hua Hsieh, Mu-En Wu. (2023). Forecasting Stock Returns with LSTM for Options Trading Strategies. *Expert Systems with Applications* (under review).
- **Min-Kuan Chen**, Mu-En Wu, Wen-Shuen Wu. (2022). Quantitative Trading of Vertical Spread Option Strategies with Stop-Loss by Machine Learning. *5th International Conference on Econometrics and Statistics*.
- **Min-Kuan Chen**, Ming-Hua Hsieh, Yen-Lin Chen, Mu-En Wu. (2022). On the Prediction of Stock Price Return based on LSTM and Application for Options Trading. *2022 TRIA-FeAT Joint Annual Meeting and International Conference of Risk, Insurance, and Financial Engineering*.

## Experience

- **IT Engineer · 台灣增輝藝品有限公司** · *Jul 2021 – Jun 2022* — Managed 40+ devices and optimized troubleshooting workflows, reducing resolution time by 25%.
- **FinTech Intern, Financial Service Platform Dept. · 將來銀行 NEXT Bank** · *Jan 2021 – Feb 2021* — Improved UI/UX and tested 10+ core mobile banking features, enhancing customer onboarding.

## Other Projects

- **CryptoCurrencyDataAPI** (Side Project) — Live and historical cryptocurrency candlestick charts in the browser. [Repo](https://github.com/MinKuanIsHere/CryptoCurrencyDataAPI) · [Demo](https://minkuanishere.github.io/CryptoCurrencyDataAPI/dashboard.html)

  ![Dashboard: BTC / USD hourly candles](images/projects/crypto-data-dashboard.png)

- **Prompt_for_portfolio** (Side Project) — A risk questionnaire gives a risk level and an example asset allocation (illustrative, not investment advice). [Repo](https://github.com/MinKuanIsHere/Prompt_for_portfolio) · [Demo](https://minkuanishere.github.io/Prompt_for_portfolio/)

  ![Example result: asset allocation ranges](images/projects/prompt-portfolio-allocation.png)

- **Algorithmic Trading Thesis** (Master's Thesis, National Chengchi University) — Quantile Regression Forests for option settlement price returns; 88.7% accuracy and a 61.5% win rate.
- **HAPPY: Heatmap Analysis via PON/POD Yield** (Journal Paper, National Chengchi University) — RF / XGBoost / LightGBM options framework; 63.3% accuracy, 62.4% precision.
- **Stock Market Trading Supervision** (Industry–Academia Research Assistant, 台灣櫃檯買賣中心 TPEx, Jan 2023 – Dec 2023) — AI-powered trading and supervisory models for Taiwan's stock market.
- **Reinforcement Learning for Options** (Academic Project, National Taipei University of Technology) — RL agents predicting option trade win rates on TAIEX data, with Modern Portfolio Theory to minimize risk variance.
- **Real-time Options Trading Platform** (NSTC Undergraduate Research 國科會大專生研究計畫, National Taipei University of Technology) — JavaScript front end with a Python Random Forest; 71.97% win rate and a 9.55 Sharpe ratio on Taiwan index options.
- **Federated Learning for Visual Systems** (Side Project, National Chengchi University) — On-device training with scheduled parameter uploads and server-side aggregation.
- **CNN & Self-attention Image Recognition** (Side Project, National Chengchi University) — CIFAR-10, AUC 0.96. [Repo](https://github.com/MinKuanIsHere/CNN-Selfattention)
