// SwapMotion Studio — Open-Source Mobile Face Swap & Motion Control PWA
// Powered by Google MediaPipe Tasks Vision (Apache 2.0), Gradio Client,
// Wan 2.2 Animate (Apache 2.0), and LivePortrait (MIT).

const I18N = {
  ml: {
    statusReady: 'ഓഫ്‌ലൈൻ തയ്യാർ',
    statusLoading: 'AI ലോഡ് ചെയ്യുന്നു...',
    statusLive: 'ലൈവ് പ്രവർത്തിക്കുന്നു',
    statusError: 'ഓഫ്‌ലൈൻ മോഡ്',
    meshLabel: 'ഫേസ് മാപ്പ്',
    loadingAi: 'MediaPipe AI മോഡൽ ലോഡ് ചെയ്യുന്നു...',
    loadingPose: 'മോഷൻ ട്രാക്കിങ് ലോഡ് ചെയ്യുന്നു...',
    modePhoto: 'ഫോട്ടോ സ്വാപ്പ്',
    modeCamera: 'ലൈവ് ക്യാമറ',
    sourceFace: 'നൽകേണ്ട മുഖം',
    targetPhoto: 'ടാർഗെറ്റ് ഫോട്ടോ',
    tapChange: 'മാറ്റാൻ ടാപ്പ് ചെയ്യുക',
    blendLabel: 'ബ്ലെൻഡ് (Opacity)',
    toneLabel: 'സ്കിൻ ടോൺ മാച്ച്',
    featherLabel: 'അരികുകളുടെ മിനുസം',
    swapHelper:
      'MediaPipe FaceLandmarker (Apache 2.0) ഉപയോഗിച്ച് മുഖത്തിന്റെ 478 പോയിന്റുകൾ ഫോണിൽ തന്നെ ഓഫ്‌ലൈനായി മാപ്പ് ചെയ്യുന്നു. സെർവറിലേക്ക് ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുന്നില്ല.',
    skeletonLabel: 'ബോൺ ട്രാക്ക്',
    motionPuppet: 'ഫേസ് എക്സ്പ്രഷൻ',
    motionBody: 'ഫുൾ ബോഡി റിഗ്',
    useCamera: 'ലൈവ് ക്യാമറ',
    uploadDriveVideo: 'റഫറൻസ് വീഡിയോ',
    charPhoto: 'ചലിപ്പിക്കേണ്ട ഫോട്ടോ',
    charHint: 'നല്ല വ്യക്തമായ മുഖമുള്ള ഫോട്ടോ',
    changeBtn: 'മാറ്റുക',
    sensitivityLabel: 'ചലന തീവ്രത (Motion Gain)',
    metricSmile: 'പുഞ്ചിരി',
    metricMouth: 'വായ',
    metricBlink: 'കണ്ണടയ്‌ക്കൽ',
    cloudTitle: 'സിനിമാറ്റിക് AI വീഡിയോ',
    cloudDesc:
      'വലിയ ഓപ്പൺ-സോഴ്‌സ് വീഡിയോ മോഡലുകൾ (Wan 2.2 Animate, LivePortrait) സൗജന്യ ക്ലൗഡ് GPU അല്ലെങ്കിൽ നിങ്ങളുടെ സ്വന്തം Google Colab വഴി ഇവിടെ നിന്ന് ഉപയോഗിക്കാം.',
    engWanMove: 'ഫോട്ടോയിലുള്ള ആളിന് വീഡിയോയിലെ ഫുൾ ബോഡി ചലനങ്ങൾ നൽകുക (Motion Control).',
    engWanMix: 'വീഡിയോയിലുള്ള ആളെ തന്നെ നിങ്ങളുടെ ഫോട്ടോയിലെ ആളെക്കൊണ്ട് മാറ്റുക (Character Swap).',
    engLivePortrait: 'മുഖഭാവങ്ങളും തലയുടെ ചലനങ്ങളും വേഗത്തിൽ ഒരു ഫോട്ടോയിലേക്ക് പകർത്തുക.',
    cloudImgLabel: 'ഫോട്ടോ (Character)',
    cloudVidLabel: 'ഡ്രൈവിംഗ് വീഡിയോ (MP4)',
    customUrlLabel: 'Gradio / Colab Server URL (Optional)',
    runAiBtn: 'AI വീഡിയോ നിർമ്മിക്കുക',
    openSpaceBtn: 'Hugging Face Space-ൽ തുറക്കുക ↗',
    downloadVid: 'വീഡിയോ ഡൗൺലോഡ് ചെയ്യുക',
    privacyTitle: 'സ്വകാര്യത & ഉപയോഗം:',
    privacyBody:
      'സമ്മതമില്ലാതെ മറ്റുള്ളവരുടെ മുഖം ഉപയോഗിക്കരുത്. ആദ്യത്തെ 2 ടാബുകൾ 100% നിങ്ങളുടെ ഫോണിൽ തന്നെയാണ് പ്രവർത്തിക്കുന്നത് (Zero Upload).',
    tabSwap: 'ഫേസ് സ്വാപ്പ്',
    tabMotion: 'മോഷൻ',
    tabCloud: 'AI വീഡിയോ',
    toastSavedPhoto: 'ഫോട്ടോ സേവ് ചെയ്തു!',
    toastSavedVideo: 'വീഡിയോ സേവ് ചെയ്തു!',
    toastCamErr: 'ക്യാമറ തുറക്കാൻ കഴിഞ്ഞില്ല. ബ്രൗസർ പെർമിഷൻ പരിശോധിക്കുക.',
    toastNoFace: 'ഫോട്ടോയിൽ വ്യക്തമായ മുഖം കണ്ടെത്താനായില്ല.',
    toastNeedVideo: 'ദയവായി ഒരു ഡ്രൈവിംഗ് വീഡിയോ (MP4) അപ്‌ലോഡ് ചെയ്യുക.',
    toastDemoOn: 'ഡെമോ മോഷൻ ആരംഭിച്ചു',
    toastRecStart: 'റെക്കോർഡിംഗ് തുടങ്ങി...',
    toastRecStop: 'റെക്കോർഡിംഗ് പൂർത്തിയായി',
    toastFallback: 'CDN ലഭ്യമല്ല — ഓഫ്‌ലൈൻ ഓവൽ ബ്ലെൻഡ് ഉപയോഗിക്കുന്നു.'
  },
  en: {
    statusReady: 'On-device ready',
    statusLoading: 'Loading AI...',
    statusLive: 'Live tracking',
    statusError: 'Fallback mode',
    meshLabel: 'Face Map',
    loadingAi: 'Loading MediaPipe AI model...',
    loadingPose: 'Loading motion tracking...',
    modePhoto: 'Photo Swap',
    modeCamera: 'Live Camera',
    sourceFace: 'Source Face',
    targetPhoto: 'Target Photo',
    tapChange: 'Tap to change',
    blendLabel: 'Blend Opacity',
    toneLabel: 'Skin Tone Match',
    featherLabel: 'Edge Feather',
    swapHelper:
      'Uses MediaPipe FaceLandmarker (Apache 2.0) to map 478 facial points directly on your phone. Nothing is uploaded to any server.',
    skeletonLabel: 'Pose Rig',
    motionPuppet: 'Face Expression',
    motionBody: 'Full-Body Rig',
    useCamera: 'Live Camera',
    uploadDriveVideo: 'Driving Video',
    charPhoto: 'Character Photo',
    charHint: 'Clear front-facing portrait',
    changeBtn: 'Change',
    sensitivityLabel: 'Motion Gain',
    metricSmile: 'Smile',
    metricMouth: 'Mouth',
    metricBlink: 'Blink',
    cloudTitle: 'Cinematic AI Video',
    cloudDesc:
      'Connect open-source video models (Wan 2.2 Animate, LivePortrait) through free Hugging Face Spaces or your own Google Colab GPU.',
    engWanMove: 'Drive your character photo using full-body movements from a video (Motion Control).',
    engWanMix: 'Replace the person in a video with your character photo (Character Swap).',
    engLivePortrait: 'Transfer facial expressions and head motion onto a portrait quickly.',
    cloudImgLabel: 'Character Photo',
    cloudVidLabel: 'Driving Video (MP4)',
    customUrlLabel: 'Gradio / Colab Server URL (Optional)',
    runAiBtn: 'Generate AI Video',
    openSpaceBtn: 'Open in Hugging Face Space ↗',
    downloadVid: 'Download Video',
    privacyTitle: 'Privacy & Ethics:',
    privacyBody:
      'Only use photos with permission. Tabs 1 and 2 run 100% locally on your device with zero uploads.',
    tabSwap: 'Face Swap',
    tabMotion: 'Motion',
    tabCloud: 'AI Video',
    toastSavedPhoto: 'Photo saved!',
    toastSavedVideo: 'Video saved!',
    toastCamErr: 'Could not access camera. Please check browser permissions.',
    toastNoFace: 'No clear face detected in the image.',
    toastNeedVideo: 'Please upload a driving video (MP4) first.',
    toastDemoOn: 'Demo motion started',
    toastRecStart: 'Recording started...',
    toastRecStop: 'Recording complete',
    toastFallback: 'AI model CDN unavailable — using basic oval blend.'
  }
};

