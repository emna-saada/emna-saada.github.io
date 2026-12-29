// All facts come from Emna's CV (Nov 2026) and the READMEs of her GitHub repositories (Dec 2026).
// Reference "role": used = cited / used in the work; background = further reading for the topic.

export const links = {
  email: 'emnasaada171@gmail.com',
  linkedin: 'https://www.linkedin.com/in/emnasaada',
  github: 'https://github.com/emna-saada',
  cv: './Emna_Saada_CV.pdf'
};

export const nav = [
  { id: 'journey', label: 'Journey' },
  { id: 'build', label: 'What I build' },
  { id: 'quest', label: 'Main quest' },
  { id: 'projects', label: 'Projects' },
  { id: 'badges', label: 'Certificates' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' }
];

export const heroStats = [
  { to: 178, label: 'wetland videos analysed' },
  { to: 442, suffix: 'M', label: 'LiDAR points processed' },
  { to: 2239, separator: ',', label: 'papers in my RAG agent' },
  { to: 8, label: 'certificates earned' }
];

export const domains = [
  {
    key: 'cv',
    title: 'Computer vision',
    kicker: 'Seeing wildlife',
    text: 'Detectors and classifiers that find birds in wetland videos, recognise their species and read their behaviour, evaluated without leakage.',
    tags: ['YOLOv9', 'Faster R-CNN', 'EfficientNet', 'PyTorch'],
    stat: { value: '+12.6%', label: 'mAP50-95 over the published baseline (first fold)' }
  },
  {
    key: 'eo',
    title: 'Earth observation',
    kicker: 'Reading the planet',
    text: 'Ten years of a UNESCO wetland mapped from Sentinel-2 and Landsat time series, with trend tests that turn pixels into findings.',
    tags: ['Sentinel-2', 'Landsat', 'Earth Engine', 'U-Net'],
    stat: { value: '−18%', label: 'summer marsh lost in Ichkeul, detected with Mann-Kendall' }
  },
  {
    key: 'lidar',
    title: '3D & LiDAR',
    kicker: 'Rebuilding cities',
    text: 'Hundreds of millions of airborne laser points turned into a validated 3D city model with rooftop solar potential.',
    tags: ['AHN6', 'Numba', 'CityJSON', 'CesiumJS'],
    stat: { value: '5.2 cm', label: 'median roof-height error on 30,598 buildings' }
  },
  {
    key: 'ai',
    title: 'AI agents & data',
    kicker: 'Making research faster',
    text: 'A local agent that reads 2,239 papers, then writes, runs and repairs its own satellite workflows, plus a climate-risk model for banks.',
    tags: ['RAG', 'Local LLMs', 'FastAPI', 'CMIP6'],
    stat: { value: '30/30', label: 'benchmark tasks solved by the GeoRAG agent' }
  }
];

export const wetland = {
  setting: [
    { to: 178, label: 'videos' },
    { to: 13, label: 'bird species' },
    { to: 7, label: 'behaviours' },
    { to: 2, label: 'wetlands · Alicante, Spain' }
  ],
  behaviours: ['alert', 'preening', 'resting', 'flying', 'swimming', 'feeding', 'walking'],
  metrics: [
    { name: 'Precision', ours: 0.872, paper: 0.835 },
    { name: 'Recall', ours: 0.776, paper: 0.759 },
    { name: 'mAP50', ours: 0.833, paper: 0.801 },
    { name: 'mAP50-95', ours: 0.626, paper: 0.556 }
  ],
  protocol: [
    { t: 'Video-grouped cross-validation', d: 'All frames of a video stay on the same side of every split.' },
    { t: 'Locked test fold', d: 'Held-out videos are protected by an assertion: the code refuses to run if they leak.' },
    { t: 'Two-phase protocol', d: 'Tune on train/validation videos, then evaluate once per seed on the held-out videos.' },
    { t: 'McNemar + Holm-Bonferroni', d: 'Paired tests with multiple-comparison correction behind every "best model" claim.' }
  ],
  classification: [
    { label: 'Species · EfficientNet-B0 + logistic regression', value: 96.95, note: 'macro-F1 0.960', tone: 'lagoon' },
    { label: 'Behaviour · paper video models', value: 56, from: 49, note: '49–56%', tone: 'muted' },
    { label: 'Behaviour · ours, 4-frame pooling', value: 43.4, note: '7 classes', tone: 'coral' },
    { label: 'Behaviour · paper S3D baseline', value: 29, note: 'baseline', tone: 'muted' }
  ],
  engineering: [
    'Configuration-driven, resumable pipeline',
    'Cached frozen embeddings',
    'Warm-up + cosine learning rate',
    'Letterbox resizing',
    'CSV result tables',
    'Faster R-CNN also tested',
    'Dataset issues documented'
  ]
};

export const projects = [
  {
    id: 'wetlandbirds',
    num: '01',
    kicker: 'Research internship · MSE × Efrei · Jul – Aug 2026',
    title: 'Visual WetlandBirds',
    subtitle: 'Bird detection, species and behaviour recognition in wetland videos',
    challenge:
      'Reproduce, then beat, the baselines of a 2025 Scientific Data benchmark: 178 videos from La Mata and El Hondo, 13 species, 7 behaviours.',
    solution:
      'YOLOv9 detection with the paper’s frame sampling, EfficientNet-B0 embeddings for species, 4-frame pooling for behaviour, inside a leakage-free, statistically tested protocol.',
    pipeline: ['Video', 'Frame sampling', 'YOLOv9', 'Crops', 'EfficientNet-B0', 'Species / behaviour', 'McNemar tests'],
    stack: ['Python', 'PyTorch', 'Ultralytics', 'scikit-learn', 'RTX 4060'],
    team: 'Supervisors: Dr. Ali Ben Abbes (MSE), Dr. Faten Chakchouk (Efrei Research Lab) · team of two, with Souha Hamdani',
    deep: {
      how: [
        'Detection: yolov9c, COCO-pretrained (Ultralytics), trained with the paper’s frame sampling. About 31 h per fold on an RTX 4060 laptop GPU.',
        'Result on the first completed tuning fold: precision 0.872, recall 0.776, mAP50 0.833, mAP50-95 0.626, against 0.835 / 0.759 / 0.801 / 0.556 for the paper. Multi-seed evaluation on the official test videos is the next step.',
        'I first compared 4 CNNs with stratified 5-fold cross-validation. Auditing my own pipeline revealed crop-level leakage between frames of the same video, so I rebuilt it around video-grouped folds and a locked test fold.',
        'Species: 96.95% accuracy (macro-F1 0.960) with frozen EfficientNet-B0 embeddings and logistic regression. Behaviour: 43.4% over 7 classes, above the S3D baseline (29%), below the paper’s video models (49–56%), which points to temporal models and tracking.'
      ],
      links: [
        { label: 'Code on GitHub', href: 'https://github.com/emna-saada/wetlandbirds-internship', kind: 'code' }
      ],
      refs: [
        { t: 'Rodriguez-Juan et al. (2025). Visual WetlandBirds. Scientific Data 12:1200', href: 'https://www.nature.com/search?q=Visual%20WetlandBirds&journal=sdata', role: 'benchmark followed' },
        { t: 'Wang, Yeh & Liao (2024). YOLOv9: Learning What You Want to Learn Using Programmable Gradient Information', href: 'https://arxiv.org/abs/2402.13616', role: 'used' },
        { t: 'Ultralytics YOLO documentation', href: 'https://docs.ultralytics.com', role: 'used' },
        { t: 'Tan & Le (2019). EfficientNet: Rethinking Model Scaling for CNNs', href: 'https://arxiv.org/abs/1905.11946', role: 'used' },
        { t: 'Ren et al. (2015). Faster R-CNN', href: 'https://arxiv.org/abs/1506.01497', role: 'used' },
        { t: 'Xie et al. (2018). Rethinking Spatiotemporal Feature Learning (S3D)', href: 'https://arxiv.org/abs/1712.04851', role: 'paper baseline' },
        { t: 'scikit-learn GroupKFold', href: 'https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html', role: 'used' },
        { t: 'McNemar’s test', href: 'https://en.wikipedia.org/wiki/McNemar%27s_test', role: 'used' },
        { t: 'Holm–Bonferroni method', href: 'https://en.wikipedia.org/wiki/Holm%E2%80%93Bonferroni_method', role: 'used' }
      ]
    }
  },
  {
    id: 'ichkeul',
    num: '02',
    kicker: 'Personal project · 2026',
    title: 'Ichkeul Habitat Time Machine',
    subtitle: 'Ten years of a UNESCO wetland, seen from orbit',
    challenge:
      'Ichkeul is a UNESCO wetland and a key stop for migratory waterbirds. How have its habitats changed, and what drives the water?',
    solution:
      '20 seasonal Sentinel-2 composites with 8-class weak labels; Random Forest, U-Net and AlphaEarth embeddings compared on a spatial-block split; trend tests and a Landsat cross-check back to 1984.',
    pipeline: ['Sentinel-2', 'Seasonal composites', 'Weak labels', 'RF / U-Net / AlphaEarth', 'Trend tests', 'Web atlas'],
    stack: ['Google Earth Engine', 'PyTorch', 'Sentinel-2', 'Landsat', 'rasterio'],
    results: [
      { v: '0.605', l: 'mIoU, AlphaEarth embeddings' },
      { v: '−18%', l: 'summer marsh (Mann-Kendall, Sen)' },
      { v: 'R² 0.91', l: 'open water explained by season + rainfall' },
      { v: 'r = 0.99', l: 'agreement with Landsat 1984–2021' }
    ],
    deep: {
      how: [
        '20 seasonal Sentinel-2 composites over ten years, labelled with 8 weak habitat classes.',
        'Models compared on a spatial-block split (no neighbouring pixels across train and test): Random Forest 0.514, U-Net ResNet-34 0.573, AlphaEarth embeddings 0.605 mIoU.',
        'Mann-Kendall test and Sen’s slope reveal an 18% loss of summer marsh; season and rainfall explain R² 0.91 of open-water area.',
        'The series is validated against Landsat 1984–2021 (r = 0.99) and published as an interactive web atlas.'
      ],
      links: [
        { label: 'Interactive atlas', href: 'https://emna-saada.github.io/ichkeul-habitat-time-machine', kind: 'live' },
        { label: 'Code on GitHub', href: 'https://github.com/emna-saada/ichkeul-habitat-time-machine', kind: 'code' }
      ],
      refs: [
        { t: 'UNESCO World Heritage: Ichkeul National Park', href: 'https://whc.unesco.org/en/list/8', role: 'site' },
        { t: 'Copernicus Sentinel-2 mission (ESA)', href: 'https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-2', role: 'data' },
        { t: 'Google Satellite Embedding (AlphaEarth) dataset', href: 'https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_SATELLITE_EMBEDDING_V1_ANNUAL', role: 'used' },
        { t: 'Ronneberger et al. (2015). U-Net', href: 'https://arxiv.org/abs/1505.04597', role: 'used' },
        { t: 'He et al. (2015). Deep Residual Learning (ResNet)', href: 'https://arxiv.org/abs/1512.03385', role: 'used' },
        { t: 'Mann–Kendall trend test', href: 'https://en.wikipedia.org/wiki/Kendall_rank_correlation_coefficient#Mann%E2%80%93Kendall_test', role: 'used' },
        { t: 'Theil–Sen (Sen’s slope) estimator', href: 'https://en.wikipedia.org/wiki/Theil%E2%80%93Sen_estimator', role: 'used' }
      ]
    }
  },
  {
    id: 'delft',
    num: '03',
    kicker: 'Personal project · 2026',
    title: 'LiDAR Energy Twin of Delft',
    subtitle: 'From point cloud to prosumer',
    challenge:
      'How much solar power could Delft’s roofs produce, what do heritage rules allow, and what happens when Dutch net metering ends on 1 January 2027?',
    solution:
      '442 million AHN6 points reconstructed into roof planes per building, a shadow-aware solar model per 0.5 m roof cell, heritage filters and household economics, published as a 3D web twin.',
    pipeline: ['AHN6 LiDAR', 'DSM / DTM', 'Roof planes (Numba)', 'Shadow + sun model', 'PV economics', 'CesiumJS twin'],
    stack: ['Python', 'Numba', 'CityJSON', 'CesiumJS', 'MapLibre'],
    results: [
      { v: '31,400', l: 'buildings reconstructed' },
      { v: '99.3%', l: 'roof planes matched to national 3D data' },
      { v: '18.5 GWh', l: 'solar potential, historic centre' },
      { v: '94%', l: 'recall, change detection AHN5 → AHN6' }
    ],
    deep: {
      how: [
        '442 million AHN6 points over 14 tiles → DSM, DTM and vegetation rasters → roof planes per BAG building with Numba region growing (31,400 buildings).',
        'Per 0.5 m roof cell: a 72-direction horizon scan over 200 m, a sun map from the PVGIS-SARAH3 typical year, Hay–Davies sky model, trees with seasonal transmissivity.',
        'Validation: 99.3% of roof planes ≥ 10 m² matched, 5.2 cm median height error, irradiance bias −1.2% against PVGIS.',
        'The historic centre could produce 18.5 GWh a year; when net metering ends, panels on its homes lose 34% of their annual value, 15% with a 5 kWh battery.'
      ],
      links: [
        { label: '3D web twin', href: 'https://emna-saada.github.io/delft-energy-twin/', kind: 'live' },
        { label: 'Code on GitHub', href: 'https://github.com/emna-saada/delft-energy-twin', kind: 'code' }
      ],
      refs: [
        { t: 'AHN: Actueel Hoogtebestand Nederland (Dutch national LiDAR)', href: 'https://www.ahn.nl', role: 'data' },
        { t: 'PVGIS (EU Joint Research Centre)', href: 'https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis_en', role: 'validation' },
        { t: 'Zhou et al. (2022). Solar RRL 6, 2100478', href: 'https://onlinelibrary.wiley.com/action/doSearch?AllField=Zhou+2022+Solar+RRL+2100478', role: 'validation' },
        { t: 'CityJSON 2.0 specification', href: 'https://www.cityjson.org', role: 'used' },
        { t: 'CesiumJS', href: 'https://cesium.com/platform/cesiumjs/', role: 'used' },
        { t: 'Numba', href: 'https://numba.pydata.org', role: 'used' }
      ]
    }
  },
  {
    id: 'georag',
    num: '04',
    kicker: 'Personal project · 2026',
    title: 'GeoRAG Copilot',
    subtitle: 'A local AI agent for geospatial research',
    challenge:
      'Research questions in remote sensing need both the literature and working code. Could a fully local agent do both, and prove its answers?',
    solution:
      'Hybrid retrieval (BM25 + Qwen3 embeddings) over 2,239 papers with a 181-term knowledge graph; an agent that writes, runs and self-repairs Sentinel-2 workflows in a sandbox.',
    pipeline: ['Question', 'BM25 + Qwen3', 'Knowledge graph', 'Agent writes code', 'Sandbox run', 'Self-repair', 'Answer'],
    stack: ['Python', 'Local LLMs', 'RAG', 'FastAPI', 'CI'],
    results: [
      { v: '2,239', l: 'papers indexed' },
      { v: '181', l: 'knowledge-graph terms' },
      { v: '30/30', l: 'benchmark tasks' },
      { v: 'IoU 0.966', l: 'vs JRC Global Surface Water' }
    ],
    deep: {
      how: [
        'Hybrid retrieval combines keyword search (BM25) and dense Qwen3 embeddings over 2,239 papers, linked by a 181-term knowledge graph.',
        'The agent writes Sentinel-2 workflows, runs them in a sandbox, reads the errors and repairs its own code.',
        'It solves 30/30 benchmark tasks; its water maps reach IoU 0.966 against the JRC Global Surface Water reference. Tests and CI included.'
      ],
      links: [
        { label: 'Project site', href: 'https://emna-saada.github.io/GeoRAG', kind: 'live' },
        { label: 'Code on GitHub', href: 'https://github.com/emna-saada/GeoRAG', kind: 'code' }
      ],
      refs: [
        { t: 'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP', href: 'https://arxiv.org/abs/2005.11401', role: 'background' },
        { t: 'Okapi BM25', href: 'https://en.wikipedia.org/wiki/Okapi_BM25', role: 'used' },
        { t: 'Qwen models on Hugging Face', href: 'https://huggingface.co/Qwen', role: 'used' },
        { t: 'JRC Global Surface Water', href: 'https://global-surface-water.appspot.com', role: 'validation' },
        { t: 'FastAPI', href: 'https://fastapi.tiangolo.com', role: 'used' }
      ]
    }
  }
  ,{
    id: 'flood',
    num: '05',
    kicker: 'Team project · GIS × hydraulics · 2026',
    title: 'Flood Mapping of Jendouba',
    subtitle: 'The Medjerda floodplain, simulated cell by cell',
    challenge:
      'The Medjerda valley between Bou Salem and Ghardimaou floods badly. Where does the water go at a 4,500 m³/s peak, and what does it reach?',
    solution:
      'Cleaned and reprojected the raw layers in QGIS, mapped the HEC-RAS 2D results, weighted hazard factors with AHP and served it all on a 2D map and a 3D globe backed by PostgreSQL.',
    pipeline: ['Raw layers', 'QGIS / ArcGIS', 'EPSG:22332 → 4326', 'HEC-RAS 2D', 'Depth rasters', 'AHP + exposure', 'Leaflet · Cesium'],
    stack: ['QGIS', 'ArcGIS', 'HEC-RAS 7', 'Flask', 'PostgreSQL', 'Leaflet', 'CesiumJS'],
    team: 'Team of five, supervised by Prof. Ahmed Ezzine · my part: GIS processing, thematic mapping, results and report',
    results: [
      { v: '178,902', l: 'mesh cells at 100 m' },
      { v: '4,500 m³/s', l: 'design peak, hour 10' },
      { v: '22.4 km²', l: 'flooded at the peak' },
      { v: '76%', l: 'of it deeper than 1 m' }
    ],
    deep: {
      how: [
        'My part with two teammates: cleaning and reprojecting the course data (DEM, land cover, lithology, hydrography, localities, dams) from Carthage / UTM 32N to WGS 84 in QGIS, then thematic mapping and the results and report.',
        'A teammate built the HEC-RAS 7.0.2 model: a 100 m 2D mesh of 178,902 cells, an upstream flow hydrograph peaking at 4,500 m³/s and a normal-depth exit, solved in 2D unsteady mode.',
        'From the maximum-depth raster: 22.38 km² flooded, 89% of it deeper than 0.5 m, 76% deeper than 1 m and 54% deeper than 2 m, crossed with land cover, lithology, settlements and dams.',
        'The platform (Flask, PostgreSQL, Leaflet 2D, CesiumJS 3D) lets you click any cell to read its depth, and replays the flood as a stage-based reconstruction of the maximum depth.'
      ],
      links: [{ label: 'Code on GitHub', href: 'https://github.com/emna-saada/FloodMapping', kind: 'code' }],
      refs: [
        { t: 'HEC-RAS (US Army Corps of Engineers)', href: 'https://www.hec.usace.army.mil/software/hec-ras/', role: 'used' },
        { t: 'Saaty (1980). The Analytic Hierarchy Process', href: 'https://en.wikipedia.org/wiki/Analytic_hierarchy_process', role: 'used' },
        { t: 'QGIS', href: 'https://qgis.org', role: 'used' },
        { t: 'Leaflet', href: 'https://leafletjs.com', role: 'used' },
        { t: 'CesiumJS', href: 'https://cesium.com/platform/cesiumjs/', role: 'used' }
      ]
    }
  }
];

export const moreProjects = [
  {
    id: 'climarisk',
    cat: 'data',
    tag: 'Climate · Finance',
    title: 'ClimaRisk Tunisia',
    text: 'Heat, drought, flood and wildfire scores for 2,000 synthetic loans in 24 governorates from 5 CMIP6 models, translated into PD, LGD and expected-loss adjustments.',
    bullets: ['Tested Python package', 'Results website'],
    stack: 'Python · CMIP6 · NGFS · WRI Aqueduct · Streamlit',
    links: [
      { label: 'Site', href: 'https://emna-saada.github.io/climarisk-tunisia' },
      { label: 'Code', href: 'https://github.com/emna-saada/climarisk-tunisia' }
    ],
    refs: [
      { t: 'CMIP6', href: 'https://pcmdi.llnl.gov/CMIP6/' },
      { t: 'NGFS scenarios', href: 'https://www.ngfs.net/ngfs-scenarios-portal/' },
      { t: 'WRI Aqueduct', href: 'https://www.wri.org/aqueduct' }
    ]
  },
  {
    id: 'federated',
    cat: 'ai',
    tag: 'Capstone · MSE × Efrei · 17/20',
    title: 'Federated learning at the edge',
    text: 'Bird species on 5 cameras that never share their footage. A metadata adapter (place and month) plus a personal head per client lifted the global model from 49.0% (local-only) to 80.1%, macro-F1 72.9%. With Souha Hamdani, co-supervised by Efrei Paris.',
    bullets: ['49.0% → 80.1% global accuracy', 'Graded 17/20'],
    stack: 'PyTorch · EfficientNet-B0 · FedAvg · 2025 – 2026',
    links: [{ label: 'Code', href: 'https://github.com/emna-saada/Capstone-BirdSat' }],
    refs: [
      { t: 'McMahan et al. (2017), FedAvg', href: 'https://arxiv.org/abs/1602.05629' },
      { t: 'Sastry et al. (2024). BirdSAT, WACV', href: 'https://scholar.google.com/scholar?q=BirdSAT+Cross-View+Contrastive+Masked+Autoencoders' }
    ]
  },
  {
    id: 'pwn',
    cat: 'data',
    tag: 'Internship · 2025',
    title: '44 million health records',
    text: 'Cleaned and matched 44 million records (2.8 GB) with regex and Levenshtein distance, then built Kibana (ELK) dashboards for a Ministry of Health programme.',
    bullets: ['Fuzzy record linkage', 'ELK dashboards'],
    stack: 'Python · regex · Levenshtein · Elasticsearch · Kibana',
    links: [],
    refs: [{ t: 'Levenshtein distance', href: 'https://en.wikipedia.org/wiki/Levenshtein_distance' }]
  },
  {
    id: 'species',
    cat: 'cv',
    tag: 'Internship module',
    title: 'Species recognition',
    text: 'Frozen EfficientNet-B0 embeddings plus logistic regression on annotated crops: 96.95% accuracy and macro-F1 0.960 over 13 wetland bird species.',
    bullets: ['Cached embeddings', 'Grouped evaluation'],
    stack: 'PyTorch · EfficientNet · scikit-learn',
    links: [{ label: 'Code', href: 'https://github.com/emna-saada/wetlandbirds-internship' }],
    refs: [{ t: 'EfficientNet (Tan & Le, 2019)', href: 'https://arxiv.org/abs/1905.11946' }]
  },
  {
    id: 'change',
    cat: 'eo',
    tag: '3D change detection',
    title: 'Delft, 2023 → 2026',
    text: 'Compared two LiDAR epochs (AHN5 → AHN6) to find new, raised, lowered and demolished buildings and rooftop PV installed since 2023: 94% recall on new buildings.',
    bullets: ['96.5% of new buildings confirmed by BAG year', 'Rooftop PV detection'],
    stack: 'AHN5 · AHN6 · Python',
    links: [{ label: 'Code', href: 'https://github.com/emna-saada/delft-energy-twin' }],
    refs: [{ t: 'AHN', href: 'https://www.ahn.nl' }]
  },
  {
    id: 'cnn',
    cat: 'cv',
    tag: 'Evaluation study',
    title: 'Four CNNs, one honest test',
    text: 'An independent benchmark of the dataset: four frozen CNNs with 5-fold CV and McNemar tests. The top three are a statistical tie (DenseNet121 91.9%, MobileNetV2 91.7%, EfficientNet-B0 90.3%), and a fresh sample flipped the ranking.',
    bullets: ['95% confidence intervals', 'Holm-Bonferroni corrected tests'],
    stack: 'PyTorch · Faster R-CNN · scikit-learn · pytest',
    links: [{ label: 'Code', href: 'https://github.com/emna-saada/wetlandbirds-benchmark' }],
    refs: [{ t: 'Data leakage in ML', href: 'https://en.wikipedia.org/wiki/Leakage_(machine_learning)' }]
  },
  {
    id: 'mobileplan',
    cat: 'data',
    tag: 'Capstone · 2024 – 2025',
    title: 'Mobile plan recommender',
    text: 'Survey answers from 5,112 people in Tunisia grouped into 4 profiles with K-Means, a tuned XGBoost explained with SHAP, Power BI dashboards and a web form that returns a profile and an offer.',
    bullets: ['4 customer profiles', 'Power BI + web form'],
    stack: 'Python · K-Means · XGBoost · SHAP · Power BI',
    links: [{ label: 'Code', href: 'https://github.com/emna-saada/Capstone-MobilePlanRecommendation' }],
    refs: [
      { t: 'scikit-learn K-Means', href: 'https://scikit-learn.org/stable/modules/clustering.html#k-means' },
      { t: 'SHAP', href: 'https://shap.readthedocs.io' }
    ]
  },
  {
    id: 'telematics',
    cat: 'web',
    tag: 'Stochastic processes',
    title: 'Telematics server simulator',
    text: 'A loss system with N channels and no queue: calls arrive at random, and the dashboard shows blocking probability, channel use and convergence as you move the sliders.',
    bullets: ['Live scenario controls', 'Blocking vs traffic intensity'],
    stack: 'JavaScript · Chart.js',
    links: [{ label: 'Code', href: 'https://github.com/emna-saada/Multi-Channel-Telematics-Server' }],
    refs: [{ t: 'Erlang B formula', href: 'https://en.wikipedia.org/wiki/Erlang_(unit)#Erlang_B_formula' }]
  },
  {
    id: 'sabkha',
    cat: 'web',
    tag: 'UI / UX prototype',
    title: 'Sebkha Watch',
    text: 'A map-first platform to watch Tunisian sabkhats: status pins, a citizen report form and an alerts dashboard for researchers, volunteers and municipalities.',
    bullets: ['Map-first design', 'Citizen reporting'],
    stack: 'HTML · CSS · JavaScript',
    links: [{ label: 'Code', href: 'https://github.com/emna-saada/SabkhaWatch' }],
    refs: [{ t: 'Ramsar sites of Tunisia', href: 'https://rsis.ramsar.org' }]
  },
  {
    id: 'press',
    cat: 'web',
    tag: 'MSE Press Club',
    title: 'Sponsorship site',
    text: 'A one-page animated proposal from the MSE Press Club inviting a venue to sponsor the club’s first podcast season, with counters, a run-of-show and a gallery.',
    bullets: ['No build step', 'Animated one-pager'],
    stack: 'HTML · CSS · JavaScript',
    links: [{ label: 'Code', href: 'https://github.com/emna-saada/sponsorship' }],
    refs: []
  }
];

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'cv', label: 'Computer vision' },
  { id: 'eo', label: 'Earth observation' },
  { id: 'data', label: 'Data & climate' },
  { id: 'ai', label: 'Distributed AI' },
  { id: 'web', label: 'Web & dashboards' }
];

