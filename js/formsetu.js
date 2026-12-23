/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SRK_FORMSETU = (() => {
  const PRESETS = [
    {
      id: 'upsc-photo-sig',
      label: {
        en: 'UPSC / EPFO — Photo & Signature',
        hi: 'UPSC / EPFO — फ़ोटो एवं हस्ताक्षर',
        sa: 'UPSC / EPFO — छायाचित्रं हस्ताक्षरं च'
      },
      spec: '350×350 px · 20–300 KB',
      width: 350, height: 350, minKB: 20, maxKB: 300, format: 'image/jpeg', fit: 'contain'
    },
    {
      id: 'state-psc-photo',
      label: {
        en: 'State PSC (BPSC / UPPSC) — Photo',
        hi: 'राज्य PSC (BPSC / UPPSC) — फ़ोटो',
        sa: 'राज्य-PSC (BPSC / UPPSC) — छायाचित्रम्'
      },
      spec: '200×230 px · 20–50 KB',
      width: 200, height: 230, minKB: 20, maxKB: 50, format: 'image/jpeg', fit: 'contain'
    },
    {
      id: 'state-psc-sig',
      label: {
        en: 'State PSC (BPSC / UPPSC) — Signature',
        hi: 'राज्य PSC (BPSC / UPPSC) — हस्ताक्षर',
        sa: 'राज्य-PSC (BPSC / UPPSC) — हस्ताक्षरम्'
      },
      spec: '140×60 px · 10–20 KB',
      width: 140, height: 60, minKB: 10, maxKB: 20, format: 'image/jpeg', fit: 'contain'
    },
    {
      id: 'ssc-rrb-nta-photo',
      label: {
        en: 'SSC / RRB / NTA / UGC-NET — Photo',
        hi: 'SSC / रेलवे / NTA / UGC-NET — फ़ोटो',
        sa: 'SSC / RRB / NTA / UGC-NET — छायाचित्रम्'
      },
      spec: '200×230 px · 20–50 KB',
      width: 200, height: 230, minKB: 20, maxKB: 50, format: 'image/jpeg', fit: 'contain'
    },
    {
      id: 'ssc-rrb-nta-sig',
      label: {
        en: 'SSC / RRB / NTA / UGC-NET — Signature',
        hi: 'SSC / रेलवे / NTA / UGC-NET — हस्ताक्षर',
        sa: 'SSC / RRB / NTA / UGC-NET — हस्ताक्षरम्'
      },
      spec: '140×60 px · 10–20 KB',
      width: 140, height: 60, minKB: 10, maxKB: 20, format: 'image/jpeg', fit: 'contain'
    },
    {
      id: 'ibps-photo',
      label: {
        en: 'IBPS / SBI Banking — Photo',
        hi: 'IBPS / SBI बैंकिंग — फ़ोटो',
        sa: 'IBPS / SBI बैंकिंग — छायाचित्रम्'
      },
      spec: '200×230 px · 20–50 KB',
      width: 200, height: 230, minKB: 20, maxKB: 50, format: 'image/jpeg', fit: 'contain'
    },
    {
      id: 'ibps-sig',
      label: {
        en: 'IBPS / SBI Banking — Signature',
        hi: 'IBPS / SBI बैंकिंग — हस्ताक्षर',
        sa: 'IBPS / SBI बैंकिंग — हस्ताक्षरम्'
      },
      spec: '140×60 px · 10–20 KB',
      width: 140, height: 60, minKB: 10, maxKB: 20, format: 'image/jpeg', fit: 'contain'
    },
    {
      id: 'ibps-thumb',
      label: {
        en: 'IBPS / SBI — Left Thumb Impression',
        hi: 'IBPS / SBI — बायाँ अंगूठा निशान',
        sa: 'IBPS / SBI — वामाङ्गुष्ठ-चिह्नम्'
      },
      spec: '240×240 px · 20–50 KB',
      width: 240, height: 240, minKB: 20, maxKB: 50, format: 'image/jpeg', fit: 'contain'
    },
    {
      id: 'ibps-decl',
      label: {
        en: 'IBPS / SBI — Handwritten Declaration',
        hi: 'IBPS / SBI — हस्तलिखित घोषणा',
        sa: 'IBPS / SBI — हस्तलिखित-घोषणा'
      },
      spec: '800×400 px · 50–100 KB',
      width: 800, height: 400, minKB: 50, maxKB: 100, format: 'image/jpeg', fit: 'contain'
    },
    {
      id: 'custom',
      label: {
        en: 'Custom Size & KB',
        hi: 'कस्टम आकार एवं KB',
        sa: 'ऐच्छिक-आयामः KB च'
      },
      spec: 'Custom W×H · JPG / PNG',
      width: 300, height: 300, minKB: 10, maxKB: 100, format: 'image/jpeg', fit: 'contain'
    }
  ];

  let activePresetId = 'upsc-photo-sig';
  let sourceImage = null;
  let sourceFileInfo = null;
  let outputBlob = null;
  let outputDataUrl = '';
  let lastLang = 'hi';

  function formatKB(bytes) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  function t(key, vars) {
    return window.SRK_I18N.t(lastLang, key, vars);
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), type, quality);
    });
  }

  function drawFitted(ctx, img, targetW, targetH, fitMode) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetW, targetH);

    if (fitMode === 'stretch') {
      ctx.drawImage(img, 0, 0, targetW, targetH);
      return;
    }

    const srcRatio = img.width / img.height;
    const dstRatio = targetW / targetH;
    let dw = targetW;
    let dh = targetH;
    let dx = 0;
    let dy = 0;

    if (fitMode === 'cover') {
      if (srcRatio > dstRatio) {
        dh = targetH;
        dw = targetH * srcRatio;
        dx = (targetW - dw) / 2;
      } else {
        dw = targetW;
        dh = targetW / srcRatio;
        dy = (targetH - dh) / 2;
      }
      ctx.drawImage(img, dx, dy, dw, dh);
      return;
    }

    // contain with crisp white margin (safe for exam portals)
    if (srcRatio > dstRatio) {
      dw = targetW;
      dh = targetW / srcRatio;
      dy = (targetH - dh) / 2;
    } else {
      dh = targetH;
      dw = targetH * srcRatio;
      dx = (targetW - dw) / 2;
    }
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  async function compressToTargetKB(canvas, format, maxKB, minKB) {
    const maxBytes = maxKB * 1024;
    if (format === 'image/png') {
      const pngBlob = await canvasToBlob(canvas, 'image/png');
      return { blob: pngBlob, quality: 1, hitTarget: pngBlob.size <= maxBytes, belowMin: pngBlob.size < minKB * 1024 };
    }

    // Start high; if already under maxBytes, keep high quality (0.96)
    let highBlob = await canvasToBlob(canvas, 'image/jpeg', 0.96);
    if (highBlob.size <= maxBytes) {
      return { blob: highBlob, quality: 0.96, hitTarget: true, belowMin: highBlob.size < minKB * 1024 };
    }

    // Binary search JPEG quality between 0.08 and 0.96 to maximize clarity within target maxKB
    let low = 0.08;
    let high = 0.96;
    let bestBlob = null;
    let bestQ = low;

    for (let i = 0; i < 12; i++) {
      const mid = (low + high) / 2;
      const blob = await canvasToBlob(canvas, 'image/jpeg', mid);
      if (blob.size <= maxBytes) {
        bestBlob = blob;
        bestQ = mid;
        low = mid;
      } else {
        high = mid;
      }
    }

    if (!bestBlob) {
      const floorBlob = await canvasToBlob(canvas, 'image/jpeg', 0.06);
      return { blob: floorBlob, quality: 0.06, hitTarget: floorBlob.size <= maxBytes, belowMin: false };
    }

    return {
      blob: bestBlob,
      quality: bestQ,
      hitTarget: true,
      belowMin: bestBlob.size < minKB * 1024
    };
  }

  async function processCurrentImage() {
    const statusEl = document.getElementById('fsStatus');
    const afterBox = document.getElementById('fsAfterPreview');
    const afterMeta = document.getElementById('fsAfterMeta');
    const downloadBtn = document.getElementById('fsDownloadBtn');

    if (!sourceImage) {
      statusEl.className = 'badge badge-warn';
      statusEl.textContent = t('noImageYet');
      return;
    }

    const width = Math.max(40, Math.min(2400, Number(document.getElementById('fsWidth').value) || 200));
    const height = Math.max(40, Math.min(2400, Number(document.getElementById('fsHeight').value) || 230));
    const maxKB = Math.max(5, Math.min(5000, Number(document.getElementById('fsMaxKB').value) || 50));
    const minKB = Math.max(0, Math.min(maxKB, Number(document.getElementById('fsMinKB').value) || 0));
    const format = document.getElementById('fsFormat').value || 'image/jpeg';
    const fitMode = document.getElementById('fsFitMode').value || 'contain';

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    drawFitted(ctx, sourceImage, width, height, fitMode);

    const result = await compressToTargetKB(canvas, format, maxKB, minKB);
    outputBlob = result.blob;

    if (outputDataUrl) {
      URL.revokeObjectURL(outputDataUrl);
    }
    outputDataUrl = URL.createObjectURL(outputBlob);

    afterBox.innerHTML = '';
    const imgEl = document.createElement('img');
    imgEl.src = outputDataUrl;
    imgEl.alt = t('afterLabel');
    afterBox.appendChild(imgEl);

    const fmtLabel = format === 'image/png' ? 'PNG' : `JPG (Q=${Math.round(result.quality * 100)}%)`;
    afterMeta.textContent = `${t('dimensionsLabel')}: ${width}×${height} px · ${t('fileSizeLabel')}: ${formatKB(outputBlob.size)} · ${fmtLabel}`;

    if (!result.hitTarget) {
      statusEl.className = 'badge badge-bad';
      statusEl.textContent = t('sizeWarnLarge');
    } else if (result.belowMin) {
      statusEl.className = 'badge badge-warn';
      statusEl.textContent = t('sizeWarnSmall');
    } else {
      statusEl.className = 'badge badge-ok';
      statusEl.textContent = t('sizeSuccess');
    }

    downloadBtn.disabled = false;
  }

  function loadFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      window.SRK_APP.toast(t('uploadHint'), 'warn');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        sourceImage = img;
        sourceFileInfo = {
          name: file.name,
          size: file.size,
          width: img.width,
          height: img.height
        };
        const beforeBox = document.getElementById('fsBeforePreview');
        beforeBox.innerHTML = '';
        const preview = document.createElement('img');
        preview.src = e.target.result;
        preview.alt = t('beforeLabel');
        beforeBox.appendChild(preview);

        document.getElementById('fsBeforeMeta').textContent =
          `${t('dimensionsLabel')}: ${img.width}×${img.height} px · ${t('fileSizeLabel')}: ${formatKB(file.size)}`;

        processCurrentImage();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  function applyPreset(presetId) {
    const preset = PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    activePresetId = preset.id;

    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preset === preset.id);
    });

    if (preset.id !== 'custom') {
      document.getElementById('fsWidth').value = preset.width;
      document.getElementById('fsHeight').value = preset.height;
      document.getElementById('fsMinKB').value = preset.minKB;
      document.getElementById('fsMaxKB').value = preset.maxKB;
      document.getElementById('fsFormat').value = preset.format;
      document.getElementById('fsFitMode').value = preset.fit;
    }

    if (sourceImage) {
      processCurrentImage();
    }
  }

  function renderPresets() {
    const grid = document.getElementById('fsPresetGrid');
    if (!grid) return;
    grid.innerHTML = '';
    PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `preset-btn${p.id === activePresetId ? ' active' : ''}`;
      btn.dataset.preset = p.id;
      const lbl = p.label[lastLang] || p.label.en;
      btn.innerHTML = `<strong>${escapeHtml(lbl)}</strong><span>${escapeHtml(p.spec)}</span>`;
      btn.addEventListener('click', () => applyPreset(p.id));
      grid.appendChild(btn);
    });
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function downloadOutput() {
    if (!outputBlob) return;
    const ext = document.getElementById('fsFormat').value === 'image/png' ? 'png' : 'jpg';
    const base = (sourceFileInfo ? sourceFileInfo.name.replace(/\.[^.]+$/, '') : 'formsetu');
    const a = document.createElement('a');
    a.href = outputDataUrl;
    a.download = `${base}-${activePresetId}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function init(lang) {
    lastLang = lang;
    renderPresets();
    applyPreset(activePresetId);

    const fileInput = document.getElementById('fsFileInput');
    const dropzone = document.getElementById('fsDropzone');

    document.getElementById('fsChooseBtn').addEventListener('click', () => fileInput.click());
    dropzone.addEventListener('click', (e) => {
      if (e.target.id !== 'fsChooseBtn') fileInput.click();
    });
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) loadFile(file);
    });

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) loadFile(file);
      e.target.value = '';
    });

    document.getElementById('fsProcessBtn').addEventListener('click', processCurrentImage);
    document.getElementById('fsDownloadBtn').addEventListener('click', downloadOutput);

    ['fsWidth', 'fsHeight', 'fsMinKB', 'fsMaxKB', 'fsFormat', 'fsFitMode'].forEach((id) => {
      document.getElementById(id).addEventListener('change', () => {
        activePresetId = 'custom';
        document.querySelectorAll('.preset-btn').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.preset === 'custom');
        });
      });
    });
  }

  function setLanguage(lang) {
    lastLang = lang;
    renderPresets();
    if (sourceFileInfo) {
      document.getElementById('fsBeforeMeta').textContent =
        `${t('dimensionsLabel')}: ${sourceFileInfo.width}×${sourceFileInfo.height} px · ${t('fileSizeLabel')}: ${formatKB(sourceFileInfo.size)}`;
    }
    if (outputBlob) {
      processCurrentImage();
    }
  }

  return { init, setLanguage, PRESETS, processCurrentImage };
})();