// Curated subset of MediaPipe 468 FaceMesh indices for fast, clean Delaunay warping
const FACE_OVAL_IDX = [
  10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288,
  397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136,
  172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109
];

const KEY_MESH_INDICES = Array.from(new Set([
  ...FACE_OVAL_IDX,
  // Brows
  70, 63, 105, 66, 107, 336, 296, 334, 293, 300,
  // Eyes
  33, 160, 158, 133, 153, 144, 468,
  362, 385, 387, 263, 373, 380, 473,
  // Nose
  168, 6, 197, 195, 5, 4, 1, 2, 98, 327, 129, 358,
  // Outer & Inner Lips
  61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291,
  375, 321, 405, 314, 17, 84, 181, 91, 146,
  13, 14, 78, 308,
  // Cheeks / Structure
  50, 205, 280, 425, 117, 346, 111, 340, 199, 151
])).filter((i) => i < 468);

const LEFT_EYE_CONTOUR = [33, 160, 158, 133, 153, 144, 33];
const RIGHT_EYE_CONTOUR = [362, 385, 387, 263, 373, 380, 362];
const LIPS_CONTOUR = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146, 61];
const LEFT_BROW_CONTOUR = [70, 63, 105, 66, 107];
const RIGHT_BROW_CONTOUR = [336, 296, 334, 293, 300];
const NOSE_BRIDGE = [168, 6, 197, 195, 5, 4, 1, 2];

const POSE_CONNECTIONS = [
  [11, 12], [11, 13], [13, 15], [12, 14], [14, 16],
  [11, 23], [12, 24], [23, 24],
  [23, 25], [25, 27], [27, 31],
  [24, 26], [26, 28], [28, 32],
  [0, 11], [0, 12]
];

const CLOUD_ENGINES = {
  'wan-move': {
    space: 'IA7Cast/Wan2.2-Animate',
    url: 'https://huggingface.co/spaces/IA7Cast/Wan2.2-Animate',
    modeLabel: 'Move Mode'
  },
  'wan-mix': {
    space: 'IA7Cast/Wan2.2-Animate',
    url: 'https://huggingface.co/spaces/IA7Cast/Wan2.2-Animate',
    modeLabel: 'Mix Mode'
  },
  liveportrait: {
    space: 'KlingTeam/LivePortrait',
    url: 'https://huggingface.co/spaces/KlingTeam/LivePortrait',
    modeLabel: 'LivePortrait'
  }
};

// -------------------- Global State --------------------
const state = {
  lang: 'ml',
  activeTab: 'faceswap',
  swapMode: 'photo', // 'photo' | 'camera'
  motionMode: 'puppet', // 'puppet' | 'body'
  showMesh: false,
  showSkeleton: true,
  comparingOriginal: false,
  facingMode: 'user',
  blend: 0.92,
  toneMatch: 0.70,
  feather: 14,
  motionGain: 1.2,

  // Vision modules
  visionMod: null,
  visionFileset: null,
  faceImageLM: null,
  faceVideoLM: null,
  poseVideoLM: null,
  aiAvailable: true,

  // Images
  sourceImg: null,
  sourceLandmarks: null,
  sourceTriangles: null,
  targetImg: null,
  targetLandmarks: null,
  motionCharImg: null,
  motionCharLandmarks: null,
  motionCharTriangles: null,

  // Cloud state
  cloudEngine: 'wan-move',
  cloudImageFile: null,
  cloudVideoFile: null,

  // Streams / Loops
  swapStream: null,
  swapRaf: 0,
  motionStream: null,
  motionRaf: 0,
  motionSource: 'idle', // 'idle' | 'demo' | 'camera' | 'video'
  lastSwapTime: 0,
  lastMotionTime: 0,
  demoStartTime: 0,

  // Recording
  swapRecorder: null,
  motionRecorder: null,
  recChunks: []
};

// DOM Shortcuts
const $ = (id) => document.getElementById(id);
const swapCanvas = $('swapCanvas');
const swapCtx = swapCanvas.getContext('2d');
const swapVideo = $('swapVideo');
const motionCanvas = $('motionCanvas');
const motionCtx = motionCanvas.getContext('2d');
const motionVideo = $('motionVideo');

// Offscreen reusable canvases for crisp feathering & warping
const warpCanvas = document.createElement('canvas');
const warpCtx = warpCanvas.getContext('2d');
const maskCanvas = document.createElement('canvas');
const maskCtx = maskCanvas.getContext('2d');

// -------------------- UI Utilities --------------------
let toastTimer = 0;
function showToast(keyOrText, duration = 2600) {
  const text = I18N[state.lang][keyOrText] || keyOrText;
  const el = $('toast');
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, duration);
}

function setGlobalStatus(mode, textKey) {
  const dot = $('statusDot');
  dot.className = 'status-dot' + (mode ? ' ' + mode : '');
  $('statusText').textContent = I18N[state.lang][textKey] || textKey;
}

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.title =
    lang === 'ml'
      ? 'SwapMotion Studio — ഫേസ് സ്വാപ്പ് & മോഷൻ കൺട്രോൾ'
      : 'SwapMotion Studio — Face Swap & Motion Control';
  $('langToggle').textContent = lang === 'ml' ? 'EN' : 'മ';
  const urlInput = $('customSpaceUrl');
  if (urlInput) {
    urlInput.placeholder =
      lang === 'ml'
        ? 'IA7Cast/Wan2.2-Animate  അല്ലെങ്കിൽ  https://xxxx.gradio.live'
        : 'IA7Cast/Wan2.2-Animate  or  https://xxxx.gradio.live';
  }
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