export const experience = [
  {
    when: 'Jul — Aug 2026',
    where: 'Manouba · with Efrei, Paris',
    role: 'Research Intern',
    org: 'Wildlife Monitoring & Computer Vision, MSE × Efrei',
    text: 'Reproduced and beat the Visual WetlandBirds baselines; redesigned the evaluation after finding leakage in my own pipeline.',
    tags: ['YOLOv9', 'Grouped CV', 'McNemar', 'PyTorch']
  },
  {
    when: 'Jul — Aug 2025',
    where: 'Tunisia',
    role: 'Data Analysis Intern',
    org: 'Pwn & Patch',
    text: 'Cleaned and matched 44 million records (2.8 GB); Kibana dashboards for a Ministry of Health programme.',
    tags: ['Regex', 'Levenshtein', 'ELK']
  },
  {
    when: 'Summer 2024',
    where: 'India',
    role: 'Summer Intern',
    org: 'Trimbak Infotech',
    text: 'My first international professional experience, with an Indian company, the same summer I earned four NVIDIA Deep Learning Institute certificates.',
    tags: ['International', 'Professional English']
  },
  {
    when: '2023 — 2025',
    where: 'Manouba',
    role: 'Co-founder, Vice-Chair & Chair',
    org: 'IEEE MSE Student Branch',
    text: 'Co-founded the IEEE Student Branch at MSE, served as both Vice-Chair and Chair, and represented the branch at the TSYP congress.',
    tags: ['Leadership', 'Community', 'Public speaking']
  }
];

