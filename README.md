# InvestIQ — AI-Powered Market Intelligence & Advisory

A comprehensive FinTech + AI/ML capstone project that combines real-time Yahoo Finance market data ingestion, PostgreSQL time-series storage, NLP sentiment analysis, time-series forecasting, and explainable AI to provide intelligent investment decision-support.

> **⚠️ Academic Project Disclaimer**: This is an academic AI decision-support project. AI-generated signals are probabilistic estimates and model predictions, not guaranteed financial advice. Real market data is sourced live from Yahoo Finance.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Frontend                          │
│           Next.js 14 + TypeScript + Tailwind         │
│                                                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────────────────┐ │
│  │Dashboard │ │Stock     │ │AI Assistant          │ │
│  │Markets   │ │Detail    │ │Portfolio / Watchlist  │ │
│  │AI Signals│ │Analysis  │ │News / Events / Admin │ │
│  └────┬─────┘ └────┬─────┘ └──────────┬───────────┘ │
│       └─────────────┴──────────────────┘             │
│                    Service Layer                     │
│               (Real API Proxy Layer)                 │
└────────────────────┬────────────────────────────────┘
                     │ REST API (/api/...)
┌────────────────────┴────────────────────────────────┐
│                    Backend                           │
│               Python FastAPI                         │
│                                                      │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ │
│  │Stock/QuoteAPI│ │ML Service    │ │RAG Service   │ │
│  │News API      │ │Ensemble      │ │Vector Store  │ │
│  │Portfolio API │ │Risk Engine   │ │LangChain/LLM │ │
│  └──────┬───────┘ └──────┬───────┘ └──────┬───────┘ │
│         └────────────────┼────────────────┘         │
│                    Service Layer                     │
│         ┌────────────────┴────────────────┐         │
│         │ Real Data Ingestion & Scheduler │         │
│         │      (yfinance + Background)    │         │
│         └────────────────┬────────────────┘         │
└──────────────────────────┼──────────────────────────┘
                           │
┌──────────────────────────┴──────────────────────────┐
│              Database & Data Pipeline                │
│  PostgreSQL / SQLite  (Stocks, 30-Day Candles, Log)  │
│  Live Market Feeds: NSE, BSE, NASDAQ, S&P 500       │
│  Trained Models: Random Forest, XGBoost, LightGBM   │
└─────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### 1. Backend (FastAPI + Real yfinance Provider + PostgreSQL/SQLite)

```bash
cd backend

# Create & activate virtual environment
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server (triggers database initialization & real market ingestion)
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

- API Base: [http://127.0.0.1:8000](http://127.0.0.1:8000)
- Interactive Swagger Docs: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

### 2. Frontend (Next.js 14 + React + TypeScript + Tailwind)

```bash
cd frontend

# Install packages
npm install

# Start Next.js development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Docker Compose (Full Stack)

```bash
docker compose up --build
```

---

## 📊 Live Market Data & Ingestion Engine

### Tracked Assets
- **Indian Equities (NSE)**: TCS, INFY, RELIANCE, HDFCBANK, ICICIBANK, ITC, WIPRO, HINDUNILVR, BHARTIARTL, SBIN, MARUTI, BAJFINANCE, SUNPHARMA
- **US Equities (NASDAQ/NYSE)**: AAPL, MSFT, NVDA, TSLA
- **Market Indices**: NIFTY 50 (`^NSEI`), SENSEX (`^BSESN`), NIFTY Bank (`^NSEBANK`), NASDAQ (`^IXIC`), S&P 500 (`^GSPC`), DOW JONES (`^DJI`)

### Data Ingestion Architecture
1. **Provider (`app/services/market_data_provider.py`)**: Fetches real quotes, 30+ day OHLCV candles, and valuation ratios using `yfinance`.
2. **Persistence (`app/services/ingestion_service.py`)**: Upserts quotes and historical time-series into PostgreSQL tables (`stocks`, `price_history`, `market_indices`, `ingestion_logs`).
3. **Automated Scheduler**: Runs automatically on server startup and every 10 minutes in the background.
4. **On-Demand Sync**: Endpoint `POST /api/stocks/sync` triggers a fresh pull at any time.