function drawCover(ctx, media, w, h, mirror = false) {
  const mw = media.videoWidth || media.naturalWidth || media.width;
  const mh = media.videoHeight || media.naturalHeight || media.height;
  if (!mw || !mh) return { ox: 0, oy: 0, sw: w, sh: h };

  const scale = Math.max(w / mw, h / mh);
  const sw = mw * scale;
  const sh = mh * scale;
  const ox = (w - sw) / 2;
  const oy = (h - sh) / 2;

  ctx.save();
  if (mirror) {
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(media, ox, oy, sw, sh);
  ctx.restore();
  return { ox, oy, sw, sh };
}

function mapLandmark(lm, transform, w, h, mirror = false) {
  let x = transform.ox + lm.x * transform.sw;
  const y = transform.oy + lm.y * transform.sh;
  if (mirror) x = w - x;
  return { x, y };
}

// -------------------- Delaunay Triangulation (Bowyer-Watson) --------------------
function triangulate(points) {
  if (points.length < 3) return [];
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  const dx = maxX - minX;
  const dy = maxY - minY;
  const deltaMax = Math.max(dx, dy, 10) * 10;
  const midX = (minX + maxX) / 2;
  const midY = (minY + maxY) / 2;

  const n = points.length;
  const verts = [
    ...points,
    { x: midX - deltaMax, y: midY - deltaMax },
    { x: midX, y: midY + deltaMax },
    { x: midX + deltaMax, y: midY - deltaMax }
  ];

  let triangles = [[n, n + 1, n + 2]];

  function inCircumcircle(p, tri) {
    const a = verts[tri[0]], b = verts[tri[1]], c = verts[tri[2]];
    const ax = a.x - p.x, ay = a.y - p.y;
    const bx = b.x - p.x, by = b.y - p.y;
    const cx = c.x - p.x, cy = c.y - p.y;
    const det =
      (ax * ax + ay * ay) * (bx * cy - cx * by) -
      (bx * bx + by * by) * (ax * cy - cx * ay) +
      (cx * cx + cy * cy) * (ax * by - bx * ay);
    const orient = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    return orient > 0 ? det > 0 : det < 0;
  }

  for (let i = 0; i < n; i++) {
    const p = verts[i];
    const bad = [];
    const good = [];
    for (const tri of triangles) {
      if (inCircumcircle(p, tri)) bad.push(tri);
      else good.push(tri);
    }

    const edgeCounts = new Map();
    const addEdge = (u, v) => {
      const key = u < v ? `${u}_${v}` : `${v}_${u}`;
      const existing = edgeCounts.get(key);
      if (existing) existing.count++;
      else edgeCounts.set(key, { u, v, count: 1 });
    };

    for (const tri of bad) {
      addEdge(tri[0], tri[1]);
      addEdge(tri[1], tri[2]);
      addEdge(tri[2], tri[0]);
    }

    triangles = good;
    for (const e of edgeCounts.values()) {
      if (e.count === 1) triangles.push([e.u, e.v, i]);
    }
  }

  return triangles.filter((t) => t[0] < n && t[1] < n && t[2] < n);
}

// -------------------- Affine Textured Triangle Warp --------------------
function drawTexturedTriangle(ctx, img, s0, s1, s2, d0, d1, d2) {
  // Subtle outward seam expansion to eliminate hairline gaps between triangles
  const cx = (d0.x + d1.x + d2.x) / 3;
  const cy = (d0.y + d1.y + d2.y) / 3;
  const expand = (p) => {
    const vx = p.x - cx;
    const vy = p.y - cy;
    const len = Math.hypot(vx, vy) || 1;
    return { x: p.x + (vx / len) * 0.65, y: p.y + (vy / len) * 0.65 };
  };
  const e0 = expand(d0);
  const e1 = expand(d1);
  const e2 = expand(d2);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(e0.x, e0.y);
  ctx.lineTo(e1.x, e1.y);
  ctx.lineTo(e2.x, e2.y);
  ctx.closePath();
  ctx.clip();

  const x0 = s0.x, y0 = s0.y, x1 = s1.x, y1 = s1.y, x2 = s2.x, y2 = s2.y;
  const u0 = d0.x, v0 = d0.y, u1 = d1.x, v1 = d1.y, u2 = d2.x, v2 = d2.y;

  const denom = x0 * (y1 - y2) - y0 * (x1 - x2) + (x1 * y2 - x2 * y1);
  if (Math.abs(denom) < 1e-4) {
    ctx.restore();
    return;
  }

  const a = -(y0 * (u2 - u1) - y1 * u2 + y2 * u1 + (y1 - y2) * u0) / denom;
  const b = (y1 * v2 + y0 * (v1 - v2) - y2 * v1 + (y2 - y1) * v0) / denom;
  const c = (x0 * (u2 - u1) - x1 * u2 + x2 * u1 + (x1 - x2) * u0) / denom;
  const d = -(x1 * v2 + x0 * (v1 - v2) - x2 * v1 + (x2 - x1) * v0) / denom;
  const e = (x0 * (y2 * u1 - y1 * u2) + y0 * (x1 * u2 - x2 * u1) + (x2 * y1 - x1 * y2) * u0) / denom;
  const f = (x0 * (y2 * v1 - y1 * v2) + y0 * (x1 * v2 - x2 * v1) + (x2 * y1 - x1 * y2) * v0) / denom;

  ctx.transform(a, b, c, d, e, f);
  ctx.drawImage(img, 0, 0);
  ctx.restore();
}

// Compute mean RGB inside a polygon bounding region for lightweight skin-tone matching
function sampleRegionMeanRGB(ctx, pts, w, h) {
  let minX = w, minY = h, maxX = 0, maxY = 0;
  for (const p of pts) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  const x = Math.max(0, Math.floor(minX + (maxX - minX) * 0.2));
  const y = Math.max(0, Math.floor(minY + (maxY - minY) * 0.2));
  const rw = Math.max(4, Math.min(w - x, Math.floor((maxX - minX) * 0.6)));
  const rh = Math.max(4, Math.min(h - y, Math.floor((maxY - minY) * 0.6)));
  const data = ctx.getImageData(x, y, rw, rh).data;

  let r = 0, g = 0, b = 0, count = 0;
  for (let i = 0; i < data.length; i += 16) {
    if (data[i + 3] > 200) {
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      count++;
    }
  }
  return count > 0 ? { r: r / count, g: g / count, b: b / count } : { r: 160, g: 130, b: 110 };
}

function drawContour(ctx, pts, indices, closed = false) {
  if (!indices.length) return;
  ctx.beginPath();
  const first = pts[indices[0]];
  ctx.moveTo(first.x, first.y);
  for (let i = 1; i < indices.length; i++) {
    const p = pts[indices[i]];
    ctx.lineTo(p.x, p.y);
  }
  if (closed) ctx.closePath();
  ctx.stroke();
}

function drawFaceMapOverlay(ctx, mappedLandmarks, triangles) {
  ctx.save();
  ctx.strokeStyle = 'rgba(224, 163, 66, 0.36)';
  ctx.lineWidth = 0.8;

  if (triangles && triangles.length) {
    const keyPts = KEY_MESH_INDICES.map((idx) => mappedLandmarks[idx]);
    ctx.beginPath();
    for (const [i, j, k] of triangles) {
      const a = keyPts[i], b = keyPts[j], c = keyPts[k];
      if (!a || !b || !c) continue;
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(c.x, c.y);
      ctx.lineTo(a.x, a.y);
    }
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(244, 241, 234, 0.78)';
  ctx.lineWidth = 1.4;
  drawContour(ctx, mappedLandmarks, FACE_OVAL_IDX, true);
  drawContour(ctx, mappedLandmarks, LEFT_EYE_CONTOUR);
  drawContour(ctx, mappedLandmarks, RIGHT_EYE_CONTOUR);
  drawContour(ctx, mappedLandmarks, LIPS_CONTOUR);
  drawContour(ctx, mappedLandmarks, LEFT_BROW_CONTOUR);
  drawContour(ctx, mappedLandmarks, RIGHT_BROW_CONTOUR);
  drawContour(ctx, mappedLandmarks, NOSE_BRIDGE);

  ctx.fillStyle = '#e0a342';
  for (const idx of KEY_MESH_INDICES) {
    const p = mappedLandmarks[idx];
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// -------------------- MediaPipe Loader --------------------
async function ensureVisionLoaded() {
  if (state.visionMod) return true;
  try {
    setGlobalStatus('loading', 'statusLoading');
    const mod = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/+esm');
    const fileset = await mod.FilesetResolver.forVisionTasks(
      'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm'
    );
    state.visionMod = mod;
    state.visionFileset = fileset;
    state.aiAvailable = true;
    return true;
  } catch (err) {
    console.warn('MediaPipe load failed:', err);
    state.aiAvailable = false;
    setGlobalStatus('error', 'statusError');
    showToast('toastFallback', 3400);
    return false;
  }
}

async function createFaceLandmarker(runningMode) {
  const ok = await ensureVisionLoaded();
  if (!ok) return null;
  const { FaceLandmarker } = state.visionMod;
  const modelAssetPath =
    'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

  try {
    return await FaceLandmarker.createFromOptions(state.visionFileset, {
      baseOptions: { modelAssetPath, delegate: 'GPU' },
      runningMode,
      numFaces: 1,
      outputFaceBlendshapes: runningMode === 'VIDEO',
      minFaceDetectionConfidence: 0.4,
      minFacePresenceConfidence: 0.4,
      minTrackingConfidence: 0.4
    });
  } catch {
    return await FaceLandmarker.createFromOptions(state.visionFileset, {
      baseOptions: { modelAssetPath, delegate: 'CPU' },
      runningMode,
      numFaces: 1,
      outputFaceBlendshapes: runningMode === 'VIDEO'
    });
  }
}

async function getFaceImageLM() {
  if (!state.faceImageLM) state.faceImageLM = await createFaceLandmarker('IMAGE');
  return state.faceImageLM;
}

async function getFaceVideoLM() {
  if (!state.faceVideoLM) state.faceVideoLM = await createFaceLandmarker('VIDEO');
  return state.faceVideoLM;
}

async function getPoseVideoLM() {
  if (state.poseVideoLM) return state.poseVideoLM;
  const ok = await ensureVisionLoaded();
  if (!ok) return null;
  const { PoseLandmarker } = state.visionMod;
  const modelAssetPath =
    'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';
  try {
    state.poseVideoLM = await PoseLandmarker.createFromOptions(state.visionFileset, {
      baseOptions: { modelAssetPath, delegate: 'GPU' },
      runningMode: 'VIDEO',
      numPoses: 1
    });
  } catch {
    state.poseVideoLM = await PoseLandmarker.createFromOptions(state.visionFileset, {
      baseOptions: { modelAssetPath, delegate: 'CPU' },
      runningMode: 'VIDEO',
      numPoses: 1
    });
  }
  return state.poseVideoLM;
}

// -------------------- Face Swap Renderer --------------------
function renderFaceSwap(targetMedia, targetRawLandmarks, mirror = false) {
  const w = swapCanvas.width;
  const h = swapCanvas.height;
  const tTransform = drawCover(swapCtx, targetMedia, w, h, mirror);

  if (state.comparingOriginal || !state.sourceImg) return;

  // Fallback oval blend if MediaPipe couldn't detect or load
  if (!targetRawLandmarks || !state.sourceLandmarks) {
    if (!state.aiAvailable) {
      swapCtx.save();
      swapCtx.globalAlpha = state.blend * 0.72;
      swapCtx.beginPath();
      swapCtx.ellipse(w * 0.5, h * 0.41, w * 0.2, h * 0.21, 0, 0, Math.PI * 2);
      swapCtx.clip();
      swapCtx.drawImage(state.sourceImg, w * 0.26, h * 0.16, w * 0.48, h * 0.48);
      swapCtx.restore();
    }
    return;
  }

  const dstPtsAll = targetRawLandmarks.map((lm) => mapLandmark(lm, tTransform, w, h, mirror));
  const srcW = state.sourceImg.naturalWidth || state.sourceImg.width;
  const srcH = state.sourceImg.naturalHeight || state.sourceImg.height;
  const srcPtsAll = state.sourceLandmarks.map((lm) => ({ x: lm.x * srcW, y: lm.y * srcH }));

  const srcKey = KEY_MESH_INDICES.map((i) => srcPtsAll[i]);
  const dstKey = KEY_MESH_INDICES.map((i) => dstPtsAll[i]);
  const tris = state.sourceTriangles || triangulate(srcKey);

  // Resize offscreen canvases
  if (warpCanvas.width !== w || warpCanvas.height !== h) {
    warpCanvas.width = w;
    warpCanvas.height = h;
    maskCanvas.width = w;
    maskCanvas.height = h;
  }

  warpCtx.clearRect(0, 0, w, h);
  for (const [i, j, k] of tris) {
    drawTexturedTriangle(
      warpCtx,
      state.sourceImg,
      srcKey[i], srcKey[j], srcKey[k],
      dstKey[i], dstKey[j], dstKey[k]
    );
  }

  // Skin-tone & brightness matching
  const ovalDstPts = FACE_OVAL_IDX.map((i) => dstPtsAll[i]);
  if (state.toneMatch > 0.02) {
    const dstMean = sampleRegionMeanRGB(swapCtx, ovalDstPts, w, h);
    const srcMean = sampleRegionMeanRGB(warpCtx, ovalDstPts, w, h);
    const t = state.toneMatch * 0.72;
    const dr = (dstMean.r - srcMean.r) * t;
    const dg = (dstMean.g - srcMean.g) * t;
    const db = (dstMean.b - srcMean.b) * t;

    let minX = w, minY = h, maxX = 0, maxY = 0;
    for (const p of ovalDstPts) {
      if (p.x < minX) minX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.x > maxX) maxX = p.x;
      if (p.y > maxY) maxY = p.y;
    }
    const rx = Math.max(0, Math.floor(minX - 10));
    const ry = Math.max(0, Math.floor(minY - 10));
    const rw = Math.max(4, Math.min(w - rx, Math.ceil(maxX - minX + 20)));
    const rh = Math.max(4, Math.min(h - ry, Math.ceil(maxY - minY + 20)));

    const imgData = warpCtx.getImageData(rx, ry, rw, rh);
    const px = imgData.data;
    for (let i = 0; i < px.length; i += 4) {
      if (px[i + 3] > 0) {
        px[i] = Math.min(255, Math.max(0, px[i] + dr));
        px[i + 1] = Math.min(255, Math.max(0, px[i + 1] + dg));
        px[i + 2] = Math.min(255, Math.max(0, px[i + 2] + db));
      }
    }
    warpCtx.putImageData(imgData, rx, ry);
  }

  // Smooth feathered face oval mask
  maskCtx.clearRect(0, 0, w, h);
  maskCtx.save();
  maskCtx.filter = `blur(${state.feather}px)`;
  maskCtx.fillStyle = '#ffffff';
  maskCtx.beginPath();
  // Slightly inset the oval inward so outer hairline never leaks
  const cx = ovalDstPts.reduce((s, p) => s + p.x, 0) / ovalDstPts.length;
  const cy = ovalDstPts.reduce((s, p) => s + p.y, 0) / ovalDstPts.length;
  const shrink = 0.94;
  ovalDstPts.forEach((p, idx) => {
    const px = cx + (p.x - cx) * shrink;
    const py = cy + (p.y - cy) * shrink;
    if (idx === 0) maskCtx.moveTo(px, py);
    else maskCtx.lineTo(px, py);
  });
  maskCtx.closePath();
  maskCtx.fill();
  maskCtx.restore();

  warpCtx.save();
  warpCtx.globalCompositeOperation = 'destination-in';
  warpCtx.drawImage(maskCanvas, 0, 0);
  warpCtx.restore();

  // Composite onto target
  swapCtx.save();
  swapCtx.globalAlpha = state.blend;
  swapCtx.drawImage(warpCanvas, 0, 0);
  swapCtx.restore();

  // Optional 3D Face Map mesh overlay
  if (state.showMesh) {
    drawFaceMapOverlay(swapCtx, dstPtsAll, tris);
  }
}

async function analyzeSourceFace(img) {
  const lm = await getFaceImageLM();
  if (!lm) {
    state.sourceLandmarks = null;
    state.sourceTriangles = null;
    return false;
  }
  const res = lm.detect(img);
  if (!res.faceLandmarks || !res.faceLandmarks.length) {
    state.sourceLandmarks = null;
    state.sourceTriangles = null;
    showToast('toastNoFace');
    return false;
  }
  state.sourceLandmarks = res.faceLandmarks[0];
  const sw = img.naturalWidth || img.width;
  const sh = img.naturalHeight || img.height;
  const keyPts = KEY_MESH_INDICES.map((i) => ({
    x: state.sourceLandmarks[i].x * sw,
    y: state.sourceLandmarks[i].y * sh
  }));
  state.sourceTriangles = triangulate(keyPts);
  return true;
}

async function refreshPhotoSwap(reDetectTarget = false) {
  if (!state.sourceImg || !state.targetImg) return;
  if (reDetectTarget) {
    $('swapOverlay').hidden = false;
    const lm = await getFaceImageLM();
    if (lm) {
      const res = lm.detect(state.targetImg);
      state.targetLandmarks = res.faceLandmarks?.[0] || null;
      if (!state.targetLandmarks) showToast('toastNoFace');
    } else {
      state.targetLandmarks = null;
    }
    $('swapOverlay').hidden = true;
  }
  renderFaceSwap(state.targetImg, state.targetLandmarks, false);
  $('swapFpsReadout').textContent = state.showMesh ? '478 PTS' : 'PHOTO';
}

async function startSwapCamera() {
  stopSwapCamera();
  $('swapOverlay').hidden = false;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: state.facingMode, width: { ideal: 720 }, height: { ideal: 960 } },
      audio: false
    });
    state.swapStream = stream;
    swapVideo.srcObject = stream;
    await swapVideo.play();
    const lm = await getFaceVideoLM();
    $('swapOverlay').hidden = true;
    $('flipCameraBtn').hidden = false;
    $('swapRecordBtn').hidden = false;
    $('swapDownloadBtn').hidden = true;
    setGlobalStatus('', 'statusLive');

    const loop = () => {
      if (state.swapMode !== 'camera' || !state.swapStream) return;
      const now = performance.now();
      let landmarks = null;
      if (lm && swapVideo.readyState >= 2 && now > state.lastSwapTime) {
        const dt = now - state.lastSwapTime;
        state.lastSwapTime = now;
        const fps = dt > 0 ? Math.min(60, Math.round(1000 / dt)) : 30;
        $('swapFpsReadout').textContent = `${fps} FPS`;
        try {
          const res = lm.detectForVideo(swapVideo, now);
          landmarks = res.faceLandmarks?.[0] || null;
        } catch {
          landmarks = null;
        }
      }
      renderFaceSwap(swapVideo, landmarks, state.facingMode === 'user');
      state.swapRaf = requestAnimationFrame(loop);
    };
    state.swapRaf = requestAnimationFrame(loop);
  } catch (err) {
    $('swapOverlay').hidden = true;
    showToast('toastCamErr', 3200);
    setSwapMode('photo');
  }
}