export const skills = [
  { group: 'Computer vision', items: ['YOLOv9 (Ultralytics)', 'Faster R-CNN', 'EfficientNet', 'ResNet', 'U-Net', 'Transfer learning', 'Video frame sampling', 'mAP50 / mAP50-95'] },
  { group: 'Evaluation & statistics', items: ['Grouped k-fold', 'Locked test sets', 'McNemar', 'Holm-Bonferroni', 'Macro-F1', 'Spatial-block validation', 'Mann-Kendall · Sen'] },
  { group: 'Programming', items: ['Python', 'PyTorch', 'scikit-learn', 'NumPy', 'pandas', 'SHAP', 'Git', 'Unit tests + CI', 'FastAPI', 'SQL'] },
  { group: 'Earth observation', items: ['Sentinel-2', 'Landsat', 'Google Earth Engine', 'AlphaEarth', 'Airborne LiDAR', 'rasterio', 'GeoPandas', 'QGIS'] },
  { group: 'People skills', items: ['Team leadership', 'Coordinating volunteers', 'Public speaking', 'Live event moderation', 'Citizen-debate facilitation', 'Technical writing (EN · FR)', 'EN–AR–FR translation', 'Project management'] }
];

export const method = [
  { n: '01', t: 'Reproduce', d: 'Rebuild the published baseline before claiming anything.' },
  { n: '02', t: 'Audit', d: 'Hunt for leakage in my own pipeline, not just others’.' },
  { n: '03', t: 'Improve', d: 'Change one thing at a time, with configs and cached runs.' },
  { n: '04', t: 'Prove', d: 'Locked test sets and paired statistical tests.' }
];