---

## 📁 Project Structure

```
investiq/
├── frontend/                 # Next.js 14 App Router + TypeScript + Tailwind
│   ├── app/                  # 12 Functional Pages
│   │   ├── page.tsx          # Dashboard (Market Overview, Signals, Movers)
│   │   ├── markets/          # Global Markets (Indices, Movers, Sectors)
│   │   ├── ai-signals/       # AI Decision Signals (Buy/Sell/Hold/Wait)
│   │   ├── stocks/[ticker]/  # Detailed Analysis (Charts, SHAP, Risk, News)
│   │   ├── portfolio/        # Portfolio Management & Allocation
│   │   ├── watchlist/        # Stock Watchlist
│   │   ├── news/             # Market Intelligence & Events
│   │   ├── ai-assistant/     # RAG Financial Assistant
│   │   ├── admin/            # Model Monitoring & Data Pipeline Status
│   │   └── profile/          # Investor Preferences & Risk Tolerance
│   ├── components/           # Modular UI Components
│   │   ├── layout/           # Sidebar, TopNav, MobileNav
│   │   ├── charts/           # PriceChart, VolumeChart, FeatureContribution, RiskGauge
│   │   ├── stocks/           # AISignalCard, MarketIndexCard, TrendingStocks
│   │   ├── ai/               # AIReasoningSection, SHAPExplanation, RiskDashboard
│   │   └── common/           # Disclaimer, DemoBanner
│   ├── services/             # API Client Layer
│   ├── types/                # Core TypeScript Interfaces
│   └── data/                 # Offline Fallback Datasets
│
├── backend/                  # Python FastAPI
│   ├── app/
│   │   ├── main.py           # FastAPI app & background ingestion scheduler
│   │   ├── config.py         # App settings & environment loader
│   │   ├── database/         # SQLAlchemy connection & DB session
│   │   ├── models/           # DB Models (Stock, PriceHistory, MarketIndex, etc.)
│   │   ├── schemas/          # Pydantic v2 schemas
│   │   ├── services/         # MarketDataProvider, IngestionService, StockService
│   │   ├── ml/               # Model Registry, Ensemble, Feature Pipeline, SHAP
│   │   └── rag/              # RAG Service & Vector Store integration
│   └── requirements.txt      # Python dependencies
│
├── docker/                   # Dockerfiles for Frontend & Backend
├── docker-compose.yml        # Multi-container setup (Next.js, FastAPI, PostgreSQL, Redis)
├── .env.example              # Environment variables template
└── README.md
```

---

## 🔗 Integration Points

### 1. Where to connect trained ML models
1. Export model weights to `ml/models/` (e.g., `random_forest.pkl`, `xgboost.pkl`, `lstm.keras`).
2. Load weights in `backend/app/ml/model_registry.py`.
3. Feed preprocessed features from `backend/app/ml/feature_pipeline.py`.
4. Inference results flow into `backend/app/services/prediction_service.py`.

### 2. Where to connect RAG & Vector Stores
1. Add vector embeddings in `backend/app/rag/vector_store.py` (FAISS / ChromaDB).
2. Configure prompt chains in `backend/app/rag/rag_service.py`.
3. Add `OPENAI_API_KEY` in `.env`.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS, Recharts, Lucide React
- **Backend**: Python 3.11+, FastAPI, SQLAlchemy, Pydantic v2, Uvicorn
- **Market Data**: Yahoo Finance (`yfinance`) with automated time-series persistence
- **Machine Learning**: scikit-learn, XGBoost, LightGBM, SHAP, LIME
- **Database**: PostgreSQL (production) / SQLite (development)
- **Deployment**: Docker, Docker Compose