function stopSwapCamera() {
  if (state.swapRaf) cancelAnimationFrame(state.swapRaf);
  state.swapRaf = 0;
  if (state.swapStream) {
    state.swapStream.getTracks().forEach((t) => t.stop());
    state.swapStream = null;
  }
  swapVideo.srcObject = null;
  $('flipCameraBtn').hidden = true;
  $('swapRecordBtn').hidden = true;
  $('swapDownloadBtn').hidden = false;
}

function setSwapMode(mode) {
  state.swapMode = mode;
  $('modePhotoBtn').classList.toggle('active', mode === 'photo');
  $('modeCameraBtn').classList.toggle('active', mode === 'camera');
  $('targetFaceSlot').classList.toggle('disabled', mode === 'camera');
  $('swapFacesBtn').disabled = mode === 'camera';

  if (mode === 'camera') {
    startSwapCamera();
  } else {
    stopSwapCamera();
    setGlobalStatus('', 'statusReady');
    refreshPhotoSwap(false);
  }
}

// -------------------- Motion Control Engine --------------------
function updateTelemetry(smile, mouth, blink) {
  $('meterSmile').style.width = `${Math.round(Math.min(1, Math.max(0, smile)) * 100)}%`;
  $('meterMouth').style.width = `${Math.round(Math.min(1, Math.max(0, mouth)) * 100)}%`;
  $('meterBlink').style.width = `${Math.round(Math.min(1, Math.max(0, blink)) * 100)}%`;
}

