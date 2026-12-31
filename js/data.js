/* ==========================================================================
   Vektor Ops — Realistic Operational Dummy Data
   ========================================================================== */

window.OPS_DATA = {
  folders: [
    {
      id: 'operations',
      name: 'Operations',
      count: 12,
      open: true,
      children: [
        { id: 'Fleet & Logistics', name: 'Fleet & Logistics', count: 5 },
        { id: 'Facility Ops', name: 'Facility Ops', count: 4 },
        { id: 'Procurement', name: 'Procurement', count: 3 }
      ]
    },
    {
      id: 'finance',
      name: 'Finance & Billing',
      count: 7,
      open: true,
      children: [
        { id: 'AP / Invoices', name: 'AP / Invoices', count: 4 },
        { id: 'Reconciliation', name: 'Reconciliation', count: 3 }
      ]
    },
    {
      id: 'compliance',
      name: 'Compliance',
      count: 4,
      open: false,
      children: [
        { id: 'Compliance', name: 'Audit & SLA', count: 4 }
      ]
    }
  ],

  /* Time-range telemetry datasets (Today | 7 days | 30 days) */
  ranges: {
    today: {
      cardTitle: 'Runs today',
      totalRuns: 340,
      deltaText: '+12.4% vs. yesterday (302)',
      successRate: '98.2%',
      medianRun: '1.42s',
      peak: '42 / hr · 14:00',
      caption: 'Execution distribution · 30-min intervals',
      insight: 'Throughput peaked 18% above 14-day baseline at 14:00 — Invoice Reconciliation queue cleared in 4.2m.',
      nowIndex: 28, // 14:00-14:30 slot out of 48
      axisLabels: [
        { index: 0, label: '00:00' },
        { index: 8, label: '04:00' },
        { index: 16, label: '08:00' },
        { index: 24, label: '12:00' },
        { index: 32, label: '16:00' },
        { index: 40, label: '20:00' },
        { index: 47, label: '24:00' }
      ],
      // 48 slots forming a realistic operational bell curve
      slots: [
        { label: '00:00', runs: 2, ok: '100%' },
        { label: '00:30', runs: 2, ok: '100%' },
        { label: '01:00', runs: 1, ok: '100%' },
        { label: '01:30', runs: 2, ok: '100%' },
        { label: '02:00', runs: 3, ok: '100%' },
        { label: '02:30', runs: 2, ok: '100%' },
        { label: '03:00', runs: 3, ok: '100%' },
        { label: '03:30', runs: 4, ok: '100%' },
        { label: '04:00', runs: 4, ok: '100%' },
        { label: '04:30', runs: 5, ok: '100%' },
        { label: '05:00', runs: 6, ok: '100%' },
        { label: '05:30', runs: 7, ok: '100%' },
        { label: '06:00', runs: 8, ok: '98.5%' },
        { label: '06:30', runs: 9, ok: '98.8%' },
        { label: '07:00', runs: 11, ok: '99.0%' },
        { label: '07:30', runs: 13, ok: '98.2%' },
        { label: '08:00', runs: 16, ok: '98.4%' },
        { label: '08:30', runs: 18, ok: '97.9%' },
        { label: '09:00', runs: 20, ok: '98.5%' },
        { label: '09:30', runs: 22, ok: '98.1%' },
        { label: '10:00', runs: 24, ok: '98.6%' },
        { label: '10:30', runs: 23, ok: '97.8%' },
        { label: '11:00', runs: 25, ok: '98.4%' },
        { label: '11:30', runs: 26, ok: '98.9%' },
        { label: '12:00', runs: 22, ok: '99.1%' },
        { label: '12:30', runs: 24, ok: '98.6%' },
        { label: '13:00', runs: 27, ok: '98.0%' },
        { label: '13:30', runs: 29, ok: '98.3%' },
        { label: '14:20', runs: 28, ok: '99.1%' }, // NOW
        { label: '14:30', runs: 26, ok: 'proj.' },
        { label: '15:00', runs: 24, ok: 'proj.' },
        { label: '15:30', runs: 22, ok: 'proj.' },
        { label: '16:00', runs: 19, ok: 'proj.' },
        { label: '16:30', runs: 17, ok: 'proj.' },
        { label: '17:00', runs: 15, ok: 'proj.' },
        { label: '17:30', runs: 13, ok: 'proj.' },
        { label: '18:00', runs: 10, ok: 'proj.' },
        { label: '18:30', runs: 9, ok: 'proj.' },
        { label: '19:00', runs: 7, ok: 'proj.' },
        { label: '19:30', runs: 6, ok: 'proj.' },
        { label: '20:00', runs: 5, ok: 'proj.' },
        { label: '20:30', runs: 4, ok: 'proj.' },
        { label: '21:00', runs: 4, ok: 'proj.' },
        { label: '21:30', runs: 3, ok: 'proj.' },
        { label: '22:00', runs: 3, ok: 'proj.' },
        { label: '22:30', runs: 2, ok: 'proj.' },
        { label: '23:00', runs: 2, ok: 'proj.' },
        { label: '23:30', runs: 1, ok: 'proj.' }
      ]
    },

    '7d': {
      cardTitle: 'Runs — 7 days',
      totalRuns: 2184,
      deltaText: '+8.7% vs. prior 7 days (2,009)',
      successRate: '98.6%',
      medianRun: '1.38s',
      peak: '368 / day · Tue',
      caption: 'Execution distribution · 4-hour buckets across 7 days',
      insight: 'Zero SLA breaches across Fleet Dispatch and AP Invoices for 6 consecutive days; 2 retries auto-recovered.',
      nowIndex: 37,
      axisLabels: [
        { index: 0, label: 'Fri' },
        { index: 7, label: 'Sat' },
        { index: 14, label: 'Sun' },
        { index: 21, label: 'Mon' },
        { index: 28, label: 'Tue' },
        { index: 35, label: 'Wed' },
        { index: 41, label: 'Thu' }
      ],
      slots: [
        { label: 'Fri 00h', runs: 18, ok: '99.0%' }, { label: 'Fri 04h', runs: 32, ok: '98.6%' }, { label: 'Fri 08h', runs: 62, ok: '98.4%' },
        { label: 'Fri 12h', runs: 74, ok: '98.9%' }, { label: 'Fri 16h', runs: 58, ok: '99.1%' }, { label: 'Fri 20h', runs: 28, ok: '99.3%' },
        { label: 'Sat 00h', runs: 14, ok: '100%' },  { label: 'Sat 04h', runs: 22, ok: '99.5%' }, { label: 'Sat 08h', runs: 41, ok: '99.0%' },
        { label: 'Sat 12h', runs: 48, ok: '98.8%' }, { label: 'Sat 16h', runs: 36, ok: '99.2%' }, { label: 'Sat 20h', runs: 19, ok: '100%' },
        { label: 'Sun 00h', runs: 12, ok: '100%' },  { label: 'Sun 04h', runs: 18, ok: '100%' },  { label: 'Sun 08h', runs: 34, ok: '99.4%' },
        { label: 'Sun 12h', runs: 44, ok: '99.1%' }, { label: 'Sun 16h', runs: 38, ok: '99.0%' }, { label: 'Sun 20h', runs: 21, ok: '99.5%' },
        { label: 'Mon 00h', runs: 20, ok: '99.2%' }, { label: 'Mon 04h', runs: 46, ok: '98.5%' }, { label: 'Mon 08h', runs: 78, ok: '98.1%' },
        { label: 'Mon 12h', runs: 88, ok: '98.4%' }, { label: 'Mon 16h', runs: 70, ok: '98.7%' }, { label: 'Mon 20h', runs: 34, ok: '99.0%' },
        { label: 'Tue 00h', runs: 24, ok: '98.9%' }, { label: 'Tue 04h', runs: 54, ok: '98.3%' }, { label: 'Tue 08h', runs: 86, ok: '98.0%' },
        { label: 'Tue 12h', runs: 96, ok: '98.5%' }, { label: 'Tue 16h', runs: 76, ok: '98.8%' }, { label: 'Tue 20h', runs: 32, ok: '99.1%' },
        { label: 'Wed 00h', runs: 22, ok: '99.0%' }, { label: 'Wed 04h', runs: 50, ok: '98.6%' }, { label: 'Wed 08h', runs: 82, ok: '98.4%' },
        { label: 'Wed 12h', runs: 90, ok: '98.7%' }, { label: 'Wed 16h', runs: 68, ok: '99.0%' }, { label: 'Wed 20h', runs: 30, ok: '99.2%' },
        { label: 'Thu 00h', runs: 24, ok: '99.1%' }, { label: 'Thu 14h', runs: 84, ok: '98.2%' }, // NOW
        { label: 'Thu 16h', runs: 64, ok: 'proj.' }, { label: 'Thu 20h', runs: 30, ok: 'proj.' }, { label: 'Thu 22h', runs: 18, ok: 'proj.' },
        { label: 'Thu 24h', runs: 12, ok: 'proj.' }
      ]
    },

    '30d': {
      cardTitle: 'Runs — 30 days',
      totalRuns: 9420,
      deltaText: '+19.1% vs. prior 30 days (7,909)',
      successRate: '98.4%',
      medianRun: '1.46s',
      peak: '412 / day · Dec 18',
      caption: 'Execution distribution · Daily volume over 30 days',
      insight: 'Monthly automation saved an estimated 146 operator hours across 35 holding units with 98.4% first-pass yield.',
      nowIndex: 29,
      axisLabels: [
        { index: 0, label: 'Dec 02' },
        { index: 7, label: 'Dec 09' },
        { index: 14, label: 'Dec 16' },
        { index: 21, label: 'Dec 23' },
        { index: 29, label: 'Dec 31' }
      ],
      slots: [
        { label: 'Dec 02', runs: 215, ok: '98.1%' }, { label: 'Dec 03', runs: 240, ok: '98.4%' }, { label: 'Dec 04', runs: 262, ok: '98.2%' },
        { label: 'Dec 05', runs: 278, ok: '98.7%' }, { label: 'Dec 06', runs: 196, ok: '99.0%' }, { label: 'Dec 07', runs: 174, ok: '99.2%' },
        { label: 'Dec 08', runs: 254, ok: '98.5%' }, { label: 'Dec 09', runs: 292, ok: '98.1%' }, { label: 'Dec 10', runs: 318, ok: '98.4%' },
        { label: 'Dec 11', runs: 334, ok: '98.6%' }, { label: 'Dec 12', runs: 350, ok: '98.2%' }, { label: 'Dec 13', runs: 248, ok: '99.0%' },
        { label: 'Dec 14', runs: 222, ok: '99.1%' }, { label: 'Dec 15', runs: 310, ok: '98.5%' }, { label: 'Dec 16', runs: 368, ok: '98.0%' },
        { label: 'Dec 17', runs: 392, ok: '98.3%' }, { label: 'Dec 18', runs: 412, ok: '98.1%' }, { label: 'Dec 19', runs: 388, ok: '98.4%' },
        { label: 'Dec 20', runs: 280, ok: '98.9%' }, { label: 'Dec 21', runs: 255, ok: '99.1%' }, { label: 'Dec 22', runs: 344, ok: '98.6%' },
        { label: 'Dec 23', runs: 372, ok: '98.2%' }, { label: 'Dec 24', runs: 358, ok: '98.4%' }, { label: 'Dec 25', runs: 240, ok: '99.3%' },
        { label: 'Dec 26', runs: 295, ok: '98.7%' }, { label: 'Dec 27', runs: 318, ok: '98.5%' }, { label: 'Dec 28', runs: 274, ok: '98.9%' },
        { label: 'Dec 29', runs: 326, ok: '98.4%' }, { label: 'Dec 30', runs: 302, ok: '98.6%' }, { label: 'Dec 31', runs: 340, ok: '98.2%' }
      ]
    }
  },

  /* Operational Workflows List */
  workflows: [
    {
      id: 'wf-1',
      tab: 'active',
      icon: 'invoice',
      title: 'AP Invoice Reconciliation',
      desc: '3-way match vendor PDFs against ERP purchase orders & GRN',
      unit: 'AP / Invoices',
      runsToday: 84,
      lastRun: '2m ago',
      status: 'Needs review',
      attention: true,
      liveState: 'failed',
      spark: [4, 7, 11, 8, 14, 16, 12, 19, 22, 18, 25, 21, 17, 24, 28, 23, 19, 26, 30, 22, 18, 24, 27, 20]
    },
    {
      id: 'wf-2',
      tab: 'active',
      icon: 'truck',
      title: 'Fleet Dispatch & Fuel Sync',
      desc: 'Validate daily unit mileage logs and allocate fuel quotas',
      unit: 'Fleet & Logistics',
      runsToday: 72,
      lastRun: '4m ago',
      status: 'Healthy',
      attention: false,
      liveState: 'running',
      spark: [6, 9, 10, 14, 12, 15, 18, 16, 20, 22, 19, 21, 24, 22, 20, 19, 23, 25, 21, 18, 20, 22, 19, 21]
    },
    {
      id: 'wf-3',
      tab: 'active',
      icon: 'building',
      title: 'Facility Maintenance Triage',
      desc: 'Route HVAC, electrical, and civil work orders by SLA tier',
      unit: 'Facility Ops',
      runsToday: 58,
      lastRun: '9m ago',
      status: 'Running',
      attention: false,
      liveState: 'running',
      spark: [3, 5, 6, 8, 11, 9, 13, 15, 12, 16, 14, 18, 15, 13, 17, 19, 16, 14, 15, 17, 13, 16, 14, 12]
    },
    {
      id: 'wf-4',
      tab: 'active',
      icon: 'shield',
      title: 'Vendor Compliance & Permit Check',
      desc: 'Verify tax IDs, safety certificates, and expiring contracts',
      unit: 'Compliance',
      runsToday: 41,
      lastRun: '16m ago',
      status: 'Retry queued',
      attention: true,
      liveState: 'queued',
      spark: [2, 3, 4, 3, 6, 8, 5, 7, 10, 9, 12, 8, 11, 14, 10, 9, 13, 15, 11, 9, 8, 12, 14, 10]
    },
    {
      id: 'wf-5',
      tab: 'active',
      icon: 'cart',
      title: 'PO Threshold Auto-Routing',
      desc: 'Escalate procurement requests above Rp 25M to Ops Lead',
      unit: 'Procurement',
      runsToday: 49,
      lastRun: '21m ago',
      status: 'Healthy',
      attention: false,
      liveState: 'running',
      spark: [5, 4, 8, 10, 9, 12, 14, 11, 13, 16, 15, 12, 14, 17, 15, 13, 16, 18, 14, 12, 15, 13, 16, 14]
    },
    {
      id: 'wf-6',
      tab: 'active',
      icon: 'ledger',
      title: 'Daily Cashflow & Petty Cash Rollup',
      desc: 'Aggregate branch expense sheets into holding summary',
      unit: 'Reconciliation',
      runsToday: 36,
      lastRun: '34m ago',
      status: 'Healthy',
      attention: false,
      liveState: 'queued',
      spark: [2, 4, 5, 7, 6, 9, 11, 10, 12, 14, 13, 11, 10, 12, 15, 14, 12, 11, 13, 12, 10, 11, 13, 12]
    },
    /* Paused tab */
    {
      id: 'wf-7',
      tab: 'paused',
      icon: 'truck',
      title: 'Night-Shift Shuttle Roster',
      desc: 'Auto-assign transport vans for port terminal shift handover',
      unit: 'Fleet & Logistics',
      runsToday: 0,
      lastRun: '2d ago',
      status: 'Paused',
      attention: false,
      liveState: 'queued',
      spark: [8, 10, 9, 12, 11, 10, 8, 6, 4, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    },
    {
      id: 'wf-8',
      tab: 'paused',
      icon: 'building',
      title: 'Utility Meter Anomaly Alert',
      desc: 'Flag abnormal kWh and water spikes across regional depots',
      unit: 'Facility Ops',
      runsToday: 0,
      lastRun: '5d ago',
      status: 'Paused',
      attention: false,
      liveState: 'queued',
      spark: [5, 7, 6, 8, 9, 7, 5, 4, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    },
    /* Drafts tab */
    {
      id: 'wf-9',
      tab: 'drafts',
      icon: 'shield',
      title: 'Quarterly Asset Audit Digest',
      desc: 'Compile fixed-asset verification status across 35 units',
      unit: 'Compliance',
      runsToday: 0,
      lastRun: 'Draft',
      status: 'Draft',
      attention: false,
      liveState: 'queued',
      spark: [0, 0, 0, 0, 0, 0, 2, 3, 0, 0, 4, 2, 0, 0, 0, 0, 3, 5, 0, 0, 0, 0, 2, 0]
    }
  ],

  /* "Needs you" Action / Approval Queue */
  approvals: [
    {
      id: 'apr-1',
      category: 'PROCUREMENT',
      timeAgo: '6m ago',
      urgent: true,
      title: 'Vendor PO #4821 — Fleet Maintenance',
      requester: 'Budi Santoso',
      amount: 'Rp 48.500.000'
    },
    {
      id: 'apr-2',
      category: 'FINANCE OPS',
      timeAgo: '14m ago',
      urgent: true,
      title: 'Batch Invoice Release · 14 Suppliers',
      requester: 'Dina Kusuma',
      amount: 'Rp 126.400.000'
    },
    {
      id: 'apr-3',
      category: 'FACILITY OPS',
      timeAgo: '29m ago',
      urgent: false,
      title: 'Backup Generator Overhaul · Site B',
      requester: 'Hendra Wijaya',
      amount: 'Rp 19.800.000'
    },
    {
      id: 'apr-4',
      category: 'ACCESS & SLA',
      timeAgo: '42m ago',
      urgent: false,
      title: 'Extend ERP API Token · Logistics Sync',
      requester: 'System Guard',
      amount: '90-day lease'
    }
  ]
};
