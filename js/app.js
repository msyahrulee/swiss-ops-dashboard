/* ==========================================================================
   Vektor Ops — Application Controller & Interactivity
   ========================================================================== */

(function () {
  const DATA = window.OPS_DATA;
  const CHARTS = window.OPS_CHARTS;

  // Application State
  const state = {
    range: 'today',          // 'today' | '7d' | '30d'
    workflowTab: 'active',   // 'active' | 'paused' | 'drafts'
    searchQuery: '',
    unitFilter: null,        // string | null
    liveFilter: null,        // 'running' | 'queued' | 'failed' | null
    activeNav: 'overview',
    workflows: JSON.parse(JSON.stringify(DATA.workflows)),
    approvals: JSON.parse(JSON.stringify(DATA.approvals)),
    initialApprovals: JSON.parse(JSON.stringify(DATA.approvals))
  };

  // Thin-line Lucide-style SVG icons (stroke-width 1.5)
  const WF_ICONS = {
    invoice: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16l3-2 3 2 3-2 3 2 3-2V8z"/><path d="M14 2v6h6"/><path d="M8 12h8"/><path d="M8 16h5"/></svg>`,
    truck: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4V5H2v12h3"/><path d="M14 8h4l4 4v5h-3"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>`,
    building: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 21v-4h6v4"/><path d="M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01"/></svg>`,
    shield: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9.5 12l2 2 3.5-4"/></svg>`,
    cart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6L5 3H2"/><circle cx="9" cy="19" r="1.5"/><circle cx="18" cy="19" r="1.5"/></svg>`,
    ledger: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8M8 11h6"/></svg>`
  };

  /* ------------------------------------------------------------------------
     INITIALIZATION
  ------------------------------------------------------------------------ */
  function init() {
    renderDateSubtitle();
    renderFolderTree();
    renderRunsCard(state.range);
    renderWorkflows();
    renderApprovals();
    syncCounters();
    bindEvents();
  }

  function renderDateSubtitle() {
    const el = document.getElementById('pageSubtitle');
    if (!el) return;
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(now);
    el.textContent = `${formatted} · All operational pipelines nominal`;
  }

  /* ------------------------------------------------------------------------
     SIDEBAR FOLDER TREE
  ------------------------------------------------------------------------ */
  function renderFolderTree() {
    const container = document.getElementById('folderTree');
    if (!container) return;
    container.innerHTML = '';

    DATA.folders.forEach((folder) => {
      const branch = document.createElement('div');
      branch.className = `folder-branch${folder.open ? ' is-open' : ''}`;

      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'folder-toggle';
      toggleBtn.type = 'button';
      toggleBtn.innerHTML = `
        <span class="folder-toggle-left">
          <svg class="folder-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 18l6-6-6-6"/>
          </svg>
          <span>${escapeHtml(folder.name)}</span>
        </span>
        <span class="nav-counter">${folder.count}</span>
      `;
      toggleBtn.addEventListener('click', () => {
        branch.classList.toggle('is-open');
      });

      const childrenWrap = document.createElement('div');
      childrenWrap.className = 'folder-children';

      folder.children.forEach((child) => {
        const leaf = document.createElement('button');
        leaf.type = 'button';
        leaf.className = `folder-leaf${state.unitFilter === child.id ? ' is-active' : ''}`;
        leaf.dataset.unit = child.id;
        leaf.innerHTML = `
          <span>${escapeHtml(child.name)}</span>
          <span class="nav-counter">${child.count}</span>
        `;
        leaf.addEventListener('click', () => {
          state.liveFilter = null;
          state.unitFilter = state.unitFilter === child.id ? null : child.id;
          updateActiveFilterPill();
          highlightSidebarFilters();
          renderWorkflows(true);
          closeMobileDrawer();
        });
        childrenWrap.appendChild(leaf);
      });

      branch.appendChild(toggleBtn);
      branch.appendChild(childrenWrap);
      container.appendChild(branch);
    });
  }

  /* ------------------------------------------------------------------------
     ROW 1: RUNS CARD + DOT-MATRIX HISTOGRAM
  ------------------------------------------------------------------------ */
  function renderRunsCard(rangeKey) {
    const d = DATA.ranges[rangeKey];
    if (!d) return;

    document.getElementById('runsCardTitle').textContent = d.cardTitle;
    animateNumber(document.getElementById('kpiTotalRuns'), d.totalRuns);
    document.getElementById('kpiDeltaText').innerHTML = `
      <span class="delta-arrow" aria-hidden="true">↗</span>
      <span>${escapeHtml(d.deltaText)}</span>
    `;
    document.getElementById('statSuccessRate').textContent = d.successRate;
    document.getElementById('statMedianRun').textContent = d.medianRun;
    document.getElementById('statPeak').textContent = d.peak;
    document.getElementById('chartCaption').textContent = d.caption;
    document.getElementById('runsInsightText').textContent = d.insight;

    CHARTS.renderDotMatrixHistogram(d);
  }

  function animateNumber(el, target) {
    if (!el) return;
    const startVal = parseInt(el.textContent.replace(/[^\d]/g, ''), 10) || 0;
    const duration = 220;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      el.textContent = current.toLocaleString('en-US');
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     ROW 2 LEFT: WORKFLOWS LIST + BARCODE SPARKLINES
  ------------------------------------------------------------------------ */
  function getFilteredWorkflows() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.workflows.filter((wf) => {
      if (!state.unitFilter && !state.liveFilter && !q) {
        if (wf.tab !== state.workflowTab) return false;
      } else {
        // When filtering by search/unit/live, still respect tab unless empty
        if (!state.liveFilter && wf.tab !== state.workflowTab && !q && !state.unitFilter) return false;
      }
      if (state.unitFilter && wf.unit !== state.unitFilter) return false;
      if (state.liveFilter && wf.liveState !== state.liveFilter) return false;
      if (q) {
        const hay = `${wf.title} ${wf.desc} ${wf.unit} ${wf.status}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderWorkflows(withTransition) {
    const list = document.getElementById('workflowList');
    const countBadge = document.getElementById('workflowsVisibleCount');
    if (!list) return;

    const doRender = () => {
      const items = getFilteredWorkflows();
      countBadge.textContent = items.length;
      list.innerHTML = '';

      if (items.length === 0) {
        list.innerHTML = `
          <li class="empty-state">
            <div class="empty-state-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>
              </svg>
            </div>
            <div class="empty-state-title">No matching workflows</div>
            <div class="empty-state-sub">Adjust your search term, unit filter, or switch tabs to view other pipelines.</div>
          </li>
        `;
        return;
      }

      items.forEach((wf) => {
        const li = document.createElement('li');
        li.className = 'workflow-row';

        const badgeClass = wf.attention
          ? 'status-badge status-badge-attention'
          : wf.tab === 'active'
            ? 'status-badge'
            : 'status-badge status-badge-muted';

        li.innerHTML = `
          <div class="wf-main">
            <div class="wf-icon" aria-hidden="true">${WF_ICONS[wf.icon] || WF_ICONS.ledger}</div>
            <div class="wf-info">
              <div class="wf-title-row">
                <span class="wf-title">${escapeHtml(wf.title)}</span>
                <span class="wf-unit-tag">${escapeHtml(wf.unit)}</span>
              </div>
              <div class="wf-desc">${escapeHtml(wf.desc)}</div>
            </div>
          </div>
          <div class="wf-spark-cell">
            <div class="wf-spark-mount"></div>
            <div class="wf-spark-meta">${wf.runsToday} runs · ${escapeHtml(wf.lastRun)}</div>
          </div>
          <div class="wf-status-cell">
            <span class="${badgeClass}">
              <span class="status-dot" aria-hidden="true"></span>
              ${escapeHtml(wf.status)}
            </span>
          </div>
        `;

        const mount = li.querySelector('.wf-spark-mount');
        mount.appendChild(CHARTS.createBarcodeSparkline(wf.spark, wf.title));
        list.appendChild(li);
      });
    };

    if (withTransition) {
      list.classList.add('is-switching');
      setTimeout(() => {
        doRender();
        list.classList.remove('is-switching');
      }, 110);
    } else {
      doRender();
    }
  }

  /* ------------------------------------------------------------------------
     ROW 2 RIGHT: "NEEDS YOU" APPROVAL QUEUE
  ------------------------------------------------------------------------ */
  function renderApprovals() {
    const container = document.getElementById('approvalList');
    if (!container) return;

    container.innerHTML = '';

    if (state.approvals.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 13l4 4L19 7"/>
            </svg>
          </div>
          <div class="empty-state-title">All caught up</div>
          <div class="empty-state-sub">Zero pending approvals require your decision right now.</div>
          <button type="button" class="btn-outline" id="restoreQueueBtn" style="margin-top:6px;height:30px;font-size:12px;">
            Restore sample queue
          </button>
        </div>
      `;
      const restoreBtn = document.getElementById('restoreQueueBtn');
      if (restoreBtn) {
        restoreBtn.addEventListener('click', () => {
          state.approvals = JSON.parse(JSON.stringify(state.initialApprovals));
          renderApprovals();
          syncCounters();
          showToast('Sample approval queue restored.');
        });
      }
      return;
    }

    state.approvals.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'approval-card';
      card.dataset.id = item.id;

      card.innerHTML = `
        <div class="approval-top">
          <span class="${item.urgent ? 'approval-priority' : ''}">${escapeHtml(item.category)}</span>
          <span>${escapeHtml(item.timeAgo)}</span>
        </div>
        <div class="approval-title">${escapeHtml(item.title)}</div>
        <div class="approval-meta">
          <span>${escapeHtml(item.requester)}</span>
          <span class="approval-amount">${escapeHtml(item.amount)}</span>
        </div>
        <div class="approval-actions">
          <button type="button" class="btn-approve" data-action="approve">Approve</button>
          <button type="button" class="btn-decline" data-action="decline">Decline</button>
        </div>
      `;

      card.querySelector('[data-action="approve"]').addEventListener('click', () => {
        handleApprovalDecision(item.id, 'Approved', card);
      });
      card.querySelector('[data-action="decline"]').addEventListener('click', () => {
        handleApprovalDecision(item.id, 'Declined', card);
      });

      container.appendChild(card);
    });
  }

  function handleApprovalDecision(id, verb, cardEl) {
    const idx = state.approvals.findIndex((a) => a.id === id);
    if (idx === -1) return;
    const removed = state.approvals[idx];

    // Smooth 180ms exit animation
    cardEl.classList.add('is-leaving');
    setTimeout(() => {
      state.approvals = state.approvals.filter((a) => a.id !== id);
      renderApprovals();
      syncCounters();

      showToast(`${verb}: ${removed.title}`, () => {
        // Undo callback
        state.approvals.splice(Math.min(idx, state.approvals.length), 0, removed);
        renderApprovals();
        syncCounters();
      });
    }, 180);
  }

  /* ------------------------------------------------------------------------
     COUNTERS & UI SYNC
  ------------------------------------------------------------------------ */
  function syncCounters() {
    const pending = state.approvals.length;
    const queueBadge = document.getElementById('approvalQueueCount');
    const sidebarBadge = document.getElementById('sidebarApprovalCount');
    const railDot = document.getElementById('railApprovalDot');
    const wfCount = document.getElementById('sidebarWorkflowCount');

    if (queueBadge) {
      queueBadge.textContent = pending;
      queueBadge.classList.toggle('is-zero', pending === 0);
    }
    if (sidebarBadge) {
      sidebarBadge.textContent = pending;
      sidebarBadge.classList.toggle('is-zero', pending === 0);
    }
    if (railDot) {
      railDot.hidden = pending === 0;
    }
    if (wfCount) {
      wfCount.textContent = state.workflows.length;
    }
  }

  function updateActiveFilterPill() {
    const pill = document.getElementById('activeFilterPill');
    const label = document.getElementById('activeFilterLabel');
    if (!pill || !label) return;

    if (state.unitFilter) {
      label.textContent = `Unit: ${state.unitFilter}`;
      pill.hidden = false;
    } else if (state.liveFilter) {
      label.textContent = `Live: ${state.liveFilter}`;
      pill.hidden = false;
    } else {
      pill.hidden = true;
    }
  }

  function highlightSidebarFilters() {
    document.querySelectorAll('.folder-leaf').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.unit === state.unitFilter);
    });
    document.querySelectorAll('[data-live]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.live === state.liveFilter);
    });
  }

  /* ------------------------------------------------------------------------
     EVENT LISTENERS
  ------------------------------------------------------------------------ */
  function bindEvents() {
    const shell = document.getElementById('appShell');
    const toggleRailBtn = document.getElementById('sidebarToggleRailBtn');
    const collapseBtn = document.getElementById('sidebarCollapseBtn');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const backdrop = document.getElementById('sidebarBackdrop');

    const toggleSidebar = () => {
      if (window.innerWidth <= 960) {
        shell.classList.toggle('is-mobile-drawer-open');
      } else {
        const collapsed = shell.classList.toggle('is-sidebar-collapsed');
        toggleRailBtn.setAttribute('aria-expanded', String(!collapsed));
      }
    };

    toggleRailBtn.addEventListener('click', toggleSidebar);
    collapseBtn.addEventListener('click', toggleSidebar);
    mobileMenuBtn.addEventListener('click', () => shell.classList.add('is-mobile-drawer-open'));
    backdrop.addEventListener('click', closeMobileDrawer);

    // Time range segmented filter (Today | 7 days | 30 days)
    document.querySelectorAll('#timeRangeControl .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const range = btn.dataset.range;
        if (range === state.range) return;
        state.range = range;
        document.querySelectorAll('#timeRangeControl .seg-btn').forEach((b) => {
          const active = b.dataset.range === range;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderRunsCard(range);
      });
    });

    // Workflow Tabs (Active | Paused | Drafts)
    document.querySelectorAll('#workflowTabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        if (tab === state.workflowTab) return;
        state.workflowTab = tab;
        document.querySelectorAll('#workflowTabs .tab-btn').forEach((b) => {
          const active = b.dataset.tab === tab;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderWorkflows(true);
      });
    });

    // Sidebar WORKSPACE navigation
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nav = btn.dataset.nav;
        state.activeNav = nav;
        state.unitFilter = null;
        state.liveFilter = null;
        updateActiveFilterPill();
        highlightSidebarFilters();

        document.querySelectorAll('[data-nav]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.nav === nav);
        });

        const titles = {
          overview: 'Overview',
          workflows: 'Workflows',
          approvals: 'Approvals',
          history: 'Run history'
        };
        document.getElementById('breadcrumbCurrent').textContent = titles[nav] || 'Overview';
        document.getElementById('pageTitle').textContent = titles[nav] || 'Overview';

        // Smooth scroll to relevant section when switching
        if (nav === 'workflows') {
          document.querySelector('.card-workflows')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else if (nav === 'approvals') {
          document.querySelector('.card-approvals')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        renderWorkflows(true);
        closeMobileDrawer();
      });
    });

    // Rail buttons sync
    document.querySelectorAll('.rail-nav .rail-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.rail-nav .rail-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const target = btn.dataset.rail;
        const navMatch = document.querySelector(`[data-nav="${target}"]`);
        if (navMatch) navMatch.click();
      });
    });

    // Sidebar LIVE status filters
    document.querySelectorAll('[data-live]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const live = btn.dataset.live;
        state.unitFilter = null;
        state.liveFilter = state.liveFilter === live ? null : live;
        updateActiveFilterPill();
        highlightSidebarFilters();
        renderWorkflows(true);
        closeMobileDrawer();
      });
    });

    // Clear filter pill
    document.getElementById('clearFilterBtn').addEventListener('click', () => {
      state.unitFilter = null;
      state.liveFilter = null;
      updateActiveFilterPill();
      highlightSidebarFilters();
      renderWorkflows(true);
    });

    // Search input
    const searchInput = document.getElementById('globalSearchInput');
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderWorkflows(false);
    });

    // Refresh telemetry button
    const refreshBtn = document.getElementById('refreshBtn');
    refreshBtn.addEventListener('click', () => {
      refreshBtn.classList.remove('is-spinning');
      void refreshBtn.offsetWidth; // restart animation
      refreshBtn.classList.add('is-spinning');

      // Subtle realistic telemetry tick
      const d = DATA.ranges[state.range];
      d.totalRuns += 1;
      d.slots[d.nowIndex].runs += 1;
      renderRunsCard(state.range);
      showToast('Telemetry synced · 1 new run recorded.');
    });

    // Inspect anomalies link
    document.getElementById('viewRunLogBtn').addEventListener('click', () => {
      state.liveFilter = 'failed';
      state.unitFilter = null;
      updateActiveFilterPill();
      highlightSidebarFilters();
      renderWorkflows(true);
      document.querySelector('.card-workflows')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    // Modal "+ New workflow"
    const modal = document.getElementById('newWorkflowModal');
    const openModal = () => {
      modal.hidden = false;
      setTimeout(() => document.getElementById('wfNameInput').focus(), 20);
    };
    const closeModal = () => {
      modal.hidden = true;
      document.getElementById('newWorkflowForm').reset();
    };

    document.getElementById('newWorkflowBtn').addEventListener('click', openModal);
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
    document.getElementById('cancelModalBtn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.getElementById('newWorkflowForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('wfNameInput').value.trim();
      const desc = document.getElementById('wfDescInput').value.trim();
      const unit = document.getElementById('wfUnitSelect').value;
      const tab = document.getElementById('wfTabSelect').value;
      if (!name || !desc) return;

      const randomSpark = Array.from({ length: 24 }, (_, i) =>
        tab === 'active' ? Math.max(2, Math.round(6 + Math.sin(i / 3) * 6 + Math.random() * 8)) : 0
      );

      state.workflows.unshift({
        id: `wf-${Date.now()}`,
        tab,
        icon: 'ledger',
        title: name,
        desc,
        unit,
        runsToday: tab === 'active' ? 1 : 0,
        lastRun: tab === 'active' ? 'Just now' : tab === 'paused' ? 'Paused' : 'Draft',
        status: tab === 'active' ? 'Running' : tab === 'paused' ? 'Paused' : 'Draft',
        attention: false,
        liveState: 'running',
        spark: randomSpark
      });

      state.workflowTab = tab;
      document.querySelectorAll('#workflowTabs .tab-btn').forEach((b) => {
        const active = b.dataset.tab === tab;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      closeModal();
      syncCounters();
      renderWorkflows(true);
      showToast(`Workflow "${name}" created.`);
    });

    // Keyboard shortcuts: "/" focuses search, "[" toggles sidebar, "Escape" closes modal
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      const inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
        return;
      }
      if (inField) return;

      if (e.key === '/') {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === '[') {
        toggleSidebar();
      } else if (e.key.toLowerCase() === 'r') {
        refreshBtn.click();
      }
    });
  }

  function closeMobileDrawer() {
    document.getElementById('appShell')?.classList.remove('is-mobile-drawer-open');
  }

  /* ------------------------------------------------------------------------
     MINIMALIST TOAST WITH OPTIONAL UNDO
  ------------------------------------------------------------------------ */
  function showToast(message, onUndo) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;

    const item = document.createElement('div');
    item.className = 'toast-item';
    item.innerHTML = `<span>${escapeHtml(message)}</span>`;

    if (typeof onUndo === 'function') {
      const undoBtn = document.createElement('button');
      undoBtn.type = 'button';
      undoBtn.className = 'toast-undo';
      undoBtn.textContent = 'Undo';
      undoBtn.addEventListener('click', () => {
        onUndo();
        item.remove();
      });
      item.appendChild(undoBtn);
    }

    stack.appendChild(item);

    setTimeout(() => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(6px)';
      item.style.transition = 'opacity 150ms ease, transform 150ms ease';
      setTimeout(() => item.remove(), 160);
    }, onUndo ? 4500 : 2800);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