function getBlendscore(blendshapes, name) {
  if (!blendshapes?.categories) return 0;
  const hit = blendshapes.categories.find((c) => c.categoryName === name);
  return hit ? hit.score : 0;
}

function drawMotionPuppet(expr, driverLandmarks = null) {
  const w = motionCanvas.width;
  const h = motionCanvas.height;
  motionCtx.fillStyle = '#0c0e12';
  motionCtx.fillRect(0, 0, w, h);

  // Subtle warm studio radial backdrop
  const bg = motionCtx.createRadialGradient(w * 0.5, h * 0.42, 40, w * 0.5, h * 0.42, h * 0.58);
  bg.addColorStop(0, '#22262e');
  bg.addColorStop(1, '#0c0e12');
  motionCtx.fillStyle = bg;
  motionCtx.fillRect(0, 0, w, h);

  const img = state.motionCharImg;
  if (!img) return;

  const gain = state.motionGain;
  const yaw = (expr.yaw || 0) * gain;
  const pitch = (expr.pitch || 0) * gain;
  const roll = (expr.roll || 0) * gain;
  const mouthOpen = Math.min(1, (expr.mouth || 0) * gain);
  const smile = Math.min(1, (expr.smile || 0) * gain);
  const blink = Math.min(1, (expr.blink || 0) * gain);
  const brow = (expr.brow || 0) * gain;

  updateTelemetry(smile, mouthOpen, blink);

  // If we have character landmarks, animate full portrait mesh using expression deltas
  if (state.motionCharLandmarks && state.motionCharTriangles) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.max(w / iw, h / ih) * 0.96;
    const sw = iw * scale;
    const sh = ih * scale;
    const ox = (w - sw) / 2 + yaw * 18;
    const oy = (h - sh) / 2 + pitch * 14;

    motionCtx.save();
    motionCtx.translate(w / 2, h * 0.48);
    motionCtx.rotate(roll * 0.25);
    motionCtx.translate(-w / 2, -h * 0.48);
    motionCtx.drawImage(img, ox, oy, sw, sh);

    const srcKey = KEY_MESH_INDICES.map((idx) => ({
      x: state.motionCharLandmarks[idx].x * iw,
      y: state.motionCharLandmarks[idx].y * ih
    }));

    const dstAll = state.motionCharLandmarks.map((lm, idx) => {
      let x = ox + lm.x * sw;
      let y = oy + lm.y * sh;

      // Apply subtle 3D-like face turn offset based on nose z-depth
      const depth = -(lm.z || 0);
      x += yaw * depth * 110;
      y += pitch * depth * 80;

      // Jaw & mouth open deformation
      if ([14, 17, 84, 314, 181, 405, 91, 321, 146, 375, 152, 148, 176, 377, 400, 199].includes(idx)) {
        const wgt = [14, 17, 152].includes(idx) ? 1.0 : 0.65;
        y += mouthOpen * 22 * wgt;
      }
      // Upper lip lift on smile/open
      if ([0, 13, 37, 267, 39, 269].includes(idx)) {
        y -= mouthOpen * 4;
      }
      // Smile corners pull outward & up
      if ([61, 291, 78, 308, 185, 409].includes(idx)) {
        const side = idx === 61 || idx === 78 || idx === 185 ? -1 : 1;
        x += side * smile * 9;
        y -= smile * 9;
      }
      // Eyebrows raise
      if ([70, 63, 105, 66, 107, 336, 296, 334, 293, 300].includes(idx)) {
        y -= brow * 14;
      }
      // Eyelids blink
      if ([159, 160, 158, 386, 385, 387].includes(idx)) {
        y += blink * 11;
      }
      if ([145, 153, 144, 374, 373, 380].includes(idx)) {
        y -= blink * 6;
      }
      return { x, y };
    });

    const dstKey = KEY_MESH_INDICES.map((idx) => dstAll[idx]);
    for (const [i, j, k] of state.motionCharTriangles) {
      drawTexturedTriangle(
        motionCtx,
        img,
        srcKey[i], srcKey[j], srcKey[k],
        dstKey[i], dstKey[j], dstKey[k]
      );
    }

    if (state.showSkeleton) {
      drawFaceMapOverlay(motionCtx, dstAll, state.motionCharTriangles);
    }
    motionCtx.restore();
  } else {
    // Clean fallback tilt & breathing if landmarks not loaded yet
    motionCtx.save();
    motionCtx.translate(w / 2 + yaw * 18, h / 2 + pitch * 14);
    motionCtx.rotate(roll * 0.2);
    const scale = 1 + mouthOpen * 0.03;
    motionCtx.scale(scale, scale);
    motionCtx.translate(-w * 0.46, -h * 0.46);
    drawCover(motionCtx, img, w * 0.92, h * 0.92, false);
    motionCtx.restore();
  }

  // Small PiP preview of driving video/camera in corner when active
  if ((state.motionSource === 'camera' || state.motionSource === 'video') && motionVideo.readyState >= 2) {
    const pw = 112, ph = 148;
    const px = 14, py = h - ph - 82;
    motionCtx.save();
    motionCtx.beginPath();
    motionCtx.roundRect(px, py, pw, ph, 14);
    motionCtx.clip();
    drawCover(motionCtx, motionVideo, pw, ph, state.motionSource === 'camera');
    motionCtx.restore();
    motionCtx.strokeStyle = 'rgba(224, 163, 66, 0.75)';
    motionCtx.lineWidth = 2;
    motionCtx.beginPath();
    motionCtx.roundRect(px, py, pw, ph, 14);
    motionCtx.stroke();
  }
}

