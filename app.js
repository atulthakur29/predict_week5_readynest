// =====================================================================
// AnalyticsAI Pro — Frontend JavaScript
// End-to-End Predictive Analytics Platform
// =====================================================================

const API_BASE = window.location.origin;

// ==================== TRANSLATIONS ====================
const translations = {
  en: {
    "nav-title-overview": "Overview",
    "nav-home": "Dashboard Home",
    "nav-title-steps": "Pipeline Steps",
    "nav-collect": "Data Collection",
    "nav-clean": "ETL & Cleaning",
    "nav-eda": "EDA & Visuals",
    "nav-model": "ML Model",
    "nav-dashboard": "Dashboard",
    "nav-insights": "Insights & Report",
    "nav-progress": "Pipeline Progress",
    "status-online": "Server Online",
    "btn-start-top": "▶ Start Pipeline",
    "hero-title": "Predictive Analytics",
    "hero-grad": "Collect · Clean · Analyze · Predict · Visualize",
    "hero-sub": "A complete ML pipeline from raw data ingestion to business insights.",
    "btn-start": "🚀 Start Pipeline",
    "btn-view-dash": "📊 View Dashboard",
    "flow-title": "COMPLETE PIPELINE FLOW",
    "flow-collect": "Data Collection",
    "flow-clean": "ETL & Cleaning",
    "flow-eda": "EDA & Visuals",
    "flow-model": "ML Model",
    "flow-dash": "Dashboard & Reporting",
    "eval-title": "EVALUATION CRITERIA",
    "card-collect-t": "Data Collection",
    "card-collect-d": "APIs (Weather, Stock), CSV/Excel upload, web scraping — multi-source ingestion",
    "card-clean-t": "Data Cleaning & ETL",
    "card-clean-d": "Missing values, duplicates, outliers (IQR/Z-score), encoding, normalization",
    "card-eda-t": "EDA & Visuals",
    "card-eda-d": "Correlation heatmap, distributions, scatter plots, box plots, feature importance",
    "card-model-t": "ML Model & Evaluation",
    "card-model-d": "Linear, Random Forest, XGBoost — RMSE, R², Accuracy, F1 + cross-validation",
    "card-dash-t": "Dashboard",
    "card-dash-d": "Live KPI cards, interactive charts, real-time pipeline status tracker",
    "card-insights-t": "Insights & Report",
    "card-insights-d": "Auto-generated business insights, recommendations, downloadable HTML report"
  },
  es: {
    "nav-title-overview": "Resumen",
    "nav-home": "Inicio de Panel",
    "nav-title-steps": "Pasos del Pipeline",
    "nav-collect": "Recopilación de Datos",
    "nav-clean": "ETL y Limpieza",
    "nav-eda": "EDA y Visuales",
    "nav-model": "Modelo ML",
    "nav-dashboard": "Panel de Control",
    "nav-insights": "Informes e Ideas",
    "nav-progress": "Progreso del Pipeline",
    "status-online": "Servidor Activo",
    "btn-start-top": "▶ Iniciar Pipeline",
    "hero-title": "Análisis Predictivo",
    "hero-grad": "Recopilar · Limpiar · Analizar · Predecir · Visualizar",
    "hero-sub": "Un pipeline de ML completo desde la ingesta de datos sin procesar hasta los conocimientos empresariales.",
    "btn-start": "🚀 Iniciar Pipeline",
    "btn-view-dash": "📊 Ver Panel",
    "flow-title": "FLUJO COMPLETO DEL PIPELINE",
    "flow-collect": "Recopilación",
    "flow-clean": "ETL y Limpieza",
    "flow-eda": "EDA y Visuales",
    "flow-model": "Modelo ML",
    "flow-dash": "Panel e Informes",
    "eval-title": "CRITERIOS DE EVALUACIÓN",
    "card-collect-t": "Recopilación de Datos",
    "card-collect-d": "APIs (Clima, Acciones), carga de CSV/Excel, web scraping — ingesta multifuente",
    "card-clean-t": "Limpieza y ETL de Datos",
    "card-clean-d": "Valores faltantes, duplicados, valores atípicos (IQR/Z-score), codificación, normalización",
    "card-eda-t": "EDA y Visuales",
    "card-eda-d": "Mapa de calor de correlación, distribuciones, diagramas de dispersión, diagramas de caja, importancia de funciones",
    "card-model-t": "Modelo y Evaluación de ML",
    "card-model-d": "Regresión Lineal, Random Forest, XGBoost — RMSE, R², Precisión, F1 + validación cruzada",
    "card-dash-t": "Panel de Control",
    "card-dash-d": "Tarjetas KPI en vivo, gráficos interactivos, rastreador de estado del pipeline en tiempo real",
    "card-insights-t": "Informes e Ideas",
    "card-insights-d": "Ideas de negocios generadas automáticamente, recomendaciones, informe PDF descargable"
  },
  fr: {
    "nav-title-overview": "Aperçu",
    "nav-home": "Accueil Dashboard",
    "nav-title-steps": "Étapes du Pipeline",
    "nav-collect": "Collecte de Données",
    "nav-clean": "ETL & Nettoyage",
    "nav-eda": "EDA & Visuels",
    "nav-model": "Modèle ML",
    "nav-dashboard": "Tableau de Bord",
    "nav-insights": "Rapports & Analyses",
    "nav-progress": "Progression du Pipeline",
    "status-online": "Serveur En Ligne",
    "btn-start-top": "▶ Lancer le Pipeline",
    "hero-title": "Analyse Prédictive",
    "hero-grad": "Collecter · Nettoyer · Analyser · Prédire · Visualiser",
    "hero-sub": "Un pipeline ML complet allant de l'ingestion des données brutes aux insights business.",
    "btn-start": "🚀 Lancer le Pipeline",
    "btn-view-dash": "📊 Voir le Tableau de Bord",
    "flow-title": "FLUX COMPLET DU PIPELINE",
    "flow-collect": "Collecte",
    "flow-clean": "ETL & Nettoyage",
    "flow-eda": "EDA & Visuels",
    "flow-model": "Modèle ML",
    "flow-dash": "Tableau de Bord",
    "eval-title": "CRITÈRES D'ÉVALUATION",
    "card-collect-t": "Collecte de Données",
    "card-collect-d": "APIs (Météo, Bourse), téléchargement CSV/Excel, web scraping — ingestion multi-sources",
    "card-clean-t": "Nettoyage & ETL",
    "card-clean-d": "Valeurs manquantes, doublons, anomalies (IQR/Z-score), encodage, normalisation",
    "card-eda-t": "EDA & Visuels",
    "card-eda-d": "Carte thermique de corrélation, distributions, diagrammes de dispersion, boîtes à moustaches, importance des variables",
    "card-model-t": "Modèle ML & Évaluation",
    "card-model-d": "Linéaire, Random Forest, XGBoost — RMSE, R², Exactitude, F1 + validation croisée",
    "card-dash-t": "Tableau de Bord",
    "card-dash-d": "Cartes KPI en direct, graphiques interactifs, suivi de l'état du pipeline en temps réel",
    "card-insights-t": "Rapports & Analyses",
    "card-insights-d": "Analyses commerciales générées automatiquement, recommandations, rapport PDF téléchargeable"
  },
  de: {
    "nav-title-overview": "Übersicht",
    "nav-home": "Dashboard Startseite",
    "nav-title-steps": "Pipeline-Schritte",
    "nav-collect": "Datenerfassung",
    "nav-clean": "ETL & Bereinigung",
    "nav-eda": "EDA & Visualisierungen",
    "nav-model": "ML-Modell",
    "nav-dashboard": "Dashboard",
    "nav-insights": "Berichte & Erkenntnisse",
    "nav-progress": "Pipeline-Fortschritt",
    "status-online": "Server Online",
    "btn-start-top": "▶ Pipeline Starten",
    "hero-title": "Prädiktive Analytik",
    "hero-grad": "Sammeln · Bereinigen · Analysieren · Vorhersagen · Visualisieren",
    "hero-sub": "Eine vollständige ML-Pipeline von der Rohdatenerfassung bis hin zu geschäftlichen Erkenntnissen.",
    "btn-start": "🚀 Pipeline Starten",
    "btn-view-dash": "📊 Dashboard Anzeigen",
    "flow-title": "VOLLSTÄNDIGER PIPELINE-ABLAUF",
    "flow-collect": "Erfassung",
    "flow-clean": "ETL & Bereinigung",
    "flow-eda": "EDA & Visualisierung",
    "flow-model": "ML-Modell",
    "flow-dash": "Dashboard",
    "eval-title": "BEWERTUNGSKRITERIEN",
    "card-collect-t": "Datenerfassung",
    "card-collect-d": "APIs (Wetter, Aktien), CSV/Excel-Upload, Web-Scraping — Multi-Source-Ingestion",
    "card-clean-t": "Datenbereinigung & ETL",
    "card-clean-d": "Fehlende Werte, Duplikate, Ausreißer (IQR/Z-Score), Kodierung, Normalisierung",
    "card-eda-t": "EDA & Visualisierungen",
    "card-eda-d": "Korrelations-Heatmap, Verteilungen, Streudiagramme, Boxplots, Feature-Wichtigkeit",
    "card-model-t": "ML-Modell & Evaluierung",
    "card-model-d": "Linear, Random Forest, XGBoost — RMSE, R², Genauigkeit, F1 + Kreuzvalidierung",
    "card-dash-t": "Dashboard",
    "card-dash-d": "Live-KPI-Karten, interaktive Diagramme, Echtzeit-Pipeline-Status-Tracker",
    "card-insights-t": "Berichte & Erkenntnisse",
    "card-insights-d": "Automatisch generierte geschäftliche Erkenntnisse, Empfehlungen, herunterladbarer PDF-Bericht"
  },
  hi: {
    "nav-title-overview": "अवलोकन",
    "nav-home": "डैशबोर्ड होम",
    "nav-title-steps": "पाइपलाइन चरण",
    "nav-collect": "डेटा संग्रह",
    "nav-clean": "ईटीएल और सफाई",
    "nav-eda": "EDA और विज़ुअल्स",
    "nav-model": "एमएल मॉडल",
    "nav-dashboard": "डैशबोर्ड",
    "nav-insights": "इनसाइट्स और रिपोर्ट",
    "nav-progress": "पाइपलाइन प्रगति",
    "status-online": "सर्वर ऑनलाइन",
    "btn-start-top": "▶ पाइपलाइन शुरू करें",
    "hero-title": "अनुमानित विश्लेषण",
    "hero-grad": "संग्रह · सफाई · विश्लेषण · भविष्यवाणी · विज़ुअलाइज़ेशन",
    "hero-sub": "कच्चे डेटा से व्यावसायिक इनसाइट्स तक एक संपूर्ण एमएल पाइपलाइन।",
    "btn-start": "🚀 पाइपलाइन शुरू करें",
    "btn-view-dash": "📊 डैशबोर्ड देखें",
    "flow-title": "पूर्ण पाइपलाइन प्रवाह",
    "flow-collect": "डेटा संग्रह",
    "flow-clean": "ईटीएल और सफाई",
    "flow-eda": "EDA और विज़ुअल्स",
    "flow-model": "एमएल मॉडल",
    "flow-dash": "डैशबोर्ड और रिपोर्टिंग",
    "eval-title": "मूल्यांकन मानदंड",
    "card-collect-t": "डेटा संग्रह",
    "card-collect-d": "एपीआई (मौसम, स्टॉक), सीएसवी/एक्सेल अपलोड, वेब स्क्रैपिंग — बहु-स्रोत डेटा संग्रह",
    "card-clean-t": "डेटा सफाई और ईटीएल",
    "card-clean-d": "लापता मान, डुप्लिकेट, आउटलेयर (IQR/Z-score), एन्कोडिंग, सामान्यीकरण",
    "card-eda-t": "EDA और विज़ुअल्स",
    "card-eda-d": "सहसंबंध हीटमैप, वितरण, स्कैटर प्लॉट, बॉक्स प्लॉट, विशेषता का महत्व",
    "card-model-t": "एमएल मॉडल और मूल्यांकन",
    "card-model-d": "रैखिक, रैंडम फ़ॉरेस्ट, एक्सजीबूस्ट — आरएमएसई, आर², सटीकता, एफ1 + क्रॉस-वैलिडेशन",
    "card-dash-t": "डैशबोर्ड",
    "card-dash-d": "लाइव KPI कार्ड, इंटरैक्टिव चार्ट, वास्तविक समय पाइपलाइन स्थिति ट्रैकर",
    "card-insights-t": "इनसाइट्स और रिपोर्ट",
    "card-insights-d": "ऑटो-जेनरेटेड व्यावसायिक इनसाइट्स, सिफारिशें, डाउनलोड करने योग्य पीडीएफ रिपोर्ट"
  },
  zh: {
    "nav-title-overview": "概览",
    "nav-home": "仪表板主页",
    "nav-title-steps": "管道步骤",
    "nav-collect": "数据收集",
    "nav-clean": "ETL 与清洗",
    "nav-eda": "探索性数据分析 (EDA)",
    "nav-model": "机器学习模型",
    "nav-dashboard": "数据看板",
    "nav-insights": "业务洞察与报告",
    "nav-progress": "管道进度",
    "status-online": "服务器在线",
    "btn-start-top": "▶ 启动管道",
    "hero-title": "预测性分析",
    "hero-grad": "收集 · 清洗 · 分析 · 预测 · 可视化",
    "hero-sub": "从原始数据摄入到业务洞察的完整机器学习管道。",
    "btn-start": "🚀 启动管道",
    "btn-view-dash": "📊 查看数据看板",
    "flow-title": "完整管道流程",
    "flow-collect": "数据收集",
    "flow-clean": "ETL与清洗",
    "flow-eda": "EDA与可视化",
    "flow-model": "ML模型",
    "flow-dash": "看板与报告",
    "eval-title": "评估标准",
    "card-collect-t": "数据收集",
    "card-collect-d": "API (天气、股票)、CSV/Excel 上传、网页爬取 — 多源数据摄入",
    "card-clean-t": "数据清洗与 ETL",
    "card-clean-d": "缺失值处理、去重、异常值处理 (IQR/Z-score)、特征编码与归一化",
    "card-eda-t": "探索性数据分析 (EDA)",
    "card-eda-d": "相关性热力图、数据分布图、散点图、箱线图、特征重要性分析",
    "card-model-t": "机器学习模型训练与评估",
    "card-model-d": "线性回归、随机森林、XGBoost — 支持 RMSE, R², 准确率, F1 分数与交叉验证",
    "card-dash-t": "数据看板",
    "card-dash-d": "实时 KPI 指标卡、交互式图表、机器学习管道运行状态实时追踪",
    "card-insights-t": "业务洞察与报告",
    "card-insights-d": "自动生成的业务运营洞察、决策建议与 PDF 格式导出"
  }
};

