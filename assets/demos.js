/* Certdale Interactive Client Sandboxes — 100% Client-Side, Zero Network Calls */
(function () {
  'use strict';

  var root = document.getElementById('certdale-demos-app');
  if (!root) return;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatGBP(amount) {
    var negative = amount < 0;
    var abs = Math.abs(amount);
    var formatted = abs.toLocaleString('en-GB', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return (negative ? '-£' : '£') + formatted;
  }

  /* -----------------------------------------------------------------------
     SYNTHETIC DATASET 1: OPERA 3 VFP AUDIT ARCHIVE
     ----------------------------------------------------------------------- */
  var OPERA_ROWS = [
    {
      id: 'OP-2025-9041',
      period: '2025-26',
      table: 'NTRAN',
      dbf: 'a_ntran.dbf #48210',
      date: '2026-02-18',
      ref: 'JRN-8842',
      counterparty: 'Barclays Commercial Bank (Control)',
      desc: 'February Supplier BACS Clearing Run',
      net: 48250.00,
      vat: 0.00,
      gross: 48250.00,
      vatBox: 'N/A',
      status: 'Reconciled',
      sha256: '8f4c1a9d3b7e20c5e144b89a0c7f2e3a194d80e2b5a7c910f3a41d8b6c7e2014',
      proofDoc: 'BACS Batch Summary #8842 · Nominal Control 1200 -> 2100',
      proofLines: [
        'Source Table: a_ntran.dbf (VFP binary read via dbfread)',
        'Nominal Account: 1200 Bank Current / 2100 Creditors Control',
        'Batch Hash: SHA-256 verified against Daybook & Bank Statement PDF'
      ]
    },
    {
      id: 'OP-2025-8814',
      period: '2025-26',
      table: 'STRAN',
      dbf: 'a_stran.dbf #19304',
      date: '2026-01-29',
      ref: 'INV-44109',
      counterparty: 'Severn Manufacturing Group Ltd',
      desc: 'Precision Valve Assembly Batch #B19',
      net: 18400.00,
      vat: 3680.00,
      gross: 22080.00,
      vatBox: 'Box 1 & 6',
      status: 'Reconciled',
      sha256: '3c91f20e7a55b14d9e801a2f6c7b4d90e1f2a3c4b5d6e7f8091a2b3c4d5e6f71',
      proofDoc: 'Sales Invoice INV-44109.pdf (Archived Immutable PDF/A)',
      proofLines: [
        'Source Table: a_stran.dbf + a_sname.dbf (Cust SEV014)',
        'VAT Return Tie-Out: Q4 2025/26 MTD Box 1 (+£3,680.00), Box 6 (+£18,400.00)',
        'Receipt Matched: Bank Statement 2026-02-14 (+£22,080.00)'
      ]
    },
    {
      id: 'OP-2024-7720',
      period: '2024-25',
      table: 'PTRAN',
      dbf: 'a_ptran.dbf #31098',
      date: '2024-11-12',
      ref: 'PINV-7703',
      counterparty: 'Pennine Alloy Supplies Plc',
      desc: '316L Stainless Bar Stock (PO-2219)',
      net: 9600.00,
      vat: 1920.00,
      gross: 11520.00,
      vatBox: 'Box 4 & 7',
      status: 'Reconciled',
      sha256: 'a7b2e19c4d8f03a16e29c4b5d8f01a2b3c4d5e6f708192a3b4c5d6e7f8091a23',
      proofDoc: 'Supplier Invoice PINV-7703.pdf + GRN #4491',
      proofLines: [
        'Source Table: a_ptran.dbf + a_palloc.dbf (Settled BACS #7910)',
        'VAT Return Tie-Out: Q3 2024/25 MTD Box 4 (+£1,920.00), Box 7 (+£9,600.00)',
        'Cross-Check: Matched to Nominal 5001 Raw Materials'
      ]
    },
    {
      id: 'OP-2023-5102',
      period: '2023-24',
      table: 'ZTAX',
      dbf: 'a_ztax.dbf #00142',
      date: '2024-03-31',
      ref: 'VAT-24Q1',
      counterparty: 'HMRC Making Tax Digital Submission',
      desc: 'VAT Period 03/24 Boxes 1–9 Statutory Return',
      net: 142850.00,
      vat: 19410.00,
      gross: 162260.00,
      vatBox: 'Boxes 1–9',
      status: 'Reconciled',
      sha256: 'd1e2f3a4b5c60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f91',
      proofDoc: 'HMRC MTD Receipt #UK-8841920-VAT + Box 1–9 Tie-Out Schedule',
      proofLines: [
        'Box 1 Sales VAT: £28,570.00 | Box 4 Purchase VAT: £9,160.00',
        'Box 5 Net Payable: £19,410.00 (Matched to Barclays DD 2024-05-07)',
        'Box 6 Total Sales: £142,850.00 | Box 7 Total Purchases: £45,800.00'
      ]
    },
    {
      id: 'OP-2022-3319',
      period: '2022-23',
      table: 'STRAN',
      dbf: 'a_stran.dbf #10412',
      date: '2022-09-14',
      ref: 'INV-31804',
      counterparty: 'Humber Dockside Logistics Ltd',
      desc: 'Annual Actuator Overhaul Contract',
      net: 12500.00,
      vat: 2500.00,
      gross: 15000.00,
      vatBox: 'Box 1 & 6',
      status: 'Reconciled',
      sha256: 'f9e8d7c6b5a4938271605f4e3d2c1b0a9f8e7d6c5b4a39281706f5e4d3c2b109',
      proofDoc: 'Sales Invoice INV-31804.pdf (6-Yr Statutory Archive)',
      proofLines: [
        'Source Table: a_stran.dbf + a_shist.dbf',
        'Retention Floor: Keep intact until 2029-04-01 (HMRC 6-Yr Rule)',
        'Verified against audited FY2022/23 Trial Balance'
      ]
    },
    {
      id: 'OP-2020-0912',
      period: '2020-21',
      table: 'ZTAX',
      dbf: 'a_ztax.dbf #00084 (Post VAT-Tidy)',
      date: '2021-03-31',
      ref: 'VAT-21Q1',
      counterparty: 'HMRC Historical Return (Opera VAT Tidy Purged Line Detail)',
      desc: 'Statutory Period Totals Retained (ZVTRAN Cleared by Legacy Utility)',
      net: 98400.00,
      vat: 11220.00,
      gross: 109620.00,
      vatBox: 'Boxes 1–9',
      status: 'Tidy Disclosed',
      sha256: '4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f607182930',
      proofDoc: 'HMRC Filed Summary + NTRAN 2200 VAT Control Tie-Out',
      proofLines: [
        'Notice: Pegasus Opera VAT Tidy utility removed line-level ZVTRAN records for this filed 2020/21 period before extraction.',
        'Forensic Tie-Out: Period totals in a_ztax.dbf reconcile £0.00 variance against Nominal VAT Control 2200 and archived HMRC PDF return.',
        'Disclosed transparently in the Signed Reconciliation Certificate.'
      ]
    }
  ];

  /* -----------------------------------------------------------------------
     SYNTHETIC DATASET 2: PUBLISHING ROYALTIES (BRADBURY PHILLIPS -> APP)
     ----------------------------------------------------------------------- */
  var ROYALTY_TITLES = [
    {
      code: 'BP-104',
      title: 'North Sea Maritime Law (4th Ed.)',
      creator: 'Dr. H. Carmichael',
      escalator: '8% up to 5,000 units · 10% above',
      unitsSold: 6420,
      netReceipts: 115560.00,
      calculatedRoyalty: 10840.00,
      whtDeducted: 0.00,
      status: 'Auto-Verified'
    },
    {
      code: 'BP-119',
      title: 'Industrial Ceramics of Staffordshire',
      creator: 'E. Thornton Estate',
      escalator: 'Sub-rights split (Translation & Audio)',
      unitsSold: 3180,
      netReceipts: 54060.00,
      calculatedRoyalty: 8450.00,
      whtDeducted: 0.00,
      status: 'FD Queue (Deed #204)'
    },
    {
      code: 'BP-132',
      title: 'Modern Foundry Thermodynamics',
      creator: 'Prof. K. Subramanian',
      escalator: '12.5% flat · German sub-licence WHT treaty',
      unitsSold: 4890,
      netReceipts: 92910.00,
      calculatedRoyalty: 11613.75,
      whtDeducted: 4850.00,
      status: 'FD Queue (WHT-119)'
    },
    {
      code: 'BP-088',
      title: 'Cotswold Stone Vernacular (1998 Reprint)',
      creator: 'M. Whitaker',
      escalator: '10% flat · Out-of-print reserve rule',
      unitsSold: 140,
      netReceipts: 2940.00,
      calculatedRoyalty: 294.00,
      whtDeducted: 0.00,
      status: 'FD Queue (Reserve)'
    }
  ];

  var FD_EXCEPTIONS = [
    {
      id: 'ex-deed',
      ref: 'Deed Amendment #204 · BP-119 (E. Thornton Estate)',
      issue: 'Scanned 2019 addendum overrides 1996 sub-rights split from 50/50 to 60/40 for audio editions, but Bradbury Phillips kept paying 50/50.',
      evidence: 'PDF Deed scan p.3 cl. 7(b) vs SQL table tblRoyRates row #892',
      options: [
        { key: '50-50', label: 'Hold Legacy 50/50', recoveryDelta: 0, note: 'Legacy 50/50 retained pending legal query' },
        { key: '60-40', label: 'Approve 60/40 Custom Deed', recoveryDelta: 1620, note: 'Approved 60/40 custom rule (+£1,620 payee adjustment logged)' }
      ]
    },
    {
      id: 'ex-wht',
      ref: 'Overseas WHT Certificate #WHT-119 · BP-132',
      issue: 'Foreign withholding tax deducted at 15% source despite UK-Germany 0% royalty treaty certificate sitting in email archive.',
      evidence: 'BZSt Exemption Certificate #DE-8831-UK matched to 4 sub-licence wires',
      options: [
        { key: 'reclaim', label: 'Approve WHT Reclaim Schedule (+£4,850)', recoveryDelta: 4850, note: 'WHT reclaim schedule queued (+£4,850 recoverable)' }
      ]
    },
    {
      id: 'ex-reserve',
      ref: 'Over-Held Return Reserve · BP-088 (Out of Print >3 yrs)',
      issue: 'Legacy script held a 20% returns reserve indefinitely on zero-return backlist inventory.',
      evidence: 'Distributor statement nil-returns since Q2 2022 · Reserve balance £3,240',
      options: [
        { key: 'release', label: 'Release Over-Held Reserve (+£3,240)', recoveryDelta: 3240, note: 'Over-held £3,240 reserve released to statement run' }
      ]
    }
  ];

  /* -----------------------------------------------------------------------
     SYNTHETIC DATASET 3: CHARITY 4-YR GIFT AID + HOSTING / MONDAY.COM
     ----------------------------------------------------------------------- */
  var CHARITY_ROWS = [
    {
      id: 'GA-401',
      donor: 'Donor #D-1042 (R. Patel)',
      date: '2024-06-15',
      channel: 'Stripe Online',
      fund: 'Unrestricted General',
      donation: 2400.00,
      gadStatus: 'Valid GAD on Access DB (2022-03-11)',
      hmrcStatus: 'Missed Claim',
      recoverable: 600.00,
      category: 'missed',
      note: 'Legacy CSV export dropped UK postcode space; HMRC claim skipped 24 months.'
    },
    {
      id: 'GA-402',
      donor: 'Donor #D-2189 (C. Henderson)',
      date: '2023-11-04',
      channel: 'JustGiving Webhook',
      fund: 'Restricted · Hospice Wing',
      donation: 4000.00,
      gadStatus: 'Valid Oral GAD Recording + Confirmation Letter',
      hmrcStatus: 'Matched & Claimed',
      recoverable: 0.00,
      category: 'matched',
      note: 'Already claimed on HMRC R68 ref #GA-2023-11; reconciled £0.00 variance to Restricted Fund.'
    },
    {
      id: 'GA-403',
      donor: 'Donor #D-3071 (J. & M. Davies)',
      date: '2022-08-22',
      channel: 'Bank Standing Order',
      fund: 'Restricted · Wildlife Reserve',
      donation: 12500.00,
      gadStatus: 'Signed Paper GAD Scan #GAD-884 (Verified)',
      hmrcStatus: 'Missed Claim',
      recoverable: 3125.00,
      category: 'missed',
      note: 'Within 4-year HMRC reclaim window; SORP Restricted Reserve tag enforced automatically.'
    },
    {
      id: 'GA-404',
      donor: 'Donor #D-4410 (V. Okafor)',
      date: '2025-01-19',
      channel: 'CAF Charity Voucher',
      fund: 'Unrestricted General',
      donation: 5000.00,
      gadStatus: 'Valid GAD on file',
      hmrcStatus: 'Compliance Blocked',
      recoverable: 0.00,
      category: 'blocked',
      note: 'CAF already adds Gift Aid before voucher issue — blocked automatically to prevent HMRC clawback.'
    },
    {
      id: 'GA-405',
      donor: 'Donor #D-5190 (A. MacLeod)',
      date: '2023-03-09',
      channel: 'BACS Direct',
      fund: 'Restricted · Youth Bursaries',
      donation: 43600.00,
      gadStatus: 'Valid 2021 Enduring GAD in Raiser\'s Edge 7',
      hmrcStatus: 'Missed Claim',
      recoverable: 10900.00,
      category: 'missed',
      note: 'Major donor gift omitted during manual spreadsheet batch; verified bank credit + GAD match.'
    }
  ];

  var HOSTING_TIERS = {
    local: {
      name: 'Client Local / On-Premises Appliance',
      monthly: '£0/mo Certdale Fee',
      residency: '100% On Client Premises (UK)',
      sovereignty: 'Zero External Cloud · Local SQLite / Postgres',
      idealFor: 'Organisations with internal IT or an existing Cyber Essentials MSP',
      bullets: [
        'Runs on your own Windows/Linux VM or hardware inside your building.',
        'Read-only archive verified against .FROZEN.md5 seal hashes.',
        'Optional £0 external network dependencies — works completely air-gapped.'
      ],
      caveat: 'Backup scheduling and Cyber Essentials 14-day OS patching remain with your MSP/IT team.'
    },
    sovereign: {
      name: 'Certdale Managed Sovereign Vault (OVHcloud / Hetzner EU)',
      monthly: '£99–£199/mo (Archive) · £199–£399/mo (Bespoke App)',
      residency: '100% EU-Owned Hardware (Zero-US / Zero-China)',
      sovereignty: 'Non-US Parented · Strict GDPR Art. 44–49 Immunity',
      idealFor: 'Trustees & FDs wanting zero server maintenance and strict non-US hosting',
      bullets: [
        'Managed by Certdale with automated 14-day Cyber Essentials v3.3 patching.',
        'Encrypted Point-in-Time Recovery (PITR) backups in separate European zone.',
        'Instant accountant/auditor temporary read-only links with full access logs.'
      ],
      caveat: 'Line B live write apps over £199/mo include formal uptime SLA; Archive Vault covers 9–5 audit access.'
    },
    monday: {
      name: 'monday.com Pro Nonprofit Hub (10 Free Seats Hybrid)',
      monthly: '£0/mo for First 10 Pro Seats (70% off extra seats in lots of 5)',
      residency: 'AWS Frankfurt (eu-central-1) for New EMEA Nonprofit Accounts',
      sovereignty: 'Standard EU Data Residency (Note: US-parented AWS, not Zero-US Tier)',
      idealFor: 'Registered UK Charities needing a modern collaborative CRM & Gift Aid workflow at £0 licence fee',
      bullets: [
        'Custom Certdale app layer sits cleanly on top of monday.com Pro (25,000 automations/mo, 10,000 API calls/day).',
        'Local Webhook & Event Cache engineered specifically for monday.com\'s 1M complexity points/min NGO rate limit.',
        'Zero Lock-In Rule: Your verified SQLite/Postgres Golden Archive mirror sits alongside in your own storage.'
      ],
      caveat: 'Must be vetted via Goodstack/TechSoup on annual nonprofit billing and provisioned fresh in EMEA EU Data Region.'
    }
  };

  /* -----------------------------------------------------------------------
     APPLICATION STATE
     ----------------------------------------------------------------------- */
  var state = {
    activeTab: 'opera',
    operaPeriod: 'ALL',
    operaTable: 'ALL',
    operaQuery: '',
    operaSelectedId: 'OP-2025-8814',
    royaltyDecisions: {},
    royaltyLog: ['System: Loaded 4 synthetic Bradbury Phillips titles · Base duplicate-fee savings £2,400.00 verified.'],
    charityFilter: 'all',
    includeMissedInBatch: true,
    hostingMode: 'monday'
  };

  /* -----------------------------------------------------------------------
     RENDER HELPERS
     ----------------------------------------------------------------------- */
  function renderOperaTab() {
    var filtered = OPERA_ROWS.filter(function (row) {
      if (state.operaPeriod !== 'ALL' && row.period !== state.operaPeriod) return false;
      if (state.operaTable !== 'ALL' && row.table !== state.operaTable) return false;
      if (state.operaQuery.trim()) {
        var q = state.operaQuery.trim().toLowerCase();
        var hay = (row.ref + ' ' + row.counterparty + ' ' + row.desc + ' ' + row.table + ' ' + row.period).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    var selected = null;
    for (var i = 0; i < OPERA_ROWS.length; i++) {
      if (OPERA_ROWS[i].id === state.operaSelectedId) {
        selected = OPERA_ROWS[i];
        break;
      }
    }
    if (!selected && filtered.length) selected = filtered[0];

    var totalNet = filtered.reduce(function (sum, r) { return sum + r.net; }, 0);
    var totalGross = filtered.reduce(function (sum, r) { return sum + r.gross; }, 0);

    var periods = ['ALL', '2025-26', '2024-25', '2023-24', '2022-23', '2020-21'];
    var tables = ['ALL', 'NTRAN', 'STRAN', 'PTRAN', 'ZTAX'];

    var html = '' +
      '<div class="demo-panel">' +
        '<div class="demo-head">' +
          '<div>' +
            '<span class="badge badge--green">Line A · Audit Archive Demo</span>' +
            '<h2 style="margin:0.5rem 0 0.25rem;">Opera 3 VFP Statutory Archive &amp; Tie-Out Inspector</h2>' +
            '<p class="muted" style="margin:0;">Read-only binary <code>.dbf/.fpt</code> extraction via Python <code>dbfread</code> &mdash; replaces £36k read-only renewal traps before 30 Dec 2028 EOL.</p>' +
          '</div>' +
          '<button type="button" class="btn btn--primary" id="btn-download-csv">Download Accountant CSV Tie-Out</button>' +
        '</div>' +

        '<div class="demo-kpis">' +
          '<div class="demo-kpi"><span>Source Opera VFP Total (Filtered)</span><strong>' + formatGBP(totalGross) + '</strong></div>' +
          '<div class="demo-kpi"><span>Certdale SQLite Archive Total</span><strong>' + formatGBP(totalGross) + '</strong></div>' +
          '<div class="demo-kpi demo-kpi--ok"><span>Reconciliation Variance</span><strong>£0.00 (100.00%)</strong></div>' +
          '<div class="demo-kpi"><span>Records Shown</span><strong>' + filtered.length + ' / ' + OPERA_ROWS.length + '</strong></div>' +
        '</div>' +

        '<div class="demo-controls">' +
          '<div class="demo-control-group">' +
            '<label for="opera-search">Search Reference / Counterparty</label>' +
            '<input id="opera-search" type="search" value="' + escapeHtml(state.operaQuery) + '" placeholder="e.g. INV-44109, Severn, VAT-21Q1...">' +
          '</div>' +
          '<div class="demo-control-group">' +
            '<label for="opera-period">Financial Year</label>' +
            '<select id="opera-period">' +
              periods.map(function (p) {
                return '<option value="' + p + '"' + (state.operaPeriod === p ? ' selected' : '') + '>' + (p === 'ALL' ? 'All 6 Years (2020–2026)' : p) + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div class="demo-control-group">' +
            '<label for="opera-table">Opera 3 Table</label>' +
            '<select id="opera-table">' +
              tables.map(function (t) {
                return '<option value="' + t + '"' + (state.operaTable === t ? ' selected' : '') + '>' + (t === 'ALL' ? 'All Tables (NTRAN/STRAN/PTRAN/ZTAX)' : t) + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
        '</div>';

    if (state.operaPeriod === '2020-21' || state.operaPeriod === 'ALL') {
      html += '<div class="demo-notice">' +
        '<strong>Transparent Legacy Edge Case Disclosed:</strong> Row <code>VAT-21Q1</code> (2020–21) demonstrates how VAMF handles Pegasus <em>Opera VAT Tidy</em> when granular <code>ZVTRAN</code> lines were purged years earlier: the period is explicitly flagged and tied out <code>£0.00</code> variance against <code>a_ztax.dbf</code> and HMRC Box 1–9 totals.' +
      '</div>';
    }

    html += '<div class="demo-split">' +
      '<div class="demo-table-wrap">' +
        '<table class="data-table demo-table">' +
          '<thead><tr><th>Ref</th><th>Table</th><th>Date</th><th>Counterparty</th><th>Gross</th><th>Status</th></tr></thead>' +
          '<tbody>';

    if (!filtered.length) {
      html += '<tr><td colspan="6" class="muted">No synthetic rows match your current filter. Clear search or choose All Years.</td></tr>';
    } else {
      filtered.forEach(function (r) {
        var isSel = selected && selected.id === r.id;
        html += '<tr class="demo-row' + (isSel ? ' is-selected' : '') + '" data-opera-id="' + r.id + '">' +
          '<td class="mono">' + escapeHtml(r.ref) + '</td>' +
          '<td><code>' + escapeHtml(r.table) + '</code></td>' +
          '<td class="mono">' + escapeHtml(r.date) + '</td>' +
          '<td>' + escapeHtml(r.counterparty) + '<br><span class="muted" style="font-size:0.8rem;">' + escapeHtml(r.desc) + '</span></td>' +
          '<td class="mono">' + formatGBP(r.gross) + '</td>' +
          '<td><span class="badge ' + (r.status === 'Reconciled' ? 'badge--green' : 'badge--amber') + '">' + escapeHtml(r.status) + '</span></td>' +
        '</tr>';
      });
    }

    html += '</tbody></table>' +
      '<p class="muted" style="font-size:0.82rem;margin-top:0.5rem;">Net total (filtered): <strong>' + formatGBP(totalNet) + '</strong> &middot; Click any ledger row to inspect its SHA-256 primary proof artifact.</p>' +
      '</div>';

    html += '<aside class="demo-inspector">';
    if (selected) {
      html += '<div class="demo-inspector-head">' +
          '<span class="badge badge--green">Primary Proof Inspector</span>' +
          '<span class="mono" style="font-size:0.78rem;">' + escapeHtml(selected.dbf) + '</span>' +
        '</div>' +
        '<h3 style="margin:0.6rem 0 0.25rem;">' + escapeHtml(selected.ref) + ' &mdash; ' + escapeHtml(selected.counterparty) + '</h3>' +
        '<p class="muted" style="margin-bottom:0.85rem;">' + escapeHtml(selected.proofDoc) + '</p>' +
        '<div class="demo-proof-grid">' +
          '<div><span>Net</span><strong class="mono">' + formatGBP(selected.net) + '</strong></div>' +
          '<div><span>VAT (' + escapeHtml(selected.vatBox) + ')</span><strong class="mono">' + formatGBP(selected.vat) + '</strong></div>' +
          '<div><span>Gross</span><strong class="mono">' + formatGBP(selected.gross) + '</strong></div>' +
        '</div>' +
        '<ul class="demo-proof-list">' +
          selected.proofLines.map(function (line) { return '<li>' + escapeHtml(line) + '</li>'; }).join('') +
        '</ul>' +
        '<div class="demo-hash-box">' +
          '<span>Immutable Evidence Seal (SHA-256)</span>' +
          '<code>' + escapeHtml(selected.sha256) + '</code>' +
        '</div>';
    }
    html += '</aside></div></div>';

    return html;
  }

  function renderRoyaltyTab() {
    var baseSavings = 2400; // Duplicate fee audit catch
    var recovered = baseSavings;
    var resolvedCount = 0;

    FD_EXCEPTIONS.forEach(function (ex) {
      var choiceKey = state.royaltyDecisions[ex.id];
      if (choiceKey) {
        resolvedCount += 1;
        ex.options.forEach(function (opt) {
          if (opt.key === choiceKey) recovered += opt.recoveryDelta;
        });
      }
    });

    var baseReady = 74.0;
    var readyPct = Math.min(100, baseReady + resolvedCount * 8.67);
    if (resolvedCount === FD_EXCEPTIONS.length) readyPct = 100.0;

    var html = '' +
      '<div class="demo-panel">' +
        '<div class="demo-head">' +
          '<div>' +
            '<span class="badge badge--amber">Phase 0 + Line B · Bespoke Publishing Workbench</span>' +
            '<h2 style="margin:0.5rem 0 0.25rem;">Bradbury Phillips <code>.bak</code> Replacement &amp; Day 5 FD Sign-Off Queue</h2>' +
            '<p class="muted" style="margin:0;">Direct extraction from SQL Server <code>.bak</code>. Resolve the 3 synthetic anomalies below to test Certdale\'s interactive 4-role Day 5 governance loop.</p>' +
          '</div>' +
          '<button type="button" class="btn btn--secondary" id="btn-reset-royalty">Reset FD Decisions</button>' +
        '</div>' +

        '<div class="demo-kpis">' +
          '<div class="demo-kpi ' + (readyPct === 100 ? 'demo-kpi--ok' : '') + '"><span>Verified Cutover Readiness</span><strong>' + readyPct.toFixed(1) + '%</strong></div>' +
          '<div class="demo-kpi"><span>Open FD Exceptions</span><strong>' + (FD_EXCEPTIONS.length - resolvedCount) + ' / ' + FD_EXCEPTIONS.length + '</strong></div>' +
          '<div class="demo-kpi demo-kpi--ok"><span>Cash &amp; WHT Recovery Identified</span><strong>' + formatGBP(recovered) + '</strong></div>' +
          '<div class="demo-kpi"><span>Target Monthly Licensing</span><strong>£0/mo SaaS Lock-In</strong></div>' +
        '</div>' +

        '<div class="demo-split">' +
          '<div class="demo-table-wrap">' +
            '<h3 style="margin-top:0;">Title &amp; Contract Ledger (Synthetic Bradbury Phillips Extract)</h3>' +
            '<table class="data-table demo-table">' +
              '<thead><tr><th>Code</th><th>Title &amp; Creator</th><th>Rule &amp; Escalator</th><th>Royalty Due</th><th>Status</th></tr></thead>' +
              '<tbody>';

    ROYALTY_TITLES.forEach(function (t) {
      var badge = 'badge--green';
      var statusText = t.status;
      if (t.code === 'BP-119' && state.royaltyDecisions['ex-deed']) {
        statusText = 'FD Approved (' + state.royaltyDecisions['ex-deed'] + ')';
      } else if (t.code === 'BP-132' && state.royaltyDecisions['ex-wht']) {
        statusText = 'FD Approved (WHT Queued)';
      } else if (t.code === 'BP-088' && state.royaltyDecisions['ex-reserve']) {
        statusText = 'FD Approved (Released)';
      } else if (t.status.indexOf('FD Queue') === 0) {
        badge = 'badge--amber';
      }

      html += '<tr>' +
        '<td class="mono">' + escapeHtml(t.code) + '</td>' +
        '<td><strong>' + escapeHtml(t.title) + '</strong><br><span class="muted" style="font-size:0.8rem;">' + escapeHtml(t.creator) + ' · ' + t.unitsSold.toLocaleString('en-GB') + ' units</span></td>' +
        '<td style="font-size:0.86rem;">' + escapeHtml(t.escalator) + '</td>' +
        '<td class="mono">' + formatGBP(t.calculatedRoyalty) + '</td>' +
        '<td><span class="badge ' + badge + '">' + escapeHtml(statusText) + '</span></td>' +
      '</tr>';
    });

    html += '</tbody></table>' +
          '<div class="demo-audit-log">' +
            '<strong>Live Cutover &amp; Exception Decision Log</strong>' +
            '<ul>' +
              state.royaltyLog.map(function (entry) { return '<li>' + escapeHtml(entry) + '</li>'; }).join('') +
            '</ul>' +
          '</div>' +
        '</div>';

    html += '<aside class="demo-inspector">' +
      '<div class="demo-inspector-head">' +
        '<span class="badge badge--amber">Day 5 FD Sign-Off Queue</span>' +
        '<span class="mono" style="font-size:0.78rem;">Role: Finance Director</span>' +
      '</div>' +
      '<p class="muted" style="margin:0.5rem 0 0.85rem;">Our verification agents freeze legacy anomalies for one human decision rather than guessing.</p>';

    FD_EXCEPTIONS.forEach(function (ex) {
      var chosen = state.royaltyDecisions[ex.id];
      html += '<div class="demo-ex-card ' + (chosen ? 'is-resolved' : '') + '">' +
        '<div class="demo-ex-title">' + escapeHtml(ex.ref) + '</div>' +
        '<p style="font-size:0.86rem;margin:0.35rem 0;">' + escapeHtml(ex.issue) + '</p>' +
        '<p class="muted mono" style="font-size:0.76rem;margin:0 0 0.65rem;">Evidence: ' + escapeHtml(ex.evidence) + '</p>' +
        '<div class="demo-ex-actions">';

      ex.options.forEach(function (opt) {
        var active = chosen === opt.key;
        html += '<button type="button" class="btn ' + (active ? 'btn--primary' : 'btn--secondary') + '" data-ex-id="' + ex.id + '" data-ex-choice="' + opt.key + '">' +
          (active ? '&#10003; ' : '') + escapeHtml(opt.label) +
        '</button>';
      });

      html += '</div></div>';
    });

    html += '</aside></div></div>';
    return html;
  }

  function renderCharityTab() {
    var filtered = CHARITY_ROWS.filter(function (row) {
      return state.charityFilter === 'all' || row.category === state.charityFilter;
    });

    var missedTotal = CHARITY_ROWS.reduce(function (sum, r) {
      return sum + (r.category === 'missed' ? r.recoverable : 0);
    }, 0);
    var activeRecoverable = state.includeMissedInBatch ? missedTotal : 0;
    var tier = HOSTING_TIERS[state.hostingMode];

    var html = '' +
      '<div class="demo-panel">' +
        '<div class="demo-head">' +
          '<div>' +
            '<span class="badge badge--green">Charities · 4-Yr Gift Aid + Hosting Switcher</span>' +
            '<h2 style="margin:0.5rem 0 0.25rem;">3-Way Gift Aid Recovery &amp; Free 10-Seat monday.com Nonprofit Hub</h2>' +
            '<p class="muted" style="margin:0;">Cross-checks Access/RE7 declarations against Stripe/JustGiving/CAF bank payouts and HMRC R68 claims with strict SORP Restricted Fund protection.</p>' +
          '</div>' +
        '</div>' +

        '<div class="demo-kpis">' +
          '<div class="demo-kpi demo-kpi--ok"><span>4-Year Recoverable Gift Aid</span><strong>' + formatGBP(activeRecoverable) + '</strong></div>' +
          '<div class="demo-kpi"><span>Compliance Blocked (Clawback Prevented)</span><strong>£1,250.00 Risk Stopped</strong></div>' +
          '<div class="demo-kpi demo-kpi--ok"><span>SORP Restricted Cross-Fund Leaks</span><strong>0 (Verified)</strong></div>' +
          '<div class="demo-kpi"><span>Selected Workspace Cost</span><strong>' + escapeHtml(state.hostingMode === 'sovereign' ? '£99–£399/mo' : '£0/mo Seats') + '</strong></div>' +
        '</div>' +

        '<div class="demo-controls">' +
          '<div class="demo-pills" role="group" aria-label="Filter Gift Aid rows">' +
            '<button type="button" class="lab-pill ' + (state.charityFilter === 'all' ? 'is-active' : '') + '" data-ga-filter="all">All Audited Rows (5)</button>' +
            '<button type="button" class="lab-pill ' + (state.charityFilter === 'missed' ? 'is-active' : '') + '" data-ga-filter="missed">Missed 4-Yr Claims (+£14,625)</button>' +
            '<button type="button" class="lab-pill ' + (state.charityFilter === 'matched' ? 'is-active' : '') + '" data-ga-filter="matched">Matched &amp; Claimed</button>' +
            '<button type="button" class="lab-pill ' + (state.charityFilter === 'blocked' ? 'is-active' : '') + '" data-ga-filter="blocked">Blocked (Zero Clawback)</button>' +
          '</div>' +
          '<label class="demo-toggle">' +
            '<input type="checkbox" id="chk-ga-batch"' + (state.includeMissedInBatch ? ' checked' : '') + '>' +
            '<span>Include verified missed claims in HMRC R68 batch</span>' +
          '</label>' +
        '</div>' +

        '<div class="demo-table-wrap">' +
          '<table class="data-table demo-table">' +
            '<thead><tr><th>Donor &amp; Date</th><th>Channel &amp; SORP Fund</th><th>Donation</th><th>GAD &amp; Bank Proof</th><th>HMRC R68 Status</th><th>Recoverable</th></tr></thead>' +
            '<tbody>';

    filtered.forEach(function (r) {
      var badge = r.category === 'missed' ? 'badge--green' : (r.category === 'blocked' ? 'badge--amber' : '');
      var recAmt = (r.category === 'missed' && state.includeMissedInBatch) ? r.recoverable : 0;
      html += '<tr>' +
        '<td><strong>' + escapeHtml(r.donor) + '</strong><br><span class="mono muted" style="font-size:0.8rem;">' + escapeHtml(r.date) + '</span></td>' +
        '<td>' + escapeHtml(r.channel) + '<br><span class="badge" style="margin-top:0.2rem;">' + escapeHtml(r.fund) + '</span></td>' +
        '<td class="mono">' + formatGBP(r.donation) + '</td>' +
        '<td style="font-size:0.84rem;">' + escapeHtml(r.gadStatus) + '<br><span class="muted">' + escapeHtml(r.note) + '</span></td>' +
        '<td><span class="badge ' + badge + '">' + escapeHtml(r.hmrcStatus) + '</span></td>' +
        '<td class="mono"><strong>' + formatGBP(recAmt) + '</strong></td>' +
      '</tr>';
    });

    html += '</tbody></table></div>';

    html += '<div class="demo-hosting-box">' +
      '<div class="demo-hosting-head">' +
        '<div>' +
          '<span class="badge badge--amber">Interactive Deployment Switcher</span>' +
          '<h3 style="margin:0.45rem 0 0.2rem;">Compare Where Your Verified Charity System Runs</h3>' +
        '</div>' +
        '<div class="demo-pills">' +
          '<button type="button" class="lab-pill ' + (state.hostingMode === 'local' ? 'is-active' : '') + '" data-host-mode="local">Local / MSP (£0/mo)</button>' +
          '<button type="button" class="lab-pill ' + (state.hostingMode === 'sovereign' ? 'is-active' : '') + '" data-host-mode="sovereign">Managed Sovereign (£99–£399/mo)</button>' +
          '<button type="button" class="lab-pill ' + (state.hostingMode === 'monday' ? 'is-active' : '') + '" data-host-mode="monday">monday.com Nonprofit (10 Free Seats)</button>' +
        '</div>' +
      '</div>' +

      '<div class="demo-hosting-card">' +
        '<div class="demo-hosting-meta">' +
          '<div><span>Selected Architecture</span><strong>' + escapeHtml(tier.name) + '</strong></div>' +
          '<div><span>Ongoing Cost</span><strong class="mono">' + escapeHtml(tier.monthly) + '</strong></div>' +
          '<div><span>Data Residency</span><strong>' + escapeHtml(tier.residency) + '</strong></div>' +
          '<div><span>Jurisdiction Class</span><strong>' + escapeHtml(tier.sovereignty) + '</strong></div>' +
        '</div>' +
        '<p style="margin:0.75rem 0 0.4rem;"><strong>Best Fit:</strong> ' + escapeHtml(tier.idealFor) + '</p>' +
        '<ul class="demo-proof-list">' +
          tier.bullets.map(function (b) { return '<li>' + escapeHtml(b) + '</li>'; }).join('') +
        '</ul>' +
        '<p class="muted" style="font-size:0.85rem;margin:0.5rem 0 0;"><strong>Compliance &amp; Architecture Note:</strong> ' + escapeHtml(tier.caveat) + '</p>' +
      '</div>' +
    '</div></div>';

    return html;
  }

  function downloadFilteredOperaCSV() {
    var filtered = OPERA_ROWS.filter(function (row) {
      if (state.operaPeriod !== 'ALL' && row.period !== state.operaPeriod) return false;
      if (state.operaTable !== 'ALL' && row.table !== state.operaTable) return false;
      if (state.operaQuery.trim()) {
        var q = state.operaQuery.trim().toLowerCase();
        var hay = (row.ref + ' ' + row.counterparty + ' ' + row.desc + ' ' + row.table + ' ' + row.period).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    var lines = ['ID,Period,Table,SourceDBF,Date,Reference,Counterparty,NetGBP,VATGBP,GrossGBP,VATBoxes,ReconciliationStatus,SHA256'];
    filtered.forEach(function (r) {
      var cells = [
        r.id, r.period, r.table, r.dbf, r.date, r.ref,
        '"' + r.counterparty.replace(/"/g, '""') + '"',
        r.net.toFixed(2), r.vat.toFixed(2), r.gross.toFixed(2),
        '"' + r.vatBox + '"', r.status, r.sha256
      ];
      lines.push(cells.join(','));
    });

    var blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', 'certdale-opera3-sample-tieout.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* -----------------------------------------------------------------------
     MAIN RENDER & EVENT DELEGATION
     ----------------------------------------------------------------------- */
  function render() {
    var tabs = [
      { id: 'opera', title: '1. Audit Archive (Opera 3 VFP)', sub: 'Search ledger · SHA-256 proofs · Export CSV' },
      { id: 'royalty', title: '2. Bespoke Workbench (Royalties)', sub: 'Bradbury Phillips · FD Day 5 Queue' },
      { id: 'charity', title: '3. Charity Gift Aid + Hosting Hub', sub: '4-Yr Recovery · Free 10-Seat monday.com' }
    ];

    var bodyHtml = '';
    if (state.activeTab === 'opera') bodyHtml = renderOperaTab();
    else if (state.activeTab === 'royalty') bodyHtml = renderRoyaltyTab();
    else bodyHtml = renderCharityTab();

    root.innerHTML = '' +
      '<div class="demo-tabs" role="tablist" aria-label="Interactive Certdale product demos">' +
        tabs.map(function (t) {
          var active = state.activeTab === t.id;
          return '<button type="button" role="tab" aria-selected="' + (active ? 'true' : 'false') + '" class="demo-tab' + (active ? ' is-active' : '') + '" data-demo-tab="' + t.id + '">' +
            '<strong>' + escapeHtml(t.title) + '</strong>' +
            '<span>' + escapeHtml(t.sub) + '</span>' +
          '</button>';
        }).join('') +
      '</div>' +
      bodyHtml;
  }

  root.addEventListener('click', function (e) {
    var tabBtn = e.target.closest('[data-demo-tab]');
    if (tabBtn) {
      state.activeTab = tabBtn.getAttribute('data-demo-tab');
      render();
      return;
    }

    var operaRow = e.target.closest('[data-opera-id]');
    if (operaRow) {
      state.operaSelectedId = operaRow.getAttribute('data-opera-id');
      render();
      return;
    }

    if (e.target.closest('#btn-download-csv')) {
      downloadFilteredOperaCSV();
      return;
    }

    var exBtn = e.target.closest('[data-ex-id]');
    if (exBtn) {
      var exId = exBtn.getAttribute('data-ex-id');
      var choice = exBtn.getAttribute('data-ex-choice');
      state.royaltyDecisions[exId] = choice;
      FD_EXCEPTIONS.forEach(function (ex) {
        if (ex.id === exId) {
          ex.options.forEach(function (opt) {
            if (opt.key === choice) {
              state.royaltyLog.unshift('FD Sign-Off (' + ex.ref + '): ' + opt.note);
            }
          });
        }
      });
      render();
      return;
    }

    if (e.target.closest('#btn-reset-royalty')) {
      state.royaltyDecisions = {};
      state.royaltyLog = ['System: Reset demo queue · Loaded 4 synthetic Bradbury Phillips titles · Base duplicate-fee savings £2,400.00 verified.'];
      render();
      return;
    }

    var gaPill = e.target.closest('[data-ga-filter]');
    if (gaPill) {
      state.charityFilter = gaPill.getAttribute('data-ga-filter');
      render();
      return;
    }

    var hostPill = e.target.closest('[data-host-mode]');
    if (hostPill) {
      state.hostingMode = hostPill.getAttribute('data-host-mode');
      render();
    }
  });

  root.addEventListener('change', function (e) {
    if (e.target.id === 'opera-period') {
      state.operaPeriod = e.target.value;
      render();
    } else if (e.target.id === 'opera-table') {
      state.operaTable = e.target.value;
      render();
    } else if (e.target.id === 'chk-ga-batch') {
      state.includeMissedInBatch = e.target.checked;
      render();
    }
  });

  root.addEventListener('input', function (e) {
    if (e.target.id === 'opera-search') {
      state.operaQuery = e.target.value;
      var caretPos = e.target.selectionStart;
      render();
      var freshInput = document.getElementById('opera-search');
      if (freshInput) {
        freshInput.focus();
        try { freshInput.setSelectionRange(caretPos, caretPos); } catch (err) {}
      }
    }
  });

  render();
})();