function drawBodyRig(poseLandmarks) {
  const w = motionCanvas.width;
  const h = motionCanvas.height;

  // Warm dark studio backdrop with horizon floor line
  const bg = motionCtx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#14171d');
  bg.addColorStop(0.75, '#0f1116');
  bg.addColorStop(1, '#1a1c22');
  motionCtx.fillStyle = bg;
  motionCtx.fillRect(0, 0, w, h);

  // Subtle floor ring shadow
  motionCtx.fillStyle = 'rgba(224, 163, 66, 0.07)';
  motionCtx.beginPath();
  motionCtx.ellipse(w * 0.5, h * 0.78, w * 0.25, 16, 0, 0, Math.PI * 2);
  motionCtx.fill();

  const pts = poseLandmarks.map((lm) => ({ x: lm.x * w, y: lm.y * h }));

  const drawLimb = (a, b, width, color) => {
    if (!a || !b) return;
    motionCtx.save();
    motionCtx.strokeStyle = color;
    motionCtx.lineWidth = width;
    motionCtx.lineCap = 'round';
    motionCtx.beginPath();
    motionCtx.moveTo(a.x, a.y);
    motionCtx.lineTo(b.x, b.y);
    motionCtx.stroke();
    motionCtx.restore();
  };

  // Stylized rigged character torso
  const ls = pts[11], rs = pts[12], lh = pts[23], rh = pts[24];
  if (ls && rs && lh && rh) {
    motionCtx.save();
    motionCtx.fillStyle = '#252b36';
    motionCtx.strokeStyle = 'rgba(224, 163, 66, 0.45)';
    motionCtx.lineWidth = 2;
    motionCtx.beginPath();
    motionCtx.moveTo(ls.x, ls.y);
    motionCtx.lineTo(rs.x, rs.y);
    motionCtx.lineTo(rh.x, rh.y);
    motionCtx.lineTo(lh.x, lh.y);
    motionCtx.closePath();
    motionCtx.fill();
    motionCtx.stroke();
    motionCtx.restore();
  }

  // Limbs
  drawLimb(pts[11], pts[13], 34, '#2f3745');
  drawLimb(pts[13], pts[15], 28, '#3b4454');
  drawLimb(pts[12], pts[14], 34, '#2f3745');
  drawLimb(pts[14], pts[16], 28, '#3b4454');
  drawLimb(pts[23], pts[25], 40, '#1e222b');
  drawLimb(pts[25], pts[27], 32, '#272c38');
  drawLimb(pts[24], pts[26], 40, '#1e222b');
  drawLimb(pts[26], pts[28], 32, '#272c38');

  // Character head from uploaded portrait clipped cleanly
  const nose = pts[0];
  const shoulderSpan = ls && rs ? Math.hypot(ls.x - rs.x, ls.y - rs.y) : 130;
  const headRadius = Math.max(46, Math.min(92, shoulderSpan * 0.44));
  if (nose && state.motionCharImg) {
    const neckAngle = ls && rs ? Math.atan2(ls.y - rs.y, ls.x - rs.x) : 0;
    motionCtx.save();
    motionCtx.translate(nose.x, nose.y - headRadius * 0.08);
    motionCtx.rotate(neckAngle * 0.45);
    motionCtx.beginPath();
    motionCtx.arc(0, 0, headRadius, 0, Math.PI * 2);
    motionCtx.closePath();
    motionCtx.clip();
    const img = state.motionCharImg;
    const d = headRadius * 2.15;
    motionCtx.drawImage(img, -d / 2, -d / 2 + headRadius * 0.08, d, d * 1.15);
    motionCtx.restore();

    motionCtx.strokeStyle = '#e0a342';
    motionCtx.lineWidth = 2.5;
    motionCtx.beginPath();
    motionCtx.arc(nose.x, nose.y - headRadius * 0.08, headRadius, 0, Math.PI * 2);
    motionCtx.stroke();
  }

  // Optional Pose skeleton joints overlay
  if (state.showSkeleton) {
    motionCtx.save();
    motionCtx.strokeStyle = 'rgba(224, 163, 66, 0.85)';
    motionCtx.lineWidth = 2.5;
    for (const [i, j] of POSE_CONNECTIONS) {
      if (!pts[i] || !pts[j]) continue;
      motionCtx.beginPath();
      motionCtx.moveTo(pts[i].x, pts[i].y);
      motionCtx.lineTo(pts[j].x, pts[j].y);
      motionCtx.stroke();
    }
    motionCtx.fillStyle = '#f4f1ea';
    for (const idx of [0, 11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28]) {
      const p = pts[idx];
      if (!p) continue;
      motionCtx.beginPath();
      motionCtx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
      motionCtx.fill();
    }
    motionCtx.restore();
  }
}

function makeProceduralPose(t) {
  const wave = Math.sin(t * 2.4);
  const bounce = Math.abs(Math.sin(t * 2.4)) * 0.02;
  const armL = Math.sin(t * 2.4) * 0.11;
  const armR = Math.sin(t * 2.4 + Math.PI) * 0.11;
  const hipShift = wave * 0.025;

  const p = Array(33).fill(null).map(() => ({ x: 0.5, y: 0.5 }));
  p[0] = { x: 0.5 + hipShift * 0.7, y: 0.26 - bounce };
  p[11] = { x: 0.39 + hipShift, y: 0.38 - bounce };
  p[12] = { x: 0.61 + hipShift, y: 0.38 - bounce };
  p[13] = { x: 0.31 + hipShift, y: 0.45 + armL - bounce };
  p[14] = { x: 0.69 + hipShift, y: 0.45 + armR - bounce };
  p[15] = { x: 0.26 + wave * 0.04, y: 0.34 + armL * 1.0 };
  p[16] = { x: 0.74 + wave * 0.04, y: 0.39 + armR * 1.0 };
  p[23] = { x: 0.43 + hipShift * 1.1, y: 0.55 - bounce * 0.5 };
  p[24] = { x: 0.57 + hipShift * 1.1, y: 0.55 - bounce * 0.5 };
  p[25] = { x: 0.41 + wave * 0.02, y: 0.66 - bounce * 0.4 };
  p[26] = { x: 0.59 - wave * 0.02, y: 0.66 - bounce * 0.4 };
  p[27] = { x: 0.42, y: 0.76 };
  p[28] = { x: 0.58, y: 0.76 };
  p[31] = { x: 0.39, y: 0.78 };
  p[32] = { x: 0.61, y: 0.78 };
  return p;
}

function stopMotion() {
  if (state.motionRaf) cancelAnimationFrame(state.motionRaf);
  state.motionRaf = 0;
  if (state.motionStream) {
    state.motionStream.getTracks().forEach((t) => t.stop());
    state.motionStream = null;
  }
  motionVideo.pause();
  motionVideo.srcObject = null;
  state.motionSource = 'idle';
  $('motionStatusReadout').textContent = 'IDLE';
  updateTelemetry(0, 0, 0);
}

async function analyzeMotionChar(img) {
  const lm = await getFaceImageLM();
  if (!lm) return;
  const res = lm.detect(img);
  if (res.faceLandmarks && res.faceLandmarks.length) {
    state.motionCharLandmarks = res.faceLandmarks[0];
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const keyPts = KEY_MESH_INDICES.map((i) => ({
      x: state.motionCharLandmarks[i].x * iw,
      y: state.motionCharLandmarks[i].y * ih
    }));
    state.motionCharTriangles = triangulate(keyPts);
  } else {
    state.motionCharLandmarks = null;
    state.motionCharTriangles = null;
  }
}

function startDemoMotion() {
  stopMotion();
  state.motionSource = 'demo';
  state.demoStartTime = performance.now();
  $('motionStatusReadout').textContent = 'DEMO';
  showToast('toastDemoOn');

  const loop = () => {
    if (state.motionSource !== 'demo') return;
    const t = (performance.now() - state.demoStartTime) / 1000;
    if (state.motionMode === 'body') {
      const pose = makeProceduralPose(t);
      drawBodyRig(pose);
      updateTelemetry(0.5 + 0.3 * Math.sin(t * 2), 0.25 + 0.2 * Math.abs(Math.sin(t * 3)), Math.pow(Math.max(0, Math.sin(t * 1.1)), 12));
    } else {
      const expr = {
        yaw: Math.sin(t * 1.35) * 0.45,
        pitch: Math.sin(t * 0.9) * 0.2,
        roll: Math.sin(t * 1.1) * 0.28,
        smile: (Math.sin(t * 1.6) + 1) * 0.38,
        mouth: Math.pow((Math.sin(t * 2.8) + 1) * 0.5, 2) * 0.65,
        blink: Math.pow(Math.max(0, Math.sin(t * 1.7)), 14),
        brow: (Math.sin(t * 1.15) + 1) * 0.25
      };
      drawMotionPuppet(expr);
    }
    state.motionRaf = requestAnimationFrame(loop);
  };
  state.motionRaf = requestAnimationFrame(loop);
}

