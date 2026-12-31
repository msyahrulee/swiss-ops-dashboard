/* ==========================================================================
   Vektor Ops — Dynamic SVG Visualizations
   1. Dot-Matrix Histogram (interactive columns, "now" lime marker & tooltip)
   2. Barcode / Sparkline Vertical Lines (interactive hover tooltip)
   ========================================================================== */

(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function createSvgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  /**
   * Renders the Dot-Matrix Histogram dynamically into #dotMatrixSvg
   */
  function renderDotMatrixHistogram(rangeData) {
    const svg = document.getElementById('dotMatrixSvg');
    const stage = document.getElementById('dotMatrixStage');
    const tooltip = document.getElementById('dotMatrixTooltip');
    const tooltipTime = document.getElementById('tooltipTime');
    const tooltipVal = document.getElementById('tooltipVal');
    const tooltipSub = document.getElementById('tooltipSub');

    if (!svg || !stage || !rangeData) return;

    svg.innerHTML = '';

    const slots = rangeData.slots;
    const count = slots.length;
    const maxRuns = Math.max(...slots.map((s) => s.runs), 1);

    // Coordinate space (crisp vector scaling)
    const width = 760;
    const height = 184;
    const padLeft = 8;
    const padRight = 8;
    const padTop = 10;
    const padBottom = 26;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;

    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.setAttribute('preserveAspectRatio', 'none');

    const maxRows = 16;
    const colStep = plotW / count;
    const rowStep = plotH / maxRows;
    const dotR = count > 40 ? 2.45 : 2.9;

    // Subtle baseline hairline
    svg.appendChild(
      createSvgEl('line', {
        x1: padLeft,
        y1: padTop + plotH + 4,
        x2: width - padRight,
        y2: padTop + plotH + 4,
        stroke: '#E2E4E7',
        'stroke-width': 1
      })
    );

    // Layer for hover crosshair & "now" vertical indicator
    const indicatorLayer = createSvgEl('g', { class: 'dm-indicator-layer' });
    const dotsLayer = createSvgEl('g', { class: 'dm-dots-layer' });
    const hitLayer = createSvgEl('g', { class: 'dm-hit-layer' });
    const axisLayer = createSvgEl('g', { class: 'dm-axis-layer' });

    svg.appendChild(indicatorLayer);
    svg.appendChild(dotsLayer);
    svg.appendChild(axisLayer);
    svg.appendChild(hitLayer);

    const colCoords = [];

    slots.forEach((slot, i) => {
      const cx = padLeft + colStep * (i + 0.5);
      const numDots = Math.max(1, Math.round((slot.runs / maxRuns) * maxRows));
      const isFuture = i > rangeData.nowIndex;
      const isNow = i === rangeData.nowIndex;

      const colGroup = createSvgEl('g', {
        class: 'dm-col',
        'data-index': i
      });

      let topY = padTop + plotH;

      for (let r = 0; r < numDots; r++) {
        const cy = padTop + plotH - (r + 0.5) * rowStep;
        if (r === numDots - 1) topY = cy;

        const isTopNowDot = isNow && r === numDots - 1;
        let fill = '#111214';
        let stroke = 'none';
        let strokeW = 0;

        if (isFuture) {
          fill = '#D7DADF';
        } else if (isTopNowDot) {
          fill = '#E2FF66';
          stroke = '#111214';
          strokeW = 1.4;
        }

        const circle = createSvgEl('circle', {
          cx: cx.toFixed(2),
          cy: cy.toFixed(2),
          r: isTopNowDot ? (dotR + 1.4).toFixed(2) : dotR.toFixed(2),
          fill,
          stroke,
          'stroke-width': strokeW
        });
        colGroup.appendChild(circle);
      }

      dotsLayer.appendChild(colGroup);
      colCoords.push({ cx, topY, slot, isFuture, isNow, colGroup });

      // Invisible hit target for smooth column hover
      const hitRect = createSvgEl('rect', {
        x: (padLeft + colStep * i).toFixed(2),
        y: 0,
        width: colStep.toFixed(2),
        height: height - padBottom + 4,
        fill: 'transparent',
        style: 'cursor: crosshair;'
      });

      hitRect.addEventListener('mouseenter', () => focusColumn(i, true));
      hitRect.addEventListener('focus', () => focusColumn(i, true));
      hitLayer.appendChild(hitRect);
    });

    // X-Axis Labels
    rangeData.axisLabels.forEach(({ index, label }) => {
      const clamped = Math.min(index, count - 1);
      const x = padLeft + colStep * (clamped + 0.5);
      let anchor = 'middle';
      if (clamped === 0) anchor = 'start';
      if (clamped === count - 1) anchor = 'end';

      const text = createSvgEl('text', {
        x: x.toFixed(2),
        y: height - 4,
        'text-anchor': anchor,
        fill: '#6B7280',
        'font-size': 10.5,
        'font-family': 'Inter, sans-serif'
      });
      text.textContent = label;
      axisLayer.appendChild(text);
    });

    // Vertical "Now" / Active indicator line + lime halo dot
    const activeLine = createSvgEl('line', {
      x1: 0,
      y1: 0,
      x2: 0,
      y2: padTop + plotH + 4,
      stroke: '#111214',
      'stroke-width': 1,
      'stroke-dasharray': '2.5 2.5'
    });
    const activeHalo = createSvgEl('circle', {
      cx: 0,
      cy: 0,
      r: dotR + 3.6,
      fill: 'rgba(226, 255, 102, 0.45)',
      stroke: '#111214',
      'stroke-width': 1.1
    });

    indicatorLayer.appendChild(activeLine);
    indicatorLayer.appendChild(activeHalo);

    function focusColumn(index, isHover) {
      const item = colCoords[index];
      if (!item) return;

      activeLine.setAttribute('x1', item.cx.toFixed(2));
      activeLine.setAttribute('x2', item.cx.toFixed(2));
      activeHalo.setAttribute('cx', item.cx.toFixed(2));
      activeHalo.setAttribute('cy', item.topY.toFixed(2));

      // Subtle dim on non-hovered columns when hovering
      colCoords.forEach((c, idx) => {
        if (isHover) {
          c.colGroup.style.opacity = idx === index ? '1' : '0.45';
        } else {
          c.colGroup.style.opacity = '1';
        }
      });

      // Position black tooltip above the active column
      const pct = (item.cx / width) * 100;
      const clampedPct = Math.max(10, Math.min(90, pct));
      tooltip.style.left = `${clampedPct}%`;
      tooltipTime.textContent = item.isNow ? `${item.slot.label} · Now` : item.slot.label;
      tooltipVal.textContent = `${item.slot.runs} runs`;
      tooltipSub.textContent = item.isFuture ? 'projected' : `${item.slot.ok} ok`;
    }

    // Default focus on "now" slot
    focusColumn(rangeData.nowIndex, false);

    // Return to "now" slot when mouse leaves chart
    svg.onmouseleave = () => focusColumn(rangeData.nowIndex, false);
  }

  /**
   * Creates an interactive SVG barcode / thin-line sparkline for a workflow row
   */
  function createBarcodeSparkline(values, wfTitle) {
    const svg = createSvgEl('svg', {
      class: 'barcode-svg',
      viewBox: '0 0 118 24',
      role: 'img',
      'aria-label': `Activity sparkline for ${wfTitle}`
    });

    const maxVal = Math.max(...values, 1);
    const barCount = values.length;
    const step = 118 / barCount;
    const tooltip = document.getElementById('sparkTooltip');

    values.forEach((val, idx) => {
      const x = idx * step + step * 0.5;
      const h = val === 0 ? 2 : Math.max(3, Math.round((val / maxVal) * 20));
      const y1 = 22 - h;
      const y2 = 22;

      const isRecent = idx >= barCount - 4;
      const strokeColor = val === 0 ? '#E2E4E7' : isRecent ? '#111214' : '#7C828D';

      const line = createSvgEl('line', {
        x1: x.toFixed(1),
        y1: y1.toFixed(1),
        x2: x.toFixed(1),
        y2: y2.toFixed(1),
        stroke: strokeColor,
        'stroke-width': 1.8,
        'stroke-linecap': 'round'
      });

      const hit = createSvgEl('rect', {
        x: (idx * step).toFixed(1),
        y: 0,
        width: step.toFixed(1),
        height: 24,
        fill: 'transparent',
        style: 'cursor: pointer;'
      });

      hit.addEventListener('mouseenter', (e) => {
        line.setAttribute('stroke', '#111214');
        line.setAttribute('stroke-width', '2.4');
        if (tooltip) {
          tooltip.textContent = `Slot #${idx + 1} · ${val} runs`;
          tooltip.hidden = false;
          const rect = e.target.getBoundingClientRect();
          tooltip.style.left = `${rect.left + rect.width / 2}px`;
          tooltip.style.top = `${rect.top - 6}px`;
        }
      });

      hit.addEventListener('mouseleave', () => {
        line.setAttribute('stroke', strokeColor);
        line.setAttribute('stroke-width', '1.8');
        if (tooltip) tooltip.hidden = true;
      });

      svg.appendChild(line);
      svg.appendChild(hit);
    });

    return svg;
  }

  window.OPS_CHARTS = {
    renderDotMatrixHistogram,
    createBarcodeSparkline
  };
})();