export const education = [
  {
    when: '2022 — 2027',
    title: 'Engineering Degree in Geoinformatics',
    org: 'Manouba School of Engineering (MSE), University of Manouba',
    note: 'Final year · taught in English · 2-year integrated preparatory cycle · cumulative average 14.20/20 (Bien) · capstone 17/20'
  }
];

export const coursework = ['Machine learning', 'Artificial intelligence', 'Image processing', 'Stochastic image modelling', '3D imagery', 'Information fusion', 'Data mining', 'Probability & statistics'];

export const topGrades = [
  { c: 'Capstone project', g: '17' },
  { c: 'Software engineering', g: '17.11' },
  { c: 'GIS programming', g: '16.40' },
  { c: 'Remote sensing', g: '16.35' },
  { c: 'Image processing', g: '16.00' }
];

export const awards = [
  { t: 'Winner, TCB SCALE', d: '1 of 6 winning teams among 200 · 10,000 TND funding · 2025' },
  { t: 'IEEE MSE Student Branch', d: 'Co-founder, then Vice-Chair and Chair · 2023 – 2025' },
  { t: 'TSYP congress', d: 'Represented our IEEE Student Branch at the national congress' },
  { t: 'Translator & moderator', d: 'Freelance EN · AR · FR translator; moderated an international event with live interviews' }
];