async function runMotionMediaLoop(sourceType) {
  state.motionSource = sourceType;
  $('motionOverlay').hidden = false;
  const faceLM = state.motionMode === 'puppet' ? await getFaceVideoLM() : null;
  const poseLM = state.motionMode === 'body' ? await getPoseVideoLM() : null;
  $('motionOverlay').hidden = true;
  $('motionStatusReadout').textContent = sourceType === 'camera' ? 'LIVE' : 'VIDEO';

  const loop = () => {
    if (state.motionSource !== sourceType) return;
    const now = performance.now();
    if (motionVideo.readyState >= 2 && now > state.lastMotionTime) {
      state.lastMotionTime = now;
      if (state.motionMode === 'body' && poseLM) {
        try {
          const res = poseLM.detectForVideo(motionVideo, now);
          if (res.landmarks?.length) {
            const pts = res.landmarks[0].map((lm) =>
              sourceType === 'camera' ? { ...lm, x: 1 - lm.x } : lm
            );
            drawBodyRig(pts);
          } else {
            drawBodyRig(makeProceduralPose(now / 1000));
          }
        } catch {
          drawBodyRig(makeProceduralPose(now / 1000));
        }
      } else if (state.motionMode === 'puppet' && faceLM) {
        try {
          const res = faceLM.detectForVideo(motionVideo, now);
          const lms = res.faceLandmarks?.[0];
          const bs = res.faceBlendshapes?.[0];
          if (lms) {
            const leftCheek = lms[234];
            const rightCheek = lms[454];
            const nose = lms[1];
            const midX = (leftCheek.x + rightCheek.x) / 2;
            const midY = (leftCheek.y + rightCheek.y) / 2;
            const yaw = ((nose.x - midX) * (sourceType === 'camera' ? -1 : 1)) * 5.2;
            const pitch = (nose.y - midY) * 4.5;
            const roll = Math.atan2(rightCheek.y - leftCheek.y, rightCheek.x - leftCheek.x) * (sourceType === 'camera' ? -1 : 1);
            const expr = {
              yaw: Math.max(-1, Math.min(1, yaw)),
              pitch: Math.max(-1, Math.min(1, pitch)),
              roll: Math.max(-1, Math.min(1, roll)),
              smile: (getBlendscore(bs, 'mouthSmileLeft') + getBlendscore(bs, 'mouthSmileRight')) / 2,
              mouth: getBlendscore(bs, 'jawOpen'),
              blink: (getBlendscore(bs, 'eyeBlinkLeft') + getBlendscore(bs, 'eyeBlinkRight')) / 2,
              brow: getBlendscore(bs, 'browInnerUp')
            };
            drawMotionPuppet(expr, lms);
          } else {
            drawMotionPuppet({ yaw: 0, pitch: 0, roll: 0, smile: 0, mouth: 0, blink: 0, brow: 0 });
          }
        } catch {
          drawMotionPuppet({ yaw: 0, pitch: 0, roll: 0, smile: 0, mouth: 0, blink: 0, brow: 0 });
        }
      }
    }
    state.motionRaf = requestAnimationFrame(loop);
  };
  state.motionRaf = requestAnimationFrame(loop);
}

async function startMotionCamera() {
  stopMotion();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
      audio: false
    });
    state.motionStream = stream;
    motionVideo.srcObject = stream;
    await motionVideo.play();
    await runMotionMediaLoop('camera');
  } catch {
    showToast('toastCamErr', 3200);
    startDemoMotion();
  }
}

// -------------------- Canvas Capture & Recording --------------------
function downloadCanvasPNG(canvas, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('toastSavedPhoto');
}