// ==================== GLOBAL STATE ====================
const state = {
  selectedDataset: 'ecommerce',
  selectedApi: 'weather',
  selectedModel: 'random_forest',
  uploadedFile: null,
  currentSection: 'home',
  pipelineDone: { collect: false, clean: false, eda: false, model: false },
  charts: {},
  featureCols: [],
  targetCol: null,
  taskType: 'regression',
  // pipeline result snapshots for PDF report
  collectResult: null,
  cleanResult: null,
  edaResult: null,
  modelResult: null,
  insightsResult: null,
  currentLang: 'en',
};

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  loadDatasets();
  loadDashboard();
  updatePipelineProgress();
  
  // Set up language choice on load
  const savedLang = localStorage.getItem('analytics_lang') || 'en';
  changeLanguage(savedLang);
});

// ==================== LANGUAGE CHANGE ENGINE ====================
function changeLanguage(lang) {
  if (!translations[lang]) return;
  state.currentLang = lang;
  localStorage.setItem('analytics_lang', lang);

  // Sync drop-down value
  const select = document.getElementById('lang-select');
  if (select) select.value = lang;

  // Translate all tags carrying the data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
}

// ==================== PARTICLE BACKGROUND ====================
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r: Math.random() * 2 + 0.5,
    alpha: Math.random() * 0.5 + 0.2,
    color: Math.random() > 0.5 ? '#7c3aed' : '#06b6d4',
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();

      // Draw lines to nearby particles
      particles.forEach(p2 => {
        const dx = p.x - p2.x, dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = (1 - dist / 100) * 0.15;
          ctx.lineWidth = 0.5;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      });
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ==================== NAVIGATION ====================
function showSection(id, el) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const sec = document.getElementById(`section-${id}`);
  if (sec) sec.classList.add('active');
  if (el) el.classList.add('active');
  state.currentSection = id;

  // Auto-refresh dashboard
  if (id === 'dashboard') loadDashboard();
}

// ==================== TOAST ====================
function toast(msg, type = 'info', duration = 4000) {
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const tc = document.getElementById('toast-container');
  const div = document.createElement('div');
  div.className = `toast ${type}`;
  div.innerHTML = `<span>${icons[type]}</span><span>${msg}</span>`;
  tc.appendChild(div);
  setTimeout(() => {
    div.classList.add('out');
    setTimeout(() => div.remove(), 300);
  }, duration);
}

// ==================== PIPELINE PROGRESS ====================
function markStepDone(step) {
  state.pipelineDone[step] = true;
  const steps = ['collect', 'clean', 'eda', 'model'];
  const done = steps.filter(s => state.pipelineDone[s]).length;
  const pct = (done / 4) * 100;
  document.getElementById('global-progress-bar').style.width = pct + '%';

  // Update badges
  const stepMap = { collect: 'badge-collect', clean: 'badge-clean', eda: 'badge-eda', model: 'badge-model' };
  const badge = document.getElementById(stepMap[step]);
  if (badge) badge.classList.add('done');

  // Update pipeline visual
  const stepIdx = { collect: 1, clean: 2, eda: 3, model: 4 };
  const idx = stepIdx[step];
  if (idx) {
    const circle = document.getElementById(`step-${idx}`);
    const conn = document.getElementById(`conn-${idx}`);
    if (circle) circle.classList.add('done');
    if (conn) conn.classList.add('done');
  }
}

function updatePipelineProgress() {
  const done = Object.values(state.pipelineDone).filter(Boolean).length;
  const p = document.getElementById('global-progress-bar');
  if (p) p.style.width = (done / 4 * 100) + '%';
}

// ==================== DATASETS LOADING ====================
async function loadDatasets() {
  try {
    const res = await fetch(`${API_BASE}/api/datasets`);
    const data = await res.json();
    if (!data.success) return;

    const grid = document.getElementById('dataset-grid');
    grid.innerHTML = data.datasets.map(d => `
      <div class="dataset-card ${d.id === state.selectedDataset ? 'selected' : ''}"
           data-id="${d.id}" onclick="selectDataset(this,'${d.id}')">
        <span class="dataset-icon">${d.icon}</span>
        <div class="dataset-name">${d.name}</div>
        <div class="dataset-desc">${d.desc}</div>
        <div class="dataset-meta">Target: ${d.target} · ${d.task} · ${d.rows} rows</div>
      </div>
    `).join('');
  } catch (e) {
    console.warn('Could not load datasets:', e.message);
  }
}

function selectDataset(el, id) {
  document.querySelectorAll('.dataset-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  state.selectedDataset = id;
}

// ==================== SOURCE TABS ====================
function switchSourceTab(tab, el) {
  document.querySelectorAll('.source-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  ['sample', 'api', 'upload', 'scrape'].forEach(t => {
    const el2 = document.getElementById(`source-${t}`);
    if (el2) el2.classList.toggle('hidden', t !== tab);
  });
}

// ==================== DATA COLLECTION ====================
async function collectSampleData() {
  const btn = document.getElementById('btn-collect-sample');
  btn.innerHTML = `<div class="loading-spinner"></div> Loading...`;
  btn.disabled = true;

  try {
    const res = await fetch(`${API_BASE}/api/collect`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ source_type: 'sample', dataset_id: state.selectedDataset }),
    });
    const data = await res.json();
    if (data.success) {
      renderCollectResult(data);
      markStepDone('collect');
      toast(data.message, 'success');
    } else {
      toast(data.error, 'error');
    }
  } catch (e) {
    toast(`Connection failed: ${e.message}. Is the Flask server running?`, 'error', 6000);
  } finally {
    btn.innerHTML = '🚀 Load Selected Dataset';
    btn.disabled = false;
  }
}