export const languages = [
  { l: 'Arabic', lv: 'Native', p: 100 },
  { l: 'English', lv: 'C2', p: 96, note: '3 years at Bourguiba School' },
  { l: 'French', lv: 'C1', p: 86 },
  { l: 'German', lv: 'studied', p: null, note: '2 years at Bourguiba School' }
];

export const achievements = {
  start: { t: 'New game', d: 'You started Emna’s story' },
  build: { t: 'Four worlds unlocked', d: 'Vision, orbit, cities, agents' },
  baseline: { t: 'Baseline beaten', d: '+12.6% mAP50-95 on the first fold' },
  leak: { t: 'Boss defeated: data leakage', d: 'Video-grouped split engaged' },
  orbit: { t: 'Ten years from orbit', d: '20 seasonal composites scanned' },
  city: { t: '442 million points tamed', d: 'Delft rebuilt in 3D' },
  flood: { t: 'Peak flow reached', d: '4,500 m³/s through the Medjerda' },
  curious: { t: 'Curious mind', d: 'You opened a deep dive' },
  journey: { t: 'The tour begins', d: 'From high school clubs to research labs' },
  badges: { t: 'Badge collector', d: '8 certificates on the wall' },
  final: { t: 'Final level reached', d: 'Next quest: PFE, Feb 2027' }
};