function toggleRecording(canvas, btn, key) {
  const existing = state[key];
  if (existing && existing.state === 'recording') {
    existing.stop();
    btn.classList.remove('recording');
    showToast('toastRecStop');
    return;
  }

  try {
    const stream = canvas.captureStream(30);
    const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : 'video/webm';
    const rec = new MediaRecorder(stream, { mimeType: mime });
    const chunks = [];
    rec.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };
    rec.onstop = () => {
      const blob = new Blob(chunks, { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `swapmotion_${Date.now()}.webm`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      showToast('toastSavedVideo');
    };
    rec.start();
    state[key] = rec;
    btn.classList.add('recording');
    showToast('toastRecStart');
  } catch (err) {
    showToast('Recording not supported on this browser');
  }
}

// -------------------- Cloud AI Video Bridge (Gradio / HF Spaces) --------------------
async function runCloudVideo() {
  if (!state.cloudVideoFile) {
    showToast('toastNeedVideo');
    return;
  }

  const engineCfg = CLOUD_ENGINES[state.cloudEngine];
  const custom = $('customSpaceUrl').value.trim();
  const targetEndpoint = custom || engineCfg.space;

  const btn = $('cloudGenerateBtn');
  const statusBox = $('cloudStatus');
  const statusText = $('cloudStatusText');
  const outVid = $('cloudOutputVideo');
  const dlLink = $('cloudDownloadLink');

  btn.disabled = true;
  statusBox.hidden = false;
  outVid.hidden = true;
  dlLink.hidden = true;
  statusText.textContent =
    state.lang === 'ml'
      ? `${targetEndpoint} എന്നതിലേക്ക് കണക്ട് ചെയ്യുന്നു...`
      : `Connecting to ${targetEndpoint}...`;

  try {
    const imgBlob = state.cloudImageFile || (await fetch('./assets/demo_source.jpg').then((r) => r.blob()));
    const { Client } = await import('https://cdn.jsdelivr.net/npm/@gradio/client/+esm');
    const client = await Client.connect(targetEndpoint);

    statusText.textContent =
      state.lang === 'ml'
        ? 'ക്ലൗഡ് GPU-ൽ വീഡിയോ നിർമ്മിക്കുന്നു (കാത്തിരിക്കുക)...'
        : 'Generating video on cloud GPU (please wait)...';

    let result;
    if (state.cloudEngine === 'liveportrait') {
      result = await client.predict('/gpu_wrapped_execute_video', [
        imgBlob,
        { video: state.cloudVideoFile },
        true, true, true, 1.0, false, true, false, false, false, false, false, false, false
      ]);
    } else {
      const mode = state.cloudEngine === 'wan-mix' ? 'Mix Mode' : 'Move Mode';
      result = await client.predict('/generate', [
        imgBlob,
        { video: state.cloudVideoFile },
        mode
      ]);
    }

    const mediaObj = Array.isArray(result?.data) ? result.data[0] : null;
    const vidUrl = typeof mediaObj === 'string' ? mediaObj : mediaObj?.url || mediaObj?.video?.url;
    if (!vidUrl) throw new Error('No output video returned by endpoint');

    outVid.src = vidUrl;
    outVid.hidden = false;
    dlLink.href = vidUrl;
    dlLink.hidden = false;
    statusText.textContent =
      state.lang === 'ml' ? 'AI വീഡിയോ തയ്യാർ!' : 'AI Video Ready!';
  } catch (err) {
    console.warn('Cloud bridge error:', err);
    statusText.textContent =
      state.lang === 'ml'
        ? 'പബ്ലിക് Hugging Face സെർവർ ഇപ്പോൾ തിരക്കിലാണ് അല്ലെങ്കിൽ ബ്രൗസർ API തടഞ്ഞിരിക്കുന്നു. താഴെയുള്ള "Hugging Face Space-ൽ തുറക്കുക" ബട്ടൺ ഉപയോഗിക്കുക, അല്ലെങ്കിൽ സ്വന്തം Google Colab Gradio URL നൽകുക.'
        : 'The public Hugging Face Space is busy or blocks direct browser CORS calls. Use "Open in Hugging Face Space" below, or paste your own Google Colab Gradio URL.';
  } finally {
    btn.disabled = false;
  }
}

// -------------------- Event Wiring --------------------
function wireEvents() {
  // Language toggle
  $('langToggle').addEventListener('click', () => {
    applyLanguage(state.lang === 'ml' ? 'en' : 'ml');
  });

  // Tab navigation
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      state.activeTab = tab;
      document.querySelectorAll('.tab-btn').forEach((b) => {
        const active = b.dataset.tab === tab;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('.tab-panel').forEach((p) => {
        p.classList.toggle('active', p.id === `panel-${tab}`);
      });

      if (tab === 'motion' && state.motionSource === 'idle') {
        drawMotionPuppet({ yaw: 0, pitch: 0, roll: 0, smile: 0, mouth: 0, blink: 0, brow: 0 });
      }
      if (tab !== 'faceswap' && state.swapMode === 'camera') {
        setSwapMode('photo');
      }
    });
  });

  // Face Swap Mode buttons
  $('modePhotoBtn').addEventListener('click', () => setSwapMode('photo'));
  $('modeCameraBtn').addEventListener('click', () => setSwapMode('camera'));

  // Mesh overlay toggle
  $('toggleMeshBtn').addEventListener('click', (e) => {
    state.showMesh = !state.showMesh;
    const btn = e.currentTarget;
    btn.classList.toggle('active', state.showMesh);
    btn.setAttribute('aria-pressed', String(state.showMesh));
    if (state.swapMode === 'photo') refreshPhotoSwap(false);
  });

  // Flip camera
  $('flipCameraBtn').addEventListener('click', () => {
    state.facingMode = state.facingMode === 'user' ? 'environment' : 'user';
    if (state.swapMode === 'camera') startSwapCamera();
  });

  // Hold to compare original
  const cmpBtn = $('compareBtn');
  const setCompare = (val) => {
    state.comparingOriginal = val;
    if (state.swapMode === 'photo') refreshPhotoSwap(false);
  };
  cmpBtn.addEventListener('pointerdown', () => setCompare(true));
  cmpBtn.addEventListener('pointerup', () => setCompare(false));
  cmpBtn.addEventListener('pointerleave', () => setCompare(false));

  // Capture / Download / Record
  $('swapCaptureBtn').addEventListener('click', () => {
    downloadCanvasPNG(swapCanvas, `swapmotion_face_${Date.now()}.png`);
  });
  $('swapDownloadBtn').addEventListener('click', () => {
    downloadCanvasPNG(swapCanvas, `swapmotion_face_${Date.now()}.png`);
  });
  $('swapRecordBtn').addEventListener('click', (e) => {
    toggleRecording(swapCanvas, e.currentTarget, 'swapRecorder');
  });

  // Upload source face
  $('sourceFaceInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataURL(file);
    $('sourceFaceThumb').src = dataUrl;
    const img = await loadImage(dataUrl);
    state.sourceImg = img;
    $('swapOverlay').hidden = false;
    await analyzeSourceFace(img);
    $('swapOverlay').hidden = true;
    if (state.swapMode === 'photo') refreshPhotoSwap(false);
  });

  // Upload target photo
  $('targetFaceInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataURL(file);
    $('targetFaceThumb').src = dataUrl;
    state.targetImg = await loadImage(dataUrl);
    setSwapMode('photo');
    await refreshPhotoSwap(true);
  });

  // Swap source <-> target direction
  $('swapFacesBtn').addEventListener('click', async () => {
    if (!state.sourceImg || !state.targetImg) return;
    const tmpImg = state.sourceImg;
    state.sourceImg = state.targetImg;
    state.targetImg = tmpImg;
    const tmpSrc = $('sourceFaceThumb').src;
    $('sourceFaceThumb').src = $('targetFaceThumb').src;
    $('targetFaceThumb').src = tmpSrc;
    $('swapOverlay').hidden = false;
    await analyzeSourceFace(state.sourceImg);
    await refreshPhotoSwap(true);
    $('swapOverlay').hidden = true;
  });

  // Sliders
  $('blendSlider').addEventListener('input', (e) => {
    state.blend = e.target.value / 100;
    $('blendValue').textContent = `${e.target.value}%`;
    if (state.swapMode === 'photo') refreshPhotoSwap(false);
  });
  $('toneSlider').addEventListener('input', (e) => {
    state.toneMatch = e.target.value / 100;
    $('toneValue').textContent = `${e.target.value}%`;
    if (state.swapMode === 'photo') refreshPhotoSwap(false);
  });
  $('featherSlider').addEventListener('input', (e) => {
    state.feather = Number(e.target.value);
    $('featherValue').textContent = `${e.target.value}px`;
    if (state.swapMode === 'photo') refreshPhotoSwap(false);
  });

  // Motion controls
  $('motionModePuppet').addEventListener('click', () => {
    state.motionMode = 'puppet';
    $('motionModePuppet').classList.add('active');
    $('motionModeBody').classList.remove('active');
    if (state.motionSource === 'idle') {
      drawMotionPuppet({ yaw: 0, pitch: 0, roll: 0, smile: 0, mouth: 0, blink: 0, brow: 0 });
    } else if (state.motionSource === 'camera' || state.motionSource === 'video') {
      runMotionMediaLoop(state.motionSource);
    }
  });

  $('motionModeBody').addEventListener('click', () => {
    state.motionMode = 'body';
    $('motionModeBody').classList.add('active');
    $('motionModePuppet').classList.remove('active');
    if (state.motionSource === 'idle') {
      drawBodyRig(makeProceduralPose(0));
    } else if (state.motionSource === 'camera' || state.motionSource === 'video') {
      runMotionMediaLoop(state.motionSource);
    }
  });

  $('motionSkeletonBtn').addEventListener('click', (e) => {
    state.showSkeleton = !state.showSkeleton;
    e.currentTarget.classList.toggle('active', state.showSkeleton);
    e.currentTarget.setAttribute('aria-pressed', String(state.showSkeleton));
    if (state.motionSource === 'idle') {
      if (state.motionMode === 'body') drawBodyRig(makeProceduralPose(0));
      else drawMotionPuppet({ yaw: 0, pitch: 0, roll: 0, smile: 0, mouth: 0, blink: 0, brow: 0 });
    }
  });

  $('startMotionCamBtn').addEventListener('click', startMotionCamera);
  $('motionDemoBtn').addEventListener('click', startDemoMotion);
  $('motionStopBtn').addEventListener('click', stopMotion);
  $('motionRecordBtn').addEventListener('click', (e) => {
    toggleRecording(motionCanvas, e.currentTarget, 'motionRecorder');
  });

  $('motionVideoInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopMotion();
    const url = URL.createObjectURL(file);
    motionVideo.src = url;
    await motionVideo.play();
    await runMotionMediaLoop('video');
  });

  $('motionCharInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataURL(file);
    $('motionCharThumb').src = dataUrl;
    const img = await loadImage(dataUrl);
    state.motionCharImg = img;
    $('motionOverlay').hidden = false;
    await analyzeMotionChar(img);
    $('motionOverlay').hidden = true;
    if (state.motionSource === 'idle') {
      if (state.motionMode === 'body') drawBodyRig(makeProceduralPose(0));
      else drawMotionPuppet({ yaw: 0, pitch: 0, roll: 0, smile: 0, mouth: 0, blink: 0, brow: 0 });
    }
  });

  $('motionGainSlider').addEventListener('input', (e) => {
    state.motionGain = e.target.value / 100;
    $('motionGainValue').textContent = `${state.motionGain.toFixed(1)}x`;
  });

  // Cloud AI tab
  document.querySelectorAll('.engine-option').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.engine-option').forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      const engine = card.dataset.engine;
      state.cloudEngine = engine;
      $('openSpaceLink').href = CLOUD_ENGINES[engine].url;
    });
  });

  $('cloudImageInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    state.cloudImageFile = file;
    $('cloudImagePreview').src = URL.createObjectURL(file);
  });

  $('cloudVideoInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    state.cloudVideoFile = file;
    const pv = $('cloudVideoPreview');
    pv.src = URL.createObjectURL(file);
    pv.hidden = false;
    pv.play().catch(() => {});
    $('cloudVideoPlaceholder').hidden = true;
  });

  $('cloudGenerateBtn').addEventListener('click', runCloudVideo);

  // PWA Install prompt
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    $('installBtn').hidden = false;
  });
  $('installBtn').addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    $('installBtn').hidden = true;
  });
}

// -------------------- Initialization --------------------
async function init() {
  applyLanguage('ml');
  wireEvents();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Load default demo portraits immediately so stage looks alive on first open
  try {
    const [srcImg, tgtImg] = await Promise.all([
      loadImage('./assets/demo_source.jpg'),
      loadImage('./assets/demo_target.jpg')
    ]);
    state.sourceImg = srcImg;
    state.targetImg = tgtImg;
    state.motionCharImg = srcImg;

    // Paint initial frame instantly before WASM downloads
    drawCover(swapCtx, tgtImg, swapCanvas.width, swapCanvas.height, false);
    drawCover(motionCtx, srcImg, motionCanvas.width, motionCanvas.height, false);

    // Run MediaPipe face landmark detection
    $('swapOverlay').hidden = false;
    await analyzeSourceFace(srcImg);
    await refreshPhotoSwap(true);
    state.motionCharLandmarks = state.sourceLandmarks;
    state.motionCharTriangles = state.sourceTriangles;
    $('swapOverlay').hidden = true;

    if (state.aiAvailable) setGlobalStatus('', 'statusReady');
  } catch (err) {
    console.warn('Init error:', err);
    $('swapOverlay').hidden = true;
    setGlobalStatus('error', 'statusError');
  }
}

init();
