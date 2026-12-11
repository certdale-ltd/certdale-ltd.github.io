/* Zero-tracker progressive enhancement for navigation, diff inspector, and scoping brief */

(function () {
  "use strict";

  // 1. Accessible Solutions dropdown menu
  var dropdownBtn = document.querySelector("[data-dropdown-toggle]");
  var dropdownMenu = document.querySelector("[data-dropdown-menu]");

  function setDropdown(open) {
    if (!dropdownBtn || !dropdownMenu) return;
    dropdownBtn.setAttribute("aria-expanded", open ? "true" : "false");
    dropdownMenu.classList.toggle("is-open", open);
  }

  if (dropdownBtn && dropdownMenu) {
    dropdownBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var isOpen = dropdownMenu.classList.contains("is-open");
      setDropdown(!isOpen);
    });

    document.addEventListener("click", function (e) {
      if (!dropdownMenu.contains(e.target) && e.target !== dropdownBtn) {
        setDropdown(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        setDropdown(false);
      }
    });
  }

  // 2. Mobile navigation drawer
  var mobileToggle = document.querySelector("[data-mobile-toggle]");
  var mobileDrawer = document.querySelector("[data-mobile-drawer]");

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", function () {
      var isOpen = mobileDrawer.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // 3. Interactive Forensic Reconciliation Diff Inspector (Homepage)
  var DIFF_DATASETS = {
    publishing: {
      manifest: "MANIFEST: BPRights_20yr_Snapshot.bak · SHA-256 verified · 0/1,888 mismatches",
      rows: [
        {
          id: "CONTRACT #4018 · UK Hardcover Subsidiary Split",
          badge: "Policy Rate Conflict",
          badgeClass: "badge--red",
          oldVal: "Legacy DB row: Default 10.00% flat · Balance marked 'Outstanding'",
          newVal: "Verified Tie-Out: Tiered 12.5% above 5,000 copies · £1,420.50 unpaid credit found",
          proof: "Proof: Tier 1 Signed Contract PDF (2011, p.4 cl.7b) + Q4 Bank Advice #8841"
        },
        {
          id: "LEDGER #1104 · Twin Advance Entry",
          badge: "2x Double-Count Caught",
          badgeClass: "badge--amber",
          oldVal: "Legacy DB row: Advance £6,000.00 recorded twice under duplicate title IDs",
          newVal: "Verified Tie-Out: Single £6,000.00 tranche reconciled · Recoupment corrected",
          proof: "Proof: Tier 2 Xero Supplier Ledger + Bank Statement Ref ADV-2019-09"
        },
        {
          id: "ROYALTY #7721 · Withholding Tax Credit",
          badge: "Cash Recovered",
          badgeClass: "badge--green",
          oldVal: "Legacy DB row: Gross receipt misposted net of 15% overseas WHT",
          newVal: "Verified Tie-Out: £842.10 WHT reclaimable schedule generated for accountant",
          proof: "Proof: Tier 1 Licensee Royalty Statement + Treaty Relief Form"
        }
      ]
    },
    opera3: {
      manifest: "MANIFEST: O3_VFP_DBF_Read · dbfread engine-free · VAT Tidy scope disclosed",
      rows: [
        {
          id: "NOMINAL NACNT/NTRAN · 6-Year Trial Balance",
          badge: "Balanced to £0.00",
          badgeClass: "badge--green",
          oldVal: "Vendor exit option: Expensive multi-year read-only server licence",
          newVal: "Verified Archive: Full 72-month NTRAN drilldown + PDF invoices owned outright",
          proof: "Proof: Direct .dbf/.fpt read + Statutory Accounts Trial Balance tie-out"
        },
        {
          id: "VAT ZVTRAN / ZTAX · Boxes 1-9 Reconciliation",
          badge: "VAT Tidy Disclosed",
          badgeClass: "badge--amber",
          oldVal: "Caveat flagged: Opera VAT Tidy purged line detail on closed 2021-2023 periods",
          newVal: "Verified Archive: Closed periods tied to filed HMRC MTD return PDFs + ZTAX headers",
          proof: "Proof: Historical HMRC MTD Return Receipts + Nominal Control Accounts"
        },
        {
          id: "SALES & PURCHASE · STRAN / PTRAN -> SALLOC / PALLOC",
          badge: "Zero Orphan Allocations",
          badgeClass: "badge--green",
          oldVal: "Legacy VFP index: 34 unlinked .cdx pointers on archived invoices",
          newVal: "Verified Archive: All AR/AP aged debtor & creditor balances tied at cutoff",
          proof: "Proof: Year-End AR/AP Control Reconciliation + Linked Invoice PDFs"
        }
      ]
    },
    charity: {
      manifest: "MANIFEST: Charity_CRM_Archive · 4-Year Gift Aid Window · Zero PII in Logs",
      rows: [
        {
          id: "DONOR BATCH #209 · Missing Declaration Link",
          badge: "Unclaimed Gift Aid Found",
          badgeClass: "badge--green",
          oldVal: "Legacy Access DB: 148 recurring gifts tagged 'No Declaration' after 2023 import",
          newVal: "Verified Tie-Out: Valid oral/web declarations matched -> £4,812.50 eligible claim",
          proof: "Proof: Tier 1 Archived Sign-Up Audit Log + Stripe/JustGiving Payout CSV"
        },
        {
          id: "GRANT #088 · Restricted Fund Misallocation",
          badge: "Trustee Audit Fix",
          badgeClass: "badge--amber",
          oldVal: "Legacy FileMaker: Split grant posted to unrestricted general ledger code",
          newVal: "Verified Tie-Out: Re-mapped to Restricted Youth Fund for SORP reporting",
          proof: "Proof: Tier 1 Funder Award Letter + Sage Fund Balance Sheet"
        },
        {
          id: "RE7 EXIT SNAPSHOT · Constituent History (Pre-Sep 2027)",
          badge: "HMRC 6-Yr Compliant",
          badgeClass: "badge--green",
          oldVal: "Problem: New CRM carries only active donors; 15 years of audit history stranded",
          newVal: "Verified Archive: Searchable read-only SQLite + PDF bundle · £0/mo local hosting",
          proof: "Proof: MD5 Manifest (.FROZEN.md5) + Charity Commission Return Tie-Out"
        }
      ]
    }
  };

  var tabButtons = document.querySelectorAll("[data-diff-tab]");
  var diffRowsEl = document.querySelector("[data-diff-rows]");
  var diffManifestEl = document.querySelector("[data-diff-manifest]");

  function renderDiff(key) {
    var data = DIFF_DATASETS[key];
    if (!data || !diffRowsEl || !diffManifestEl) return;

    tabButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-diff-tab") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    diffRowsEl.innerHTML = data.rows
      .map(function (row) {
        return (
          '<div class="diff-row">' +
          '<div class="diff-row-top">' +
          '<span class="diff-record-id">' + row.id + "</span>" +
          '<span class="badge ' + row.badgeClass + '">' + row.badge + "</span>" +
          "</div>" +
          '<div class="diff-lines">' +
          '<div class="diff-old">- ' + row.oldVal + "</div>" +
          '<div class="diff-new">+ ' + row.newVal + "</div>" +
          '<div class="diff-proof">' + row.proof + "</div>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    diffManifestEl.textContent = data.manifest;
  }

  if (tabButtons.length && diffRowsEl) {
    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderDiff(btn.getAttribute("data-diff-tab"));
      });
    });
  }

  // 4. Diagnostic Scoping Form (Zero third-party transmission; builds structured local brief)
  var form = document.getElementById("diagnostic-form");
  var errorBox = document.getElementById("diagnostic-error");
  var outputBox = document.getElementById("diagnostic-output");
  var summaryPre = document.getElementById("diagnostic-summary-text");
  var copyBtn = document.getElementById("copy-brief-btn");
  var mailtoLink = document.getElementById("mailto-brief-link");

  if (form && errorBox && outputBox && summaryPre) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errorBox.hidden = true;
      errorBox.textContent = "";

      var orgName = (form.orgName.value || "").trim();
      var workEmail = (form.workEmail.value || "").trim();
      var sector = (form.sector.value || "").trim();
      var legacyStack = (form.legacyStack.value || "").trim();
      var primaryGoal = (form.primaryGoal.value || "").trim();
      var sovereigntyTier = (form.sovereigntyTier.value || "").trim();
      var notes = (form.contextNotes.value || "").trim();

      if (!orgName || !workEmail || !sector || !legacyStack || !primaryGoal || !sovereigntyTier) {
        errorBox.textContent = "Please complete all required scoping fields before generating your diagnostic brief.";
        errorBox.hidden = false;
        outputBox.hidden = true;
        return;
      }

      var targetEmail = form.getAttribute("data-contact-email") || "hello@companyname.co.uk";
      var briefLines = [
        "PHASE 0 FORENSIC DIAGNOSTIC SCOPING BRIEF",
        "=========================================",
        "Organization:            " + orgName,
        "Work Email:              " + workEmail,
        "Sector / Role:           " + sector,
        "Legacy Stack:            " + legacyStack,
        "Primary Goal:            " + primaryGoal,
        "Data Sovereignty Tier:   " + sovereigntyTier,
        "High-Level Context:      " + (notes || "None provided (awaiting Mutual NDA before file sharing)"),
        "",
        "SECURITY CONFIRMATION:",
        "No database backups, contracts, or personal data were attached to this scoping request.",
        "Please issue Mutual NDA, UK GDPR Art. 28 DPA, and encrypted single-tenant UK upload vault credentials."
      ];
      var briefText = briefLines.join("\n");

      summaryPre.textContent = briefText;
      if (mailtoLink) {
        var subject = encodeURIComponent("Phase 0 Diagnostic Scoping: " + orgName + " (" + legacyStack + ")");
        var body = encodeURIComponent(briefText);
        mailtoLink.setAttribute("href", "mailto:" + targetEmail + "?subject=" + subject + "&body=" + body);
      }

      outputBox.hidden = false;
      outputBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText(summaryPre.textContent || "").then(function () {
          var original = copyBtn.textContent;
          copyBtn.textContent = "Copied to Clipboard";
          setTimeout(function () {
            copyBtn.textContent = original;
          }, 2000);
        });
      });
    }
  }

  // 5. Typography & Logo Studio Live Context Tester (logo-concepts.html only)
  var stageNavMark = document.getElementById("stage-nav-mark");
  var stageLight = document.getElementById("stage-light-card");
  var stageDark = document.getElementById("stage-dark-card");
  var previewButtons = document.querySelectorAll("[data-logo-preview]");

  function activateLogoPreview(optionKey, shouldScroll) {
    var sourceCard = document.getElementById("option-" + optionKey);
    if (!sourceCard || !stageNavMark || !stageLight || !stageDark) return;

    var navSrc = sourceCard.querySelector(".lab-nav-source");
    var lightSrc = sourceCard.querySelector(".lab-specimen-light");
    var darkSrc = sourceCard.querySelector(".lab-specimen-dark");
    if (!navSrc || !lightSrc || !darkSrc) return;

    stageNavMark.innerHTML = navSrc.innerHTML;
    stageLight.innerHTML = lightSrc.outerHTML;
    stageDark.innerHTML = darkSrc.outerHTML;

    document.querySelectorAll(".lab-pill[data-logo-preview]").forEach(function (pill) {
      pill.classList.toggle("is-active", pill.getAttribute("data-logo-preview") === optionKey);
    });

    if (shouldScroll) {
      stageNavMark.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  if (stageNavMark && stageLight && stageDark && previewButtons.length) {
    activateLogoPreview("A", false);
    previewButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-logo-preview");
        var isCardBtn = !btn.classList.contains("lab-pill");
        activateLogoPreview(key, isCardBtn);
      });
    });
  }
})();