// ---------------------------------------------------------------------------
// The tour: how Emna built herself, from high school to research
// gains feed the skill meters in the Journey section
// ---------------------------------------------------------------------------
export const meters = [
  { key: 'social', label: 'Social', color: '#ff4f7b' },
  { key: 'lang', label: 'Languages', color: '#ffb020' },
  { key: 'lead', label: 'Leadership', color: '#2251ff' },
  { key: 'tech', label: 'Tech & research', color: '#19d3c5' }
];

export const phases = {
  school: { label: 'High school', sub: 'Finding my voice', color: '#ffb020' },
  uni: { label: 'University', sub: 'Building teams', color: '#2251ff' },
  global: { label: 'Going global', sub: 'Skills without borders', color: '#ff4f7b' },
  research: { label: 'Research', sub: 'Asking real questions', color: '#19d3c5' }
};

export const journey = [
  {
    phase: 'school', when: 'High school · 3 years', icon: 'speech',
    title: 'English at Bourguiba School',
    text: 'Three years of English courses alongside high school. Today it is the language I research, write and present in, at C2.',
    gains: { lang: 3 }, gain: '+ English'
  },
  {
    phase: 'school', when: 'High school · 2 years', icon: 'globe',
    title: 'German at Bourguiba School',
    text: 'Two more years for German, because curiosity does not stop at one language.',
    gains: { lang: 2 }, gain: '+ German'
  },
  {
    phase: 'school', when: 'High school', icon: 'people',
    title: 'Secretary of my hometown youth club',
    text: 'My first role with responsibility: helping run the youth club of my hometown and the activities it offered young people.',
    gains: { social: 3, lead: 2 }, gain: '+ Organisation'
  },
  {
    phase: 'school', when: 'High school', icon: 'spark',
    title: 'Spark club, funded by BIAT',
    text: 'Member of Spark, a club backed by BIAT: teamwork and initiative outside the classroom.',
    gains: { social: 2, lead: 1 }, gain: '+ Teamwork'
  },
  {
    phase: 'school', when: '2020', icon: 'mic',
    title: 'Citizen-debate facilitator · GIZ',
    text: 'Facilitated and documented a citizens’ group at the 1st Tunisian Citizen Debate on the Future of Digital, part of a global dialogue in 70+ countries for UN75 that fed into the Internet Governance Forum 2020.',
    gains: { social: 3, lead: 2, lang: 1 }, gain: '+ Facilitation',
    cert: './certificates/giz-citizen-debate-2020.jpg'
  },
  {
    phase: 'uni', when: '2022', icon: 'school',
    title: 'Manouba School of Engineering',
    text: 'A two-year integrated preparatory cycle, then geoinformatics engineering taught in English: machine learning, image processing, 3D imagery.',
    gains: { tech: 3 }, gain: '+ Engineering'
  },
  {
    phase: 'uni', when: '2023 — 2025', icon: 'ieee',
    title: 'Co-founded IEEE MSE Student Branch',
    text: 'Co-founded our school’s IEEE Student Branch, then served as Vice-Chair and Chair: recruiting, coordinating volunteers, running events.',
    gains: { lead: 4, social: 3 }, gain: '+ Leadership'
  },
  {
    phase: 'uni', when: 'IEEE years', icon: 'flag',
    title: 'TSYP congress',
    text: 'Represented our branch at TSYP, the national congress of IEEE students and young professionals in Tunisia.',
    gains: { social: 2, lead: 1 }, gain: '+ Network'
  },
  {
    phase: 'global', when: 'Summer 2024', icon: 'plane',
    title: 'Internship with an Indian company',
    text: 'A summer internship with Trimbak Infotech, India: my first international professional experience.',
    gains: { tech: 2, lang: 1, social: 1 }, gain: '+ International'
  },
  {
    phase: 'global', when: 'Jan — Jul 2024', icon: 'chip',
    title: '5 NVIDIA Deep Learning Institute certificates',
    text: 'Deep learning, transformers for NLP, accelerated computing with CUDA Python and AI for predictive maintenance.',
    gains: { tech: 4 }, gain: '+ Deep learning'
  },
  {
    phase: 'global', when: 'Dec 2024 — Feb 2025', icon: 'board',
    title: 'Google project management',
    text: 'Foundations of Project Management and Project Initiation, via Coursera: structure for the teams I was already leading.',
    gains: { lead: 2 }, gain: '+ Project management'
  },
  {
    phase: 'global', when: '2025', icon: 'trophy',
    title: 'TCB SCALE winner',
    text: '1 of 6 winning teams among 200 in an entrepreneurship programme, with 10,000 TND of funding.',
    gains: { lead: 2, social: 1 }, gain: '+ Entrepreneurship'
  },
  {
    phase: 'global', when: 'Along the way', icon: 'mic',
    title: 'Translator and live moderator',
    text: 'Freelance English–Arabic–French translator; moderated an international event, including live interviews.',
    gains: { lang: 3, social: 2 }, gain: '+ Public speaking'
  },
  {
    phase: 'research', when: '2025 — 2026', icon: 'lab',
    title: 'Research with Efrei Paris',
    text: 'A federated-learning capstone graded 17/20, then a research internship that beat a Nature benchmark baseline on bird detection.',
    gains: { tech: 5, lead: 1 }, gain: '+ Research'
  },
  {
    phase: 'research', when: 'Feb 2027', icon: 'target',
    title: 'Next: my PFE',
    text: 'Six months on bird detection, tracking and behaviour recognition. Everything above comes with me.',
    gains: {}, gain: 'Ready', next: true
  }
];