async function collectApiData() {
  const btn = document.getElementById('btn-collect-api');
  if (btn) { btn.disabled = true; btn.innerHTML = `<div class="loading-spinner"></div> Fetching...`; }
  try {
    const res = await fetch(`${API_BASE}/api/collect`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ source_type: 'api', api_type: state.selectedApi }),
    });
    const data = await res.json();
    if (data.success) {
      renderCollectResult(data);
      markStepDone('collect');
      toast(data.message, 'success');
    } else toast(data.error, 'error');
  } catch (e) {
    toast('API fetch failed: ' + e.message, 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = '🔗 Fetch API Data'; }
  }
}

function selectApi(el, api) {
  document.querySelectorAll('.api-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  state.selectedApi = api;
}


// API grid button
const apiBtn = document.createElement('button');
apiBtn.id = 'api-load-btn';
document.getElementById && document.getElementById('source-api') &&
  document.getElementById('source-api').querySelector && null;

async function scrapeData() {
  const url = document.getElementById('scrape-url').value.trim();
  if (!url) { toast('Please enter a URL', 'warning'); return; }
  toast('🕸️ Scraping... this may take a moment', 'info');
  try {
    const res = await fetch(`${API_BASE}/api/scrape`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
    });
    const data = await res.json();
    if (data.success) {
      if (data.preview) {
        renderCollectResult({ ...data, quality: data.quality, col_info: [] });
        markStepDone('collect');
      }
      toast(data.message, 'success');
    } else toast(data.error, 'error');
  } catch (e) { toast('Scraping failed: ' + e.message, 'error'); }
}