export const badges = [
  { issuer: 'NVIDIA DLI', kind: 'nvidia', title: 'Getting Started with Deep Learning', date: 'Jan 2024', href: './certificates/nvidia-getting-started-deep-learning.pdf' },
  { issuer: 'NVIDIA DLI', kind: 'nvidia', title: 'Building Transformer-Based NLP Applications', date: 'Jun 2024', href: './certificates/nvidia-transformer-nlp.pdf' },
  { issuer: 'NVIDIA DLI', kind: 'nvidia', title: 'Fundamentals of Deep Learning', date: 'Jun 2024', href: './certificates/nvidia-fundamentals-deep-learning.pdf' },
  { issuer: 'NVIDIA DLI', kind: 'nvidia', title: 'Applications of AI for Predictive Maintenance', date: 'Jun 2024', href: './certificates/nvidia-predictive-maintenance.pdf' },
  { issuer: 'NVIDIA DLI', kind: 'nvidia', title: 'Fundamentals of Accelerated Computing with CUDA Python', date: 'Jul 2024', href: './certificates/nvidia-cuda-python.pdf' },
  { issuer: 'Google · Coursera', kind: 'google', title: 'Foundations of Project Management', date: 'Dec 2024', href: 'https://coursera.org/verify/CYXGEDM6JKPW' },
  { issuer: 'Google · Coursera', kind: 'google', title: 'Project Initiation: Starting a Successful Project', date: 'Feb 2025', href: 'https://coursera.org/verify/R5M9T5D3YZ6D' },
  { issuer: 'GIZ · Missions Publiques', kind: 'giz', title: 'Facilitator, Tunisian Citizen Debate on the Future of Digital', date: '2020', href: './certificates/giz-citizen-debate-2020.jpg' }
];