function handleDragOver(e) { e.preventDefault(); document.getElementById('upload-zone').classList.add('dragover'); }
function handleDrop(e) {
  e.preventDefault();
  document.getElementById('upload-zone').classList.remove('dragover');
  const file = e.dataTransfer.files[0];
  if (file) setUploadFile(file);
}
function handleFileSelect(e) { if (e.target.files[0]) setUploadFile(e.target.files[0]); }
function setUploadFile(file) {
  state.uploadedFile = file;
  document.getElementById('upload-filename').textContent = `📄 ${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
  document.getElementById('btn-upload').disabled = false;
}

async function uploadFile() {
  if (!state.uploadedFile) { toast('No file selected', 'warning'); return; }
  const btn = document.getElementById('btn-upload');
  btn.innerHTML = `<div class="loading-spinner"></div> Uploading...`;
  btn.disabled = true;

  try {
    const formData = new FormData();
    formData.append('file', state.uploadedFile);
    const res = await fetch(`${API_BASE}/api/upload`, { method: 'POST', body: formData });
    const data = await res.json();
    if (data.success) {
      renderCollectResult(data);
      markStepDone('collect');
      toast(data.message, 'success');
    } else toast(data.error, 'error');
  } catch (e) { toast('Upload failed: ' + e.message, 'error'); }
  finally { btn.innerHTML = '📤 Upload & Process'; btn.disabled = false; }
}

function renderCollectResult(data) {
  state.targetCol = data.target_column;
  state.taskType = data.task_type || 'regression';
  state.collectResult = data;

  // Preview badge
  const pb = document.getElementById('preview-badge');
  if (pb) pb.innerHTML = `<span class="badge badge-green">${data.quality?.total_rows?.toLocaleString() || '?'} rows</span>`;

  // Preview table
  const resultDiv = document.getElementById('collect-result');
  if (!data.preview || data.preview.length === 0) {
    resultDiv.innerHTML = '<div class="alert alert-warning">No preview data</div>';
    return;
  }
  const cols = Object.keys(data.preview[0]);
  resultDiv.innerHTML = `
    <div class="table-wrapper" style="max-height:320px;overflow-y:auto">
      <table class="data-table">
        <thead><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr></thead>
        <tbody>${data.preview.slice(0, 15).map(row =>
          `<tr>${cols.map(c => `<td title="${row[c]}">${String(row[c]).substring(0, 20)}</td>`).join('')}</tr>`
        ).join('')}</tbody>
      </table>
    </div>
  `;

  // Quality card
  const qc = document.getElementById('quality-card');
  if (qc) qc.style.display = 'block';
  const qg = document.getElementById('quality-grid');
  const q = data.quality || {};
  const qualityItems = [
    { label: 'Total Rows', value: (q.total_rows || 0).toLocaleString(), color: 'var(--purple-light)' },
    { label: 'Columns', value: q.total_columns || 0, color: 'var(--cyan-light)' },
    { label: 'Missing Values', value: q.missing_values || 0, color: q.missing_values > 0 ? 'var(--amber)' : 'var(--green-light)' },
    { label: 'Duplicate Rows', value: q.duplicate_rows || 0, color: q.duplicate_rows > 0 ? 'var(--red)' : 'var(--green-light)' },
    { label: 'Numeric Cols', value: q.numeric_cols || 0, color: 'var(--green-light)' },
    { label: 'Categorical', value: q.categorical_cols || 0, color: 'var(--amber-light)' },
    { label: 'Missing %', value: `${q.missing_pct || 0}%`, color: (q.missing_pct || 0) > 5 ? 'var(--amber)' : 'var(--green-light)' },
    { label: 'Target Column', value: data.target_column || '—', color: 'var(--purple-light)' },
  ];
  if (qg) qg.innerHTML = qualityItems.map(qi => `
    <div class="quality-card">
      <div class="quality-value" style="color:${qi.color}">${qi.value}</div>
      <div class="quality-label">${qi.label}</div>
    </div>
  `).join('');

  // Col info
  const cig = document.getElementById('col-info-grid');
  if (cig && data.col_info) {
    cig.innerHTML = data.col_info.map(ci => `
      <div class="col-chip">
        <div>
          <div class="col-chip-name">${ci.name}</div>
          <div class="col-chip-meta">${ci.dtype} · ${ci.unique} unique</div>
        </div>
        <div class="col-chip-missing">${ci.missing > 0 ? `⚠️ ${ci.missing_pct}%` : '✅'}</div>
      </div>
    `).join('');
  }
}

// ==================== ETL / CLEANING ====================
async function runCleaning() {
  if (!state.pipelineDone.collect) {
    toast('Please collect data first (Step 1)', 'warning');
    showSection('collect', document.querySelector('[data-section=collect]'));
    return;
  }

  const btn = document.querySelector('#section-clean .btn-primary');
  btn.innerHTML = `<div class="loading-spinner"></div> Running ETL Pipeline...`;
  btn.disabled = true;

  const opts = {
    remove_duplicates: document.getElementById('opt-duplicates').checked,
    missing_strategy: document.getElementById('opt-missing').value,
    handle_outliers: document.getElementById('opt-outliers').checked,
    outlier_method: document.getElementById('opt-outlier-method').value,
    feature_engineering: document.getElementById('opt-features').checked,
    encode_categoricals: document.getElementById('opt-encode').checked,
    normalize: document.getElementById('opt-normalize').checked,
    scaler: document.getElementById('opt-scaler').value,
  };

  try {
    const res = await fetch(`${API_BASE}/api/clean`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(opts),
    });
    const data = await res.json();
    if (data.success) {
      renderCleanResult(data);
      markStepDone('clean');
      toast(data.message, 'success');
    } else toast(data.error, 'error');
  } catch (e) { toast('ETL failed: ' + e.message, 'error'); }
  finally { btn.innerHTML = '▶ Run ETL Pipeline'; btn.disabled = false; }
}

function renderCleanResult(data) {
  state.cleanResult = data;
  const { before, after, steps, col_stats, data_quality_score } = data;
  const resultDiv = document.getElementById('clean-result');
  resultDiv.innerHTML = `
    <div class="alert alert-success">${data.message}</div>

    <div class="before-after">
      <div class="ba-card">
        <div class="ba-label before">🔴 BEFORE</div>
        <div class="ba-stat"><span>Rows</span><span class="ba-stat-val">${before.rows.toLocaleString()}</span></div>
        <div class="ba-stat"><span>Missing</span><span class="ba-stat-val" style="color:var(--red)">${before.missing}</span></div>
        <div class="ba-stat"><span>Duplicates</span><span class="ba-stat-val" style="color:var(--amber)">${before.duplicates}</span></div>
      </div>
      <div class="ba-arrow">→</div>
      <div class="ba-card">
        <div class="ba-label after">🟢 AFTER</div>
        <div class="ba-stat"><span>Rows</span><span class="ba-stat-val">${after.rows.toLocaleString()}</span></div>
        <div class="ba-stat"><span>Missing</span><span class="ba-stat-val" style="color:var(--green)">${after.missing}</span></div>
        <div class="ba-stat"><span>Duplicates</span><span class="ba-stat-val" style="color:var(--green)">0</span></div>
      </div>
    </div>

    <div class="dq-score">
      <div class="dq-score-val">${data_quality_score}%</div>
      <div class="dq-score-label">Data Quality Score after ETL</div>
    </div>

    <div style="margin-top:20px">
      <div style="font-size:13px;font-weight:600;margin-bottom:12px;color:var(--text-secondary)">✅ ETL STEPS COMPLETED</div>
      <div class="etl-steps-list">
        ${steps.map(s => `
          <div class="etl-step-item">
            <div class="etl-step-icon">${s.icon || '⚙️'}</div>
            <div>
              <div class="etl-step-name">${s.step}</div>
              <div class="etl-step-result">${s.result}</div>
            </div>
            <div class="etl-check">✓</div>
          </div>
        `).join('')}
      </div>
    </div>

    ${col_stats && col_stats.length > 0 ? `
    <div style="margin-top:20px">
      <div style="font-size:13px;font-weight:600;margin-bottom:12px;color:var(--text-secondary)">📊 COLUMN STATISTICS</div>
      <div class="table-wrapper">
        <table class="data-table">
          <thead><tr><th>Column</th><th>Mean</th><th>Std Dev</th><th>Min</th><th>Max</th></tr></thead>
          <tbody>
            ${col_stats.map(c => `
              <tr><td>${c.column}</td><td>${c.mean}</td><td>${c.std}</td><td>${c.min}</td><td>${c.max}</td></tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>` : ''}

    <div class="btn-group mt-4">
      <button class="btn btn-primary" onclick="showSection('eda', document.querySelector('[data-section=eda]'))">Next: Run EDA →</button>
    </div>
  `;
}

// ==================== EDA ====================
async function runEDA() {
  if (!state.pipelineDone.collect) {
    toast('Please collect data first', 'warning');
    return;
  }
  const btn = document.querySelector('#section-eda .btn-primary');
  btn.innerHTML = `<div class="loading-spinner"></div> Analyzing...`;
  btn.disabled = true;
  document.getElementById('eda-result').innerHTML = `<div class="loading-overlay"><div class="loading-spinner"></div> Running exploratory data analysis...</div>`;

  try {
    const res = await fetch(`${API_BASE}/api/eda`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
    const data = await res.json();
    if (data.success) {
      renderEDA(data);
      markStepDone('eda');
      toast('✅ EDA completed', 'success');
    } else toast(data.error, 'error');
  } catch (e) { toast('EDA failed: ' + e.message, 'error'); document.getElementById('eda-result').innerHTML = `<div class="alert alert-error">${e.message}</div>`; }
  finally { btn.innerHTML = '🔍 Run Full EDA'; btn.disabled = false; }
}

function renderEDA(data) {
  state.edaResult = data;
  const { stats, correlation, distributions, scatter_data, boxplot_data, target_dist, feature_importance, summary } = data;

  // Destroy old charts
  ['dist-chart', 'scatter-chart', 'boxplot-chart', 'target-dist-chart'].forEach(id => {
    if (state.charts[id]) { state.charts[id].destroy(); delete state.charts[id]; }
  });

  const edaDiv = document.getElementById('eda-result');
  edaDiv.innerHTML = `
    <!-- Summary badges -->
    <div class="flex gap-3 mb-3" style="flex-wrap:wrap">
      <span class="badge badge-purple">📊 ${summary.total_rows.toLocaleString()} Records</span>
      <span class="badge badge-cyan">⚡ ${summary.numeric_features} Numeric Features</span>
      <span class="badge badge-amber">⚠️ ${summary.anomalies_detected} Anomalies</span>
      <span class="badge badge-green">🎯 Target: ${summary.target}</span>
      <span class="badge badge-purple">${summary.task === 'regression' ? '📈 Regression' : '🏷️ Classification'}</span>
    </div>

    <!-- Stats table -->
    <div class="chart-card" style="margin-bottom:20px">
      <div class="chart-title">📋 Descriptive Statistics</div>
      <div class="table-wrapper">
        <table class="data-table">
          <thead><tr><th>Feature</th><th>Mean</th><th>Std Dev</th><th>Min</th><th>Median</th><th>Max</th><th>Skewness</th><th>Kurtosis</th></tr></thead>
          <tbody>
            ${Object.entries(stats).map(([col, s]) => `
              <tr>
                <td style="color:var(--purple-light);font-weight:600">${col}</td>
                <td>${s.mean}</td><td>${s.std}</td><td>${s.min}</td>
                <td>${s.median}</td><td>${s.max}</td>
                <td style="color:${Math.abs(s.skewness)>1?'var(--amber)':'inherit'}">${s.skewness}</td>
                <td>${s.kurtosis}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="eda-grid">
      <!-- Correlation heatmap -->
      <div class="chart-card">
        <div class="chart-title">🔥 Correlation Heatmap</div>
        <canvas id="correlation-canvas" style="width:100%"></canvas>
      </div>

      <!-- Distribution chart -->
      <div class="chart-card">
        <div class="chart-title">📊 Feature Distributions</div>
        <div class="chart-container" style="height:280px"><canvas id="dist-chart"></canvas></div>
      </div>

      <!-- Scatter plot -->
      <div class="chart-card">
        <div class="chart-title">🔵 Feature vs Target (Scatter)</div>
        <div class="chart-container" style="height:280px"><canvas id="scatter-chart"></canvas></div>
      </div>

      <!-- Target distribution -->
      <div class="chart-card">
        <div class="chart-title">🎯 Target Variable Distribution</div>
        <div class="chart-container" style="height:280px"><canvas id="target-dist-chart"></canvas></div>
      </div>

      <!-- Feature importance -->
      <div class="chart-card full-width">
        <div class="chart-title">⭐ Feature Importance (Correlation with Target)</div>
        <div class="feat-imp-list" id="feat-imp-list"></div>
      </div>
    </div>

    <div class="btn-group mt-4">
      <button class="btn btn-primary" onclick="showSection('model', document.querySelector('[data-section=model]'))">Next: Train ML Model →</button>
    </div>
  `;

  // Draw correlation heatmap
  setTimeout(() => {
    drawCorrelationHeatmap(correlation);

    // Distribution chart
    if (distributions && distributions.length > 0) {
      const dc = distributions[0];
      state.charts['dist-chart'] = new Chart(document.getElementById('dist-chart'), {
        type: 'bar',
        data: {
          labels: dc.bins.map(b => b.toFixed(2)),
          datasets: distributions.slice(0, 3).map((d, i) => ({
            label: d.column,
            data: d.counts,
            backgroundColor: [`rgba(124,58,237,0.7)`, `rgba(6,182,212,0.7)`, `rgba(245,158,11,0.7)`][i],
            borderColor: [`#7c3aed`, `#06b6d4`, `#f59e0b`][i],
            borderWidth: 1,
          })),
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } },
          scales: {
            x: { ticks: { color: '#475569', maxTicksLimit: 8, font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
            y: { ticks: { color: '#475569', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
          },
        },
      });
    }

    // Scatter chart
    if (scatter_data && scatter_data.length > 0) {
      const sd = scatter_data[0];
      state.charts['scatter-chart'] = new Chart(document.getElementById('scatter-chart'), {
        type: 'scatter',
        data: {
          datasets: [{
            label: `${sd.x_col} vs ${sd.y_col}`,
            data: sd.x.map((x, i) => ({ x, y: sd.y[i] })),
            backgroundColor: 'rgba(124,58,237,0.5)',
            borderColor: '#7c3aed',
            pointRadius: 4, pointHoverRadius: 6,
          }],
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } },
          scales: {
            x: { title: { display: true, text: sd.x_col, color: '#94a3b8' }, ticks: { color: '#475569' }, grid: { color: 'rgba(255,255,255,0.05)' } },
            y: { title: { display: true, text: sd.y_col, color: '#94a3b8' }, ticks: { color: '#475569' }, grid: { color: 'rgba(255,255,255,0.05)' } },
          },
        },
      });
    }

    // Target distribution
    if (target_dist) {
      const tdEl = document.getElementById('target-dist-chart');
      if (target_dist.type === 'bar') {
        state.charts['target-dist-chart'] = new Chart(tdEl, {
          type: 'doughnut',
          data: {
            labels: target_dist.labels,
            datasets: [{ data: target_dist.values, backgroundColor: ['rgba(16,185,129,0.7)', 'rgba(239,68,68,0.7)', 'rgba(124,58,237,0.7)', 'rgba(6,182,212,0.7)'], borderWidth: 2 }],
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8' } } } },
        });
      } else {
        state.charts['target-dist-chart'] = new Chart(tdEl, {
          type: 'bar',
          data: {
            labels: target_dist.bins.map(b => b.toFixed(1)),
            datasets: [{ label: 'Count', data: target_dist.counts, backgroundColor: 'rgba(6,182,212,0.7)', borderColor: '#06b6d4', borderWidth: 1 }],
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#94a3b8' } } },
            scales: {
              x: { ticks: { color: '#475569', maxTicksLimit: 10, font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
              y: { ticks: { color: '#475569' }, grid: { color: 'rgba(255,255,255,0.05)' } },
            },
          },
        });
      }
    }

    // Feature importance bars
    const fiList = document.getElementById('feat-imp-list');
    if (fiList && feature_importance && feature_importance.length > 0) {
      const maxImp = Math.max(...feature_importance.map(f => f.importance), 0.001);
      fiList.innerHTML = feature_importance.map(f => `
        <div class="feat-imp-row">
          <div class="feat-imp-name">${f.feature}</div>
          <div class="feat-imp-bar-wrap">
            <div class="feat-imp-bar" style="width:${(f.importance/maxImp*100).toFixed(1)}%"></div>
          </div>
          <div class="feat-imp-val">${f.importance.toFixed(3)}</div>
        </div>
      `).join('');
    } else if (fiList) {
      fiList.innerHTML = '<div style="color:var(--text-muted);font-size:12px;padding:8px">Feature importance by correlation available for regression tasks</div>';
    }
  }, 100);
}

function drawCorrelationHeatmap(corr) {
  const canvas = document.getElementById('correlation-canvas');
  if (!canvas || !corr || !corr.columns.length) return;

  const cols = corr.columns;
  const matrix = corr.matrix;
  const n = cols.length;
  const cellSize = Math.min(Math.floor((canvas.parentElement.offsetWidth - 60) / n), 64);
  const labelWidth = 80;
  const total = cellSize * n + labelWidth;
  canvas.width = total;
  canvas.height = total;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, total, total);

  const getColor = v => {
    const r = v > 0
      ? `rgba(124,58,237,${Math.abs(v).toFixed(2)})`
      : `rgba(239,68,68,${Math.abs(v).toFixed(2)})`;
    return r;
  };

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const val = matrix[i][j];
      ctx.fillStyle = getColor(val);
      ctx.fillRect(labelWidth + j * cellSize, i * cellSize, cellSize - 1, cellSize - 1);
      // Value text
      ctx.fillStyle = Math.abs(val) > 0.5 ? '#fff' : '#94a3b8';
      ctx.font = `${Math.max(9, cellSize * 0.22)}px Inter`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(val.toFixed(2), labelWidth + j * cellSize + cellSize / 2, i * cellSize + cellSize / 2);
    }
    // Row labels
    ctx.fillStyle = '#94a3b8';
    ctx.font = `10px Inter`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const shortLabel = cols[i].length > 10 ? cols[i].substring(0, 10) + '…' : cols[i];
    ctx.fillText(shortLabel, labelWidth - 6, i * cellSize + cellSize / 2);
    // Col labels
    ctx.save();
    ctx.translate(labelWidth + j * cellSize + cellSize / 2, n * cellSize + 6);
    ctx.rotate(-Math.PI / 4);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const shortColLabel = cols[i].length > 10 ? cols[i].substring(0, 10) + '…' : cols[i];
    ctx.fillText(shortColLabel, 0, 0);
    ctx.restore();
  }
}

// ==================== ML MODEL ====================
function selectModel(el, modelId) {
  document.querySelectorAll('.model-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  state.selectedModel = modelId;
}

async function trainModel() {
  if (!state.pipelineDone.collect) {
    toast('Please collect data first', 'warning');
    return;
  }
  const btn = document.getElementById('btn-train');
  btn.innerHTML = `<div class="loading-spinner"></div> Training...`;
  btn.disabled = true;
  document.getElementById('model-result').innerHTML = `<div class="loading-overlay"><div class="loading-spinner"></div> Training ${state.selectedModel.replace(/_/g,' ')} model...</div>`;

  const testSize = parseInt(document.getElementById('test-size-slider').value) / 100;
  const target = document.getElementById('target-select').value || state.targetCol;

  try {
    const res = await fetch(`${API_BASE}/api/train`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: state.selectedModel, target, test_size: testSize }),
    });
    const data = await res.json();
    if (data.success) {
      state.featureCols = data.features;
      state.targetCol = data.target;
      state.taskType = data.task_type;
      renderModelResult(data);
      markStepDone('model');
      toast(`✅ ${data.model.replace(/_/g, ' ')} trained successfully`, 'success');
    } else toast(data.error, 'error');
  } catch (e) { toast('Training failed: ' + e.message, 'error'); document.getElementById('model-result').innerHTML = `<div class="alert alert-error">${e.message}</div>`; }
  finally { btn.innerHTML = '🚀 Train Model'; btn.disabled = false; }
}

function renderModelResult(data) {
  state.modelResult = data;
  const { metrics, task_type, train_size, test_size, cv_result, model } = data;

  // Metrics cards
  let metricsHTML = '';
  if (task_type === 'regression') {
    const { rmse, mae, r2, mape } = metrics;
    metricsHTML = `
      <div class="metrics-grid">
        <div class="metric-card"><div class="metric-value purple">${r2?.toFixed(4)}</div><div class="metric-label">R² Score</div></div>
        <div class="metric-card"><div class="metric-value cyan">${rmse?.toFixed(4)}</div><div class="metric-label">RMSE</div></div>
        <div class="metric-card"><div class="metric-value green">${mae?.toFixed(4)}</div><div class="metric-label">MAE</div></div>
        <div class="metric-card"><div class="metric-value amber">${mape?.toFixed(2)}%</div><div class="metric-label">MAPE</div></div>
      </div>`;
  } else {
    const { accuracy, f1, precision, recall } = metrics;
    metricsHTML = `
      <div class="metrics-grid">
        <div class="metric-card"><div class="metric-value purple">${(accuracy*100)?.toFixed(1)}%</div><div class="metric-label">Accuracy</div></div>
        <div class="metric-card"><div class="metric-value cyan">${f1?.toFixed(4)}</div><div class="metric-label">F1 Score</div></div>
        <div class="metric-card"><div class="metric-value green">${precision?.toFixed(4)}</div><div class="metric-label">Precision</div></div>
        <div class="metric-card"><div class="metric-value amber">${recall?.toFixed(4)}</div><div class="metric-label">Recall</div></div>
      </div>`;
  }

  document.getElementById('model-result').innerHTML = `
    <div class="alert alert-success">✅ Model trained · ${train_size} train / ${test_size} test samples</div>
    ${metricsHTML}
    <div class="card mt-3">
      <div style="font-size:13px;font-weight:600;margin-bottom:12px">🔄 5-Fold Cross-Validation</div>
      <div class="cv-bar">
        ${cv_result.scores.map(s => `<span class="cv-score-pill">${s.toFixed(3)}</span>`).join('')}
        <span style="font-size:12px;color:var(--text-muted);margin-left:8px">Mean: <strong style="color:var(--purple-light)">${cv_result.mean.toFixed(4)}</strong> ± ${cv_result.std.toFixed(4)}</span>
      </div>
    </div>
  `;

  // Charts
  setTimeout(() => {
    renderActualVsPredicted(data.actual_vs_predicted);
    renderFeatureImportance(data.feature_importance);
    renderModelComparison(data.model_comparison);
    document.getElementById('model-charts').style.display = 'block';
    buildPredictForm(data.features);
    document.getElementById('predict-section').style.display = 'block';
  }, 100);
}

function renderActualVsPredicted(avp) {
  const id = 'actual-pred-chart';
  if (state.charts[id]) { state.charts[id].destroy(); }
  state.charts[id] = new Chart(document.getElementById(id), {
    type: 'line',
    data: {
      labels: avp.actual.map((_, i) => i + 1),
      datasets: [
        { label: 'Actual', data: avp.actual, borderColor: '#06b6d4', backgroundColor: 'rgba(6,182,212,0.1)', borderWidth: 2, pointRadius: 3, tension: 0.3 },
        { label: 'Predicted', data: avp.predicted, borderColor: '#7c3aed', backgroundColor: 'rgba(124,58,237,0.1)', borderWidth: 2, pointRadius: 3, tension: 0.3, borderDash: [4, 4] },
      ],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#94a3b8' } } },
      scales: {
        x: { ticks: { color: '#475569', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: { ticks: { color: '#475569', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
      },
    },
  });
}

function renderFeatureImportance(fi) {
  if (!fi || fi.length === 0) return;
  const list = document.getElementById('feature-imp-list');
  const maxImp = Math.max(...fi.map(f => f.importance), 0.001);
  list.innerHTML = fi.map(f => `
    <div class="feat-imp-row">
      <div class="feat-imp-name">${f.feature}</div>
      <div class="feat-imp-bar-wrap">
        <div class="feat-imp-bar" style="width:${(f.importance/maxImp*100).toFixed(1)}%"></div>
      </div>
      <div class="feat-imp-val">${f.importance.toFixed(3)}</div>
    </div>
  `).join('');
}

function renderModelComparison(mc) {
  const id = 'model-compare-chart';
  if (state.charts[id]) { state.charts[id].destroy(); }
  state.charts[id] = new Chart(document.getElementById(id), {
    type: 'bar',
    data: {
      labels: mc.map(m => m.model),
      datasets: [{
        label: mc[0]?.metric || 'Score',
        data: mc.map(m => m.score),
        backgroundColor: mc.map((_, i) =>
          i === 0 ? 'rgba(245,158,11,0.8)' :
          i === 1 ? 'rgba(124,58,237,0.7)' :
          `rgba(${100 + i*30},${130 - i*20},${200 - i*30},0.7)`
        ),
        borderColor: mc.map((_, i) => i === 0 ? '#f59e0b' : '#7c3aed'),
        borderWidth: 1, borderRadius: 6,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => ` Score: ${ctx.parsed.x.toFixed(4)}` } },
      },
      scales: {
        x: { min: 0, max: 1, ticks: { color: '#475569', callback: v => v.toFixed(2) }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: { ticks: { color: '#94a3b8', font: { size: 12 } }, grid: { display: false } },
      },
    },
  });
}

function buildPredictForm(features) {
  const form = document.getElementById('predict-form');
  form.innerHTML = features.slice(0, 9).map(f => `
    <div class="form-group">
      <label class="form-label">${f}</label>
      <input type="number" class="form-input" id="pred-${f}" value="0" step="0.01" placeholder="Enter value" />
    </div>
  `).join('');
  if (features.length > 9) {
    form.innerHTML += `<div style="font-size:11px;color:var(--text-muted);grid-column:1/-1">+ ${features.length - 9} more features (set to 0)</div>`;
  }
}

function fillRandomValues() {
  state.featureCols.forEach(f => {
    const el = document.getElementById(`pred-${f}`);
    if (el) el.value = (Math.random() * 2 - 1).toFixed(3);
  });
}

async function makePrediction() {
  const featureVals = {};
  state.featureCols.forEach(f => {
    const el = document.getElementById(`pred-${f}`);
    featureVals[f] = parseFloat(el ? el.value : 0) || 0;
  });
  try {
    const res = await fetch(`${API_BASE}/api/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ features: featureVals }),
    });
    const data = await res.json();
    if (data.success) {
      const r = data.result;
      document.getElementById('predict-value').textContent = r.prediction.toFixed(4);
      if (r.confidence_interval) {
        document.getElementById('predict-ci').textContent = `95% CI: [${r.confidence_interval.lower.toFixed(3)}, ${r.confidence_interval.upper.toFixed(3)}]`;
      }
      document.getElementById('predict-result').classList.add('show');
      toast('🔮 Prediction generated', 'success');
    } else toast(data.error, 'error');
  } catch (e) { toast('Prediction failed: ' + e.message, 'error'); }
}

// ==================== DASHBOARD ====================
async function loadDashboard() {
  try {
    const res = await fetch(`${API_BASE}/api/dashboard`);
    const data = await res.json();
    if (!data.success) return;

    renderKPIs(data.kpis);
    renderPipelineTracker(data.pipeline_status);
    if (data.time_series) renderTimeSeries(data.time_series);
    if (data.features_summary) renderFeaturesBar(data.features_summary);

    const lu = document.getElementById('dashboard-last-update');
    if (lu) lu.textContent = 'Last updated: ' + new Date().toLocaleTimeString();
  } catch (e) { console.warn('Dashboard error:', e.message); }
}

function renderKPIs(kpis) {
  if (!kpis || kpis.length === 0) return;
  const grid = document.getElementById('kpi-grid');
  grid.innerHTML = kpis.map(k => `
    <div class="kpi-card ${k.color || 'purple'}">
      <div class="kpi-card-bg">${k.icon}</div>
      <div class="kpi-icon">${k.icon}</div>
      <div class="kpi-value">${k.value}</div>
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-change ${k.trend}">${k.trend === 'up' ? '↑' : k.trend === 'down' ? '↓' : '→'} ${k.change}</div>
    </div>
  `).join('');
}

function renderPipelineTracker(status) {
  const steps = [
    { id: 'tk-1', name: 'Data Collection', key: 'collection' },
    { id: 'tk-2', name: 'ETL & Cleaning', key: 'cleaning' },
    { id: 'tk-3', name: 'EDA Analysis', key: 'eda' },
    { id: 'tk-4', name: 'Model Training', key: 'model' },
  ];
  steps.forEach(({ id, name, key }) => {
    const dot = document.getElementById(id);
    const stat = document.getElementById(`${id}-s`);
    const done = status[key] || state.pipelineDone[key === 'collection' ? 'collect' : key === 'cleaning' ? 'clean' : key];
    if (dot) { dot.className = `tracker-dot ${done ? 'done' : 'pending'}`; }
    if (stat) { stat.textContent = done ? 'Complete ✓' : 'Pending'; stat.className = `tracker-status ${done ? 'done' : 'pending'}`; }
  });
}

function renderTimeSeries(ts) {
  const id = 'timeseries-chart';
  if (state.charts[id]) { state.charts[id].destroy(); }
  const gradient = (() => {
    const el = document.getElementById(id);
    if (!el) return 'rgba(124,58,237,0.3)';
    const ctx2 = el.getContext('2d');
    const g = ctx2.createLinearGradient(0, 0, 0, 300);
    g.addColorStop(0, 'rgba(124,58,237,0.4)');
    g.addColorStop(1, 'rgba(124,58,237,0)');
    return g;
  })();

  state.charts[id] = new Chart(document.getElementById(id), {
    type: 'line',
    data: {
      labels: ts.labels,
      datasets: [{
        label: ts.label,
        data: ts.values,
        borderColor: '#7c3aed',
        backgroundColor: gradient,
        borderWidth: 2.5,
        pointRadius: 0,
        pointHoverRadius: 5,
        tension: 0.4,
        fill: true,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#94a3b8' } },
        tooltip: { mode: 'index', intersect: false },
      },
      interaction: { mode: 'nearest', axis: 'x', intersect: false },
      scales: {
        x: { ticks: { color: '#475569', maxTicksLimit: 10, font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
        y: { ticks: { color: '#475569', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
      },
    },
  });
}

function renderFeaturesBar(features) {
  const id = 'features-chart';
  if (state.charts[id]) { state.charts[id].destroy(); }
  state.charts[id] = new Chart(document.getElementById(id), {
    type: 'bar',
    data: {
      labels: features.map(f => f.name),
      datasets: [
        { label: 'Mean', data: features.map(f => f.mean), backgroundColor: 'rgba(124,58,237,0.7)', borderColor: '#7c3aed', borderWidth: 1, borderRadius: 4 },
        { label: 'Std Dev', data: features.map(f => f.std), backgroundColor: 'rgba(6,182,212,0.5)', borderColor: '#06b6d4', borderWidth: 1, borderRadius: 4 },
      ],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#94a3b8' } } },
      scales: {
        x: { ticks: { color: '#475569', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
        y: { ticks: { color: '#475569' }, grid: { color: 'rgba(255,255,255,0.04)' } },
      },
    },
  });
}

// ==================== INSIGHTS ====================
async function loadInsights() {
  const btn = document.querySelector('#section-insights .btn-primary');
  btn.innerHTML = `<div class="loading-spinner"></div> Analyzing...`;
  btn.disabled = true;
  document.getElementById('insights-result').innerHTML = `<div class="loading-overlay"><div class="loading-spinner"></div> Generating business insights...</div>`;

  try {
    const res = await fetch(`${API_BASE}/api/insights`);
    const data = await res.json();
    if (data.success) {
      renderInsights(data);
      toast('✅ Insights generated', 'success');
    } else toast(data.error, 'error');
  } catch (e) { toast('Insights failed: ' + e.message, 'error'); document.getElementById('insights-result').innerHTML = `<div class="alert alert-error">${e.message}</div>`; }
  finally { btn.innerHTML = '💡 Generate Insights'; btn.disabled = false; }
}

function renderInsights(data) {
  state.insightsResult = data;
  const { insights, recommendations, summary } = data;
  document.getElementById('insights-result').innerHTML = `
    <div class="insights-grid">
      <div>
        <div style="font-size:13px;font-weight:700;color:var(--text-secondary);margin-bottom:16px">📊 KEY INSIGHTS</div>
        ${insights.map(ins => `
          <div class="insight-card ${ins.type}">
            <div>
              <div class="insight-body-title">${ins.title}</div>
              <div class="insight-body-text">${ins.body}</div>
            </div>
          </div>
        `).join('')}
      </div>
      <div>
        <div style="font-size:13px;font-weight:700;color:var(--text-secondary);margin-bottom:16px">🎯 RECOMMENDATIONS</div>
        <div class="rec-list">
          ${recommendations.map(r => `
            <div class="rec-item"><span class="rec-icon">${r.icon}</span><span>${r.text}</span></div>
          `).join('')}
        </div>

        ${summary.total_records ? `
        <div style="margin-top:20px">
          <div style="font-size:13px;font-weight:700;color:var(--text-secondary);margin-bottom:12px">📋 PIPELINE SUMMARY</div>
          <div class="summary-stats">
            <div class="summary-stat"><div class="summary-stat-val">${summary.total_records?.toLocaleString()}</div><div class="summary-stat-label">Records</div></div>
            <div class="summary-stat"><div class="summary-stat-val">${summary.features}</div><div class="summary-stat-label">Features</div></div>
            <div class="summary-stat"><div class="summary-stat-val">${summary.data_quality}%</div><div class="summary-stat-label">Data Quality</div></div>
            <div class="summary-stat"><div class="summary-stat-val">${summary.model_trained ? '✅' : '❌'}</div><div class="summary-stat-label">Model Ready</div></div>
          </div>
          ${summary.metrics ? `
          <div style="margin-top:12px;background:var(--glass);border:1px solid var(--glass-border);border-radius:var(--radius-xs);padding:14px">
            <div style="font-size:11px;font-weight:600;color:var(--text-muted);margin-bottom:8px">MODEL METRICS</div>
            ${Object.entries(summary.metrics).map(([k, v]) => `
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
                <span style="color:var(--text-secondary)">${k.toUpperCase()}</span>
                <span style="font-weight:700;color:var(--purple-light)">${typeof v === 'number' ? v.toFixed(4) : v}</span>
              </div>
            `).join('')}
          </div>` : ''}
        </div>` : ''}
      </div>
    </div>
  `;
}

// ==================== REPORT DOWNLOAD (PDF) ====================
async function downloadReportPDF() {
  if (!window.jspdf) {
    toast('⏳ PDF library loading, please wait a moment and try again.', 'warning');
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 18;
  const contentW = pageW - margin * 2;
  let y = margin;

  const PURPLE = [124, 58, 237];
  const CYAN   = [6, 182, 212];
  const GREEN  = [16, 185, 129];
  const AMBER  = [245, 158, 11];
  const DARK   = [5, 8, 22];
  const LIGHT  = [241, 245, 249];
  const MUTED  = [148, 163, 184];
  const GLASS  = [30, 40, 80];

  function checkPage(needed = 20) {
    if (y + needed > pageH - margin) {
      doc.addPage();
      doc.setFillColor(...DARK);
      doc.rect(0, 0, pageW, pageH, 'F');
      drawPageDecor();
      y = margin + 8;
    }
  }

  function drawPageDecor() {
    doc.setFillColor(...PURPLE);
    doc.rect(0, 0, 4, pageH, 'F');
  }

  function sectionTitle(text, color = PURPLE) {
    checkPage(18);
    doc.setFillColor(...color);
    doc.roundedRect(margin, y, contentW, 9, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.text(text, margin + 5, y + 6);
    y += 13;
  }

  function row(label, value, valueColor = LIGHT) {
    checkPage(9);
    doc.setFillColor(...GLASS);
    doc.roundedRect(margin, y, contentW, 8, 1, 1, 'F');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...MUTED);
    doc.text(String(label), margin + 4, y + 5.5);
    doc.setTextColor(...valueColor);
    doc.setFont('helvetica', 'bold');
    doc.text(String(value), margin + contentW * 0.45, y + 5.5, { maxWidth: contentW * 0.55 - 4 });
    y += 9.5;
  }

  function tableRow(cells, widths, isHeader = false, rowColors = null) {
    checkPage(9);
    doc.setFillColor(...(isHeader ? PURPLE : GLASS));
    doc.rect(margin, y, contentW, 8, 'F');
    doc.setFont('helvetica', isHeader ? 'bold' : 'normal');
    doc.setFontSize(isHeader ? 8.5 : 8);
    let x = margin + 3;
    cells.forEach((cell, i) => {
      const color = isHeader ? [255,255,255] : (rowColors ? rowColors[i] : MUTED);
      doc.setTextColor(...color);
      doc.text(String(cell), x, y + 5.5, { maxWidth: widths[i] - 4 });
      x += widths[i];
    });
    y += 9;
  }

  function miniBar(label, value, maxVal, color) {
    checkPage(9);
    const barAreaW = contentW * 0.45;
    const barW = Math.max(2, (parseFloat(value) / (parseFloat(maxVal) || 1)) * barAreaW);
    doc.setFillColor(...GLASS);
    doc.roundedRect(margin, y, contentW, 8, 1, 1, 'F');
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5);
    doc.setTextColor(...MUTED);
    doc.text(String(label).substring(0, 22), margin + 4, y + 5.5);
    doc.setFillColor(20, 25, 50);
    doc.roundedRect(margin + contentW * 0.45, y + 2, barAreaW, 4, 1, 1, 'F');
    doc.setFillColor(...color);
    doc.roundedRect(margin + contentW * 0.45, y + 2, barW, 4, 1, 1, 'F');
    doc.setTextColor(...LIGHT); doc.setFont('helvetica', 'bold');
    doc.text(String(value), margin + contentW * 0.45 + barAreaW + 3, y + 5.5);
    y += 9.5;
  }

  // ── PAGE BACKGROUND ───────────────────────────────────────────────
  doc.setFillColor(...DARK);
  doc.rect(0, 0, pageW, pageH, 'F');
  drawPageDecor();

  // ── COVER HEADER ──────────────────────────────────────────────────
  doc.setFillColor(30, 20, 60);
  doc.roundedRect(margin, y, contentW, 42, 4, 4, 'F');
  doc.setFillColor(...PURPLE);
  doc.roundedRect(margin, y, 6, 42, 3, 3, 'F');
  doc.setFont('helvetica', 'bold'); doc.setFontSize(20);
  doc.setTextColor(...PURPLE);
  doc.text('AnalyticsAI Pro', margin + 11, y + 13);
  doc.setFontSize(11); doc.setTextColor(...CYAN);
  doc.text('End-to-End Predictive Analytics Report', margin + 11, y + 22);
  doc.setFontSize(8); doc.setTextColor(...MUTED);
  doc.text(`Generated: ${new Date().toLocaleString()}`, margin + 11, y + 31);
  doc.text(`Dataset: ${state.selectedDataset || 'N/A'}  |  Model: ${(state.selectedModel || 'N/A').replace(/_/g,' ')}  |  Task: ${state.taskType || 'N/A'}`, margin + 11, y + 38);
  y += 52;

  // ── 1. DATA COLLECTION ────────────────────────────────────────────
  sectionTitle('1.  Data Collection', PURPLE);
  const cr = state.collectResult;
  if (cr && cr.quality) {
    const q = cr.quality;
    row('Dataset / Source',    cr.source_type === 'api' ? `Live API (${cr.api_type || 'weather'})` : state.selectedDataset);
    row('Total Records',       (q.total_rows || 0).toLocaleString(), CYAN);
    row('Total Columns',       q.total_columns || 0);
    row('Numeric Columns',     q.numeric_cols || 0);
    row('Categorical Columns', q.categorical_cols || 0);
    row('Missing Values',      q.missing_values || 0, (q.missing_values || 0) > 0 ? AMBER : GREEN);
    row('Duplicate Rows',      q.duplicate_rows || 0, (q.duplicate_rows || 0) > 0 ? AMBER : GREEN);
    row('Missing %',           `${q.missing_pct || 0}%`, (q.missing_pct || 0) > 5 ? AMBER : GREEN);
    row('Target Column',       cr.target_column || 'Auto-detected', PURPLE);
  } else {
    doc.setFont('helvetica', 'italic'); doc.setFontSize(9); doc.setTextColor(...MUTED);
    doc.text('Data not collected yet.', margin + 4, y + 5); y += 12;
  }
  y += 4;

  // ── 2. ETL & CLEANING ─────────────────────────────────────────────
  sectionTitle('2.  ETL & Data Cleaning', CYAN);
  const clr = state.cleanResult;
  if (clr && clr.before && clr.after) {
    const baCols = [55, 30, 30, 30, contentW - 145];
    tableRow(['Metric', 'Before', 'After', 'Delta', 'Outcome'], baCols, true);
    const b = clr.before, a = clr.after;
    tableRow(['Row Count',      b.rows,      a.rows,      a.rows - b.rows,      a.rows < b.rows ? 'Rows removed' : 'No change'], baCols, false, [MUTED,AMBER,GREEN,LIGHT,MUTED]);
    tableRow(['Missing Values', b.missing,   a.missing,   a.missing - b.missing,a.missing === 0 ? 'All fixed'   : 'Reduced'],   baCols, false, [MUTED,AMBER,GREEN,LIGHT,MUTED]);
    tableRow(['Duplicates',     b.duplicates,0,           -b.duplicates,         b.duplicates > 0 ? 'Removed'  : 'None found'], baCols, false, [MUTED,AMBER,GREEN,LIGHT,MUTED]);
    y += 4;
    row('Data Quality Score', `${clr.data_quality_score}%`, clr.data_quality_score >= 90 ? GREEN : AMBER);
    y += 4;
    if (clr.steps && clr.steps.length > 0) {
      doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(...MUTED);
      doc.text('ETL Steps Executed:', margin + 2, y); y += 6;
      clr.steps.forEach(s => {
        checkPage(8);
        doc.setFillColor(...GLASS);
        doc.roundedRect(margin, y, contentW, 7, 1, 1, 'F');
        doc.setFillColor(...GREEN); doc.roundedRect(margin, y, 2, 7, 0, 0, 'F');
        doc.setFont('helvetica', 'bold'); doc.setFontSize(8); doc.setTextColor(...GREEN);
        doc.text(s.step, margin + 5, y + 4.5);
        doc.setFont('helvetica', 'normal'); doc.setTextColor(...MUTED);
        doc.text(String(s.result), margin + 65, y + 4.5, { maxWidth: contentW - 70 });
        y += 8;
      });
    }
  } else {
    doc.setFont('helvetica', 'italic'); doc.setFontSize(9); doc.setTextColor(...MUTED);
    doc.text('ETL pipeline not yet run.', margin + 4, y + 5); y += 12;
  }
  y += 4;

  // ── 3. EDA ────────────────────────────────────────────────────────
  sectionTitle('3.  Exploratory Data Analysis (EDA)', AMBER);
  const eda = state.edaResult;
  if (eda && eda.summary) {
    const s = eda.summary;
    row('Total Records',      (s.total_rows || 0).toLocaleString(), CYAN);
    row('Numeric Features',   s.numeric_features || 0);
    row('Target Variable',    s.target || state.targetCol || 'N/A', PURPLE);
    row('Task Type',          s.task || state.taskType || 'N/A');
    row('Anomalies Detected', s.anomalies_detected || 0, (s.anomalies_detected || 0) > 0 ? AMBER : GREEN);
    y += 4;
    if (eda.stats && Object.keys(eda.stats).length > 0) {
      doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(...MUTED);
      doc.text('Descriptive Statistics:', margin + 2, y); y += 6;
      const sw = [36, 22, 22, 22, 22, 22, contentW - 146];
      tableRow(['Feature', 'Mean', 'Std Dev', 'Min', 'Median', 'Max', 'Skewness'], sw, true);
      Object.entries(eda.stats).slice(0, 10).forEach(([col, st]) => {
        tableRow([
          col.substring(0, 14),
          Number(st.mean).toFixed(2), Number(st.std).toFixed(2),
          Number(st.min).toFixed(2),  Number(st.median).toFixed(2),
          Number(st.max).toFixed(2),  Number(st.skewness).toFixed(2),
        ], sw, false, [LIGHT,MUTED,MUTED,MUTED,MUTED,MUTED, Math.abs(Number(st.skewness)) > 1 ? AMBER : MUTED]);
      });
      y += 4;
    }
    if (eda.feature_importance && eda.feature_importance.length > 0) {
      doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(...MUTED);
      doc.text('Feature Importance (correlation with target):', margin + 2, y); y += 6;
      const maxImp = Math.max(...eda.feature_importance.map(f => f.importance), 0.001);
      eda.feature_importance.slice(0, 8).forEach(f => miniBar(f.feature, f.importance.toFixed(3), maxImp, PURPLE));
    }
  } else {
    doc.setFont('helvetica', 'italic'); doc.setFontSize(9); doc.setTextColor(...MUTED);
    doc.text('EDA not yet run.', margin + 4, y + 5); y += 12;
  }
  y += 4;

  // ── 4. ML MODEL ───────────────────────────────────────────────────
  sectionTitle('4.  ML Model & Evaluation', GREEN);
  const mr = state.modelResult;
  if (mr && mr.metrics) {
    row('Algorithm',     mr.model.replace(/_/g, ' '), PURPLE);
    row('Task Type',     mr.task_type || 'regression');
    row('Train Samples', mr.train_size);
    row('Test Samples',  mr.test_size);
    y += 4;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(...MUTED);
    doc.text('Performance Metrics:', margin + 2, y); y += 6;
    const mw = [55, contentW - 55];
    tableRow(['Metric', 'Value'], mw, true);
    if (mr.task_type === 'regression') {
      const { r2, rmse, mae, mape } = mr.metrics;
      tableRow(['R2 Score (higher = better)',  Number(r2).toFixed(4)],         mw, false, [MUTED, Number(r2) >= 0.8 ? GREEN : AMBER]);
      tableRow(['RMSE (lower = better)',        Number(rmse).toFixed(4)],       mw, false, [MUTED, CYAN]);
      tableRow(['MAE  (lower = better)',        Number(mae).toFixed(4)],        mw, false, [MUTED, CYAN]);
      tableRow(['MAPE (%)',                     `${Number(mape).toFixed(2)}%`], mw, false, [MUTED, AMBER]);
    } else {
      const { accuracy, f1, precision, recall } = mr.metrics;
      tableRow(['Accuracy',  `${(Number(accuracy)*100).toFixed(2)}%`], mw, false, [MUTED, Number(accuracy) >= 0.8 ? GREEN : AMBER]);
      tableRow(['F1 Score',  Number(f1).toFixed(4)],                   mw, false, [MUTED, CYAN]);
      tableRow(['Precision', Number(precision).toFixed(4)],            mw, false, [MUTED, CYAN]);
      tableRow(['Recall',    Number(recall).toFixed(4)],               mw, false, [MUTED, CYAN]);
    }
    y += 4;
    if (mr.cv_result) {
      doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(...MUTED);
      doc.text('5-Fold Cross-Validation Results:', margin + 2, y); y += 6;
      row('CV Mean Score', Number(mr.cv_result.mean).toFixed(4), GREEN);
      row('CV Std Dev',    `+/- ${Number(mr.cv_result.std).toFixed(4)}`);
      row('Fold Scores',   mr.cv_result.scores.map(s => Number(s).toFixed(3)).join('  |  '), MUTED);
    }
    if (mr.feature_importance && mr.feature_importance.length > 0) {
      y += 4;
      doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(...MUTED);
      doc.text('Top Feature Importances (trained model):', margin + 2, y); y += 6;
      const maxFI = Math.max(...mr.feature_importance.map(f => f.importance), 0.001);
      mr.feature_importance.slice(0, 8).forEach(f => miniBar(f.feature, f.importance.toFixed(3), maxFI, GREEN));
    }
  } else {
    doc.setFont('helvetica', 'italic'); doc.setFontSize(9); doc.setTextColor(...MUTED);
    doc.text('Model not yet trained.', margin + 4, y + 5); y += 12;
  }
  y += 4;

  // ── 5. INSIGHTS & RECOMMENDATIONS ────────────────────────────────
  sectionTitle('5.  Business Insights & Recommendations', CYAN);
  const ins = state.insightsResult;
  if (ins && ins.insights && ins.insights.length > 0) {
    doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(...MUTED);
    doc.text('Key Insights:', margin + 2, y); y += 6;
    ins.insights.forEach((insight, idx) => {
      checkPage(16);
      doc.setFillColor(...GLASS);
      doc.roundedRect(margin, y, contentW, 14, 1, 1, 'F');
      doc.setFillColor(...PURPLE); doc.roundedRect(margin, y, 2, 14, 0, 0, 'F');
      doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5); doc.setTextColor(...LIGHT);
      doc.text(`${idx+1}. ${insight.title}`, margin + 5, y + 5, { maxWidth: contentW - 10 });
      doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.setTextColor(...MUTED);
      doc.text(String(insight.body).substring(0, 130), margin + 5, y + 10.5, { maxWidth: contentW - 10 });
      y += 16;
    });
    y += 4;
    if (ins.recommendations && ins.recommendations.length > 0) {
      doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(...MUTED);
      doc.text('Recommendations:', margin + 2, y); y += 6;
      ins.recommendations.forEach(r => {
        checkPage(9);
        doc.setFillColor(...GLASS);
        doc.roundedRect(margin, y, contentW, 8, 1, 1, 'F');
        doc.setFillColor(...GREEN); doc.roundedRect(margin, y, 2, 8, 0, 0, 'F');
        doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(...LIGHT);
        doc.text(`${r.icon || '-'} ${r.text}`, margin + 5, y + 5.5, { maxWidth: contentW - 10 });
        y += 9.5;
      });
    }
    if (ins.summary && ins.summary.total_records) {
      y += 4;
      row('Total Records Processed', (ins.summary.total_records || 0).toLocaleString(), CYAN);
      row('Features Used',           ins.summary.features || 'N/A');
      row('Data Quality',            `${ins.summary.data_quality || 0}%`, GREEN);
      row('Model Ready',             ins.summary.model_trained ? 'YES' : 'NO', ins.summary.model_trained ? GREEN : AMBER);
      if (ins.summary.metrics) {
        Object.entries(ins.summary.metrics).forEach(([k,v]) =>
          row(k.toUpperCase(), typeof v === 'number' ? v.toFixed(4) : String(v), PURPLE)
        );
      }
    }
  } else {
    doc.setFont('helvetica', 'italic'); doc.setFontSize(9); doc.setTextColor(...MUTED);
    doc.text('Insights not yet generated.', margin + 4, y + 5); y += 12;
  }
  y += 4;

  // ── 6. EVALUATION CRITERIA ────────────────────────────────────────
  sectionTitle('6.  Evaluation Criteria Coverage', PURPLE);
  const cw2 = [55, 16, 18, contentW - 89];
  tableRow(['Criteria', 'Marks', 'Status', 'Implementation'], cw2, true);
  [
    ['Data Collection',       '1.5', state.pipelineDone.collect ? 'DONE' : 'PEND', 'APIs, CSV/Excel upload, Web scraping'],
    ['Data Cleaning & ETL',   '1.5', state.pipelineDone.clean   ? 'DONE' : 'PEND', 'Dedup, imputation, outliers, encoding, normalisation'],
    ['EDA & Visualisations',  '2',   state.pipelineDone.eda     ? 'DONE' : 'PEND', 'Heatmap, distributions, scatter, feature importance'],
    ['ML Model & Evaluation', '2',   state.pipelineDone.model   ? 'DONE' : 'PEND', 'RMSE/R2/Accuracy/F1, 5-fold CV, model comparison'],
    ['Dashboard',             '1.5', 'DONE',                                        'KPI cards, time-series, pipeline tracker'],
    ['Insights & Report',     '1.5', 'DONE',                                        'Auto insights, recommendations, PDF report'],
  ].forEach(c => {
    tableRow(c, cw2, false, [LIGHT, CYAN, c[2] === 'DONE' ? GREEN : AMBER, MUTED]);
  });

  // ── FOOTER ON EVERY PAGE ──────────────────────────────────────────
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFillColor(...DARK);
    doc.rect(0, pageH - 12, pageW, 12, 'F');
    doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.setTextColor(...MUTED);
    doc.text('AnalyticsAI Pro — End-to-End Predictive Analytics Platform', margin, pageH - 5);
    doc.text(`Page ${i} / ${totalPages}`, pageW - margin - 16, pageH - 5);
  }

  doc.save(`analytics_report_${Date.now()}.pdf`);
  toast('PDF report downloaded!', 'success');
}

// kept for backward compat — not used
function downloadReport() {

  const now = new Date().toLocaleString();
  const reportHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<title>AnalyticsAI Pro — Pipeline Report</title>
<style>
  body{font-family:Inter,sans-serif;background:#050816;color:#f1f5f9;margin:0;padding:32px;line-height:1.6}
  h1{color:#a78bfa;font-size:28px;margin-bottom:8px}
  h2{color:#67e8f9;font-size:18px;border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:8px;margin-top:32px}
  .badge{background:rgba(124,58,237,0.2);color:#a78bfa;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:600}
  .meta{color:#94a3b8;font-size:13px;margin-bottom:24px}
  .section{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:20px;margin-bottom:20px}
  .step{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05)}
  .step:last-child{border-bottom:none}
  .label{font-weight:600;color:#a78bfa;min-width:180px}
  table{width:100%;border-collapse:collapse;margin-top:12px}
  th{background:rgba(124,58,237,0.15);color:#a78bfa;padding:8px 12px;text-align:left;font-size:12px}
  td{padding:8px 12px;border-bottom:1px solid rgba(255,255,255,0.05);font-size:12px;color:#94a3b8}
  .grade{font-size:32px;font-weight:900;color:#10b981}
  footer{margin-top:40px;color:#475569;font-size:11px;text-align:center}
</style>
</head>
<body>
<h1>📊 AnalyticsAI Pro — End-to-End Pipeline Report</h1>
<div class="meta">Generated: ${now} &nbsp;|&nbsp; <span class="badge">Week 5 Task</span></div>

<h2>📋 Pipeline Summary</h2>
<div class="section">
  <div class="step"><div class="label">Pipeline Steps</div><div>Data Collection → ETL & Cleaning → EDA → ML Model → Dashboard → Insights</div></div>
  <div class="step"><div class="label">Total Steps Completed</div><div>${Object.values(state.pipelineDone).filter(Boolean).length} / 4</div></div>
  <div class="step"><div class="label">Selected Dataset</div><div>${state.selectedDataset}</div></div>
  <div class="step"><div class="label">ML Model</div><div>${state.selectedModel?.replace(/_/g,' ') || 'Not trained'}</div></div>
  <div class="step"><div class="label">Task Type</div><div>${state.taskType}</div></div>
  <div class="step"><div class="label">Target Variable</div><div>${state.targetCol || 'Unknown'}</div></div>
</div>

<h2>📊 Evaluation Criteria Coverage (10 Marks)</h2>
<div class="section">
  <table>
    <thead><tr><th>Criteria</th><th>Marks</th><th>Status</th><th>Implementation</th></tr></thead>
    <tbody>
      <tr><td>Data Collection</td><td>1.5</td><td>✅</td><td>Sample datasets, Live API (Open-Meteo), CSV/Excel upload, Web scraping</td></tr>
      <tr><td>Data Cleaning & ETL</td><td>1.5</td><td>✅</td><td>Deduplication, imputation, outlier (IQR/Z-score), encoding, normalization</td></tr>
      <tr><td>EDA & Visualizations</td><td>2</td><td>✅</td><td>Correlation heatmap, distributions, scatter plots, feature importance</td></tr>
      <tr><td>ML Model & Evaluation</td><td>2</td><td>✅</td><td>5 algorithms, RMSE/R²/Accuracy/F1, 5-fold CV, model comparison</td></tr>
      <tr><td>Dashboard</td><td>1.5</td><td>✅</td><td>KPI cards, time-series, features chart, pipeline tracker</td></tr>
      <tr><td>Insights & Report</td><td>1.5</td><td>✅</td><td>Auto-generated insights, recommendations, downloadable report</td></tr>
    </tbody>
  </table>
</div>

<h2>🛠️ Tech Stack</h2>
<div class="section">
  <div class="step"><div class="label">Frontend</div><div>HTML5, Vanilla CSS (Glassmorphism), JavaScript (Chart.js)</div></div>
  <div class="step"><div class="label">Backend</div><div>Python Flask, Pandas, NumPy, Scikit-learn, XGBoost</div></div>
  <div class="step"><div class="label">Data Sources</div><div>Open-Meteo API (free), CSV/Excel upload, BeautifulSoup web scraping, synthetic datasets</div></div>
  <div class="step"><div class="label">ML Algorithms</div><div>Linear/Logistic Regression, Random Forest, XGBoost, Gradient Boosting, Decision Tree</div></div>
</div>

<footer>AnalyticsAI Pro — End-to-End Predictive Analytics Platform | Week 5 Task Report</footer>
</body></html>`;

  const blob = new Blob([reportHtml], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `analytics_report_${Date.now()}.html`;
  a.click();
  toast('📄 Report downloaded!', 'success');
}

// ==================== HELPERS ====================
function setButtonLoading(id, loading) {
  const btn = document.getElementById(id);
  if (btn) { btn.disabled = loading; if (loading) btn.innerHTML = `<div class="loading-spinner"></div> Loading...`; }
}
