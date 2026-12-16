(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   * Constants
   * ------------------------------------------------------------------ */

  var LS = {
    draft: "writingApp.draft.v1",
    phrases: "writingApp.phrases.v1",
    history: "writingApp.history.v1",
    seedVersion: "writingApp.seedVersion.v1",
    removedSeeds: "writingApp.removedSeeds.v1",
    pinned: "writingApp.pinned.v1",
    usage: "writingApp.usage.v1"
  };

  var HISTORY_LIMIT = 30;
  var RECENT_PREVIEW = 3;
  var PHRASE_PREVIEW = 50;
  var SUGGESTION_LIMIT = 5;
  var MAX_PHRASE_LENGTH = 200;

  // Renames applied to lists created by older versions, so updates do not
  // leave duplicate misspellings behind.
  var SEED_MIGRATIONS = {
    2: {
      rename: {
        "Aungmy\u200caythazan Township (Mandalay Region)": "Aungmyaythazan Township (Mandalay Region)",
        "thantlang Township (Chin State)": "Thantlang Township (Chin State)",
        "Langhko Township (Southern Shan State)": "Langkho Township (Southern Shan State)",
        "Ywarthit Town (Bawlake Township, Kayah State)": "Ywarthit Town (Bawlakhe Township, Kayah State)",
        "Mawlamyaing Township (Mon State)": "Mawlamyine Township (Mon State)",
        "aridropped some packages of rations and ammunition": "airdropped some packages of rations and ammunition",
        "pro-military media reported that ": "pro-military media reported that"
      }
    },
    4: {
      rename: {
        "Group 1: Kachin, Chin, Rakhine, Ayeyarwady, Shan and Magway": "Group 1: Kachin, Chin, Rakhine, Ayeyarwaddy, Shan and Magway",
        "Group 1: Kachin, Chin, Rakhine, Ayeyarwady, Shan and Magway. Group 2: Sagaing, Mandalay, Bago, Nay Pyi Taw, Yangon, Kayin, Kayah, Mon and Tanintharyi": "Group 1: Kachin, Chin, Rakhine, Ayeyarwaddy, Shan and Magway. Group 2: Sagaing, Mandalay, Bago, Nay Pyi Taw, Yangon, Kayin, Kayah, Mon and Tanintharyi",
        "Bogale Township (Ayeyarwady Region)": "Bogale Township (Ayeyarwaddy Region)",
        "Danubyu Township (Ayeyarwady Region)": "Danubyu Township (Ayeyarwaddy Region)",
        "Dedaye Township (Ayeyarwady Region)": "Dedaye Township (Ayeyarwaddy Region)",
        "Einme Township (Ayeyarwady Region)": "Einme Township (Ayeyarwaddy Region)",
        "Hinthada Township (Ayeyarwady Region)": "Hinthada Township (Ayeyarwaddy Region)",
        "Ingapu Township (Ayeyarwady Region)": "Ingapu Township (Ayeyarwaddy Region)",
        "Kangyidaunt Township (Ayeyarwady Region)": "Kangyidaunt Township (Ayeyarwaddy Region)",
        "Kyaiklat Township (Ayeyarwady Region)": "Kyaiklat Township (Ayeyarwaddy Region)",
        "Kyangin Township (Ayeyarwady Region)": "Kyangin Township (Ayeyarwaddy Region)",
        "Kyaunggon Township (Ayeyarwady Region)": "Kyaunggon Township (Ayeyarwaddy Region)",
        "Kyonpyaw Township (Ayeyarwady Region)": "Kyonpyaw Township (Ayeyarwaddy Region)",
        "Labutta Township (Ayeyarwady Region)": "Labutta Township (Ayeyarwaddy Region)",
        "Lemyethna Township (Ayeyarwady Region)": "Lemyethna Township (Ayeyarwaddy Region)",
        "Maubin Township (Ayeyarwady Region)": "Maubin Township (Ayeyarwaddy Region)",
        "Mawlamyinegyun Township (Ayeyarwady Region)": "Mawlamyinegyun Township (Ayeyarwaddy Region)",
        "Myanaung Township (Ayeyarwady Region)": "Myanaung Township (Ayeyarwaddy Region)",
        "Myaungmya Township (Ayeyarwady Region)": "Myaungmya Township (Ayeyarwaddy Region)",
        "Ngapudaw Township (Ayeyarwady Region)": "Ngapudaw Township (Ayeyarwaddy Region)",
        "Nyaungdon Township (Ayeyarwady Region)": "Nyaungdon Township (Ayeyarwaddy Region)",
        "Pantanaw Township (Ayeyarwady Region)": "Pantanaw Township (Ayeyarwaddy Region)",
        "Pathein Township (Ayeyarwady Region)": "Pathein Township (Ayeyarwaddy Region)",
        "Pyapon Township (Ayeyarwady Region)": "Pyapon Township (Ayeyarwaddy Region)",
        "Thabaung Township (Ayeyarwady Region)": "Thabaung Township (Ayeyarwaddy Region)",
        "Wakema Township (Ayeyarwady Region)": "Wakema Township (Ayeyarwaddy Region)",
        "Yegyi Township (Ayeyarwady Region)": "Yegyi Township (Ayeyarwaddy Region)",
        "Yekyi Township (Ayeyarwady Region)": "Yekyi Township (Ayeyarwaddy Region)",
        "Zalun Township (Ayeyarwady Region)": "Zalun Township (Ayeyarwaddy Region)",
        "Ahmar Town (Pyapon Township, Ayeyarwady Region)": "Ahmar Town (Pyapon Township, Ayeyarwaddy Region)",
        "Ahtaung Town (Kyonpyaw Township, Ayeyarwady Region)": "Ahtaung Town (Kyonpyaw Township, Ayeyarwaddy Region)",
        "Ahthoke Town (Yegyi Township, Ayeyarwady Region)": "Ahthoke Town (Yegyi Township, Ayeyarwaddy Region)",
        "Batye Town (Kyangin Township, Ayeyarwady Region)": "Batye Town (Kyangin Township, Ayeyarwaddy Region)",
        "Chaung Thar Town (Pathein Township, Ayeyarwady Region)": "Chaung Thar Town (Pathein Township, Ayeyarwaddy Region)",
        "Du Yar Town (Hinthada Township, Ayeyarwady Region)": "Du Yar Town (Hinthada Township, Ayeyarwaddy Region)",
        "Hainggyikyun Town (Ngapudaw Township, Ayeyarwady Region)": "Hainggyikyun Town (Ngapudaw Township, Ayeyarwaddy Region)",
        "Htoogyi Town (Ingapu Township, Ayeyarwady Region)": "Htoogyi Town (Ingapu Township, Ayeyarwaddy Region)",
        "In Pin Town (Myanaung Township, Ayeyarwady Region)": "In Pin Town (Myanaung Township, Ayeyarwaddy Region)",
        "Kanaung Town (Myanaung Township, Ayeyarwady Region)": "Kanaung Town (Myanaung Township, Ayeyarwaddy Region)",
        "Kyonmangae Town (Wakema Township, Ayeyarwady Region)": "Kyonmangae Town (Wakema Township, Ayeyarwaddy Region)",
        "Labutta (3) Mile Town (Labutta Township, Ayeyarwady Region)": "Labutta (3) Mile Town (Labutta Township, Ayeyarwaddy Region)",
        "Me Za Li Kone Town (Ingapu Township, Ayeyarwady Region)": "Me Za Li Kone Town (Ingapu Township, Ayeyarwaddy Region)",
        "Ngathaingchaung Town (Yegyi Township, Ayeyarwady Region)": "Ngathaingchaung Town (Yegyi Township, Ayeyarwaddy Region)",
        "Ngayokekaung Town (Ngapudaw Township, Ayeyarwady Region)": "Ngayokekaung Town (Ngapudaw Township, Ayeyarwaddy Region)",
        "Ngwesaung Town (Pathein Township, Ayeyarwady Region)": "Ngwesaung Town (Pathein Township, Ayeyarwaddy Region)",
        "Pyinsalu Town (Labutta Township, Ayeyarwady Region)": "Pyinsalu Town (Labutta Township, Ayeyarwaddy Region)",
        "Shwethaungyan Town (Pathein Township, Ayeyarwady Region)": "Shwethaungyan Town (Pathein Township, Ayeyarwaddy Region)",
        "Ta Loke Htaw Town (Hinthada Township, Ayeyarwady Region)": "Ta Loke Htaw Town (Hinthada Township, Ayeyarwaddy Region)"
      }
    },
    5: {
      remove: [
        "Yekyi Township (Ayeyarwaddy Region)",
        "Yekyi Township (Ayeyarwady Region)"
      ]
    }
  };

  /* ------------------------------------------------------------------ *
   * Elements
   * ------------------------------------------------------------------ */

  var editor = document.getElementById("editor");
  var suggestBar = document.getElementById("suggest-bar");
  var suggestStatus = document.getElementById("suggest-status");
  var wordcount = document.getElementById("wordcount");
  var themeToggle = document.getElementById("theme-toggle");
  var phraseInput = document.getElementById("phrase-input");
  var phraseError = document.getElementById("phrase-error");
  var phraseFilterInput = document.getElementById("phrase-filter");
  var phraseCount = document.getElementById("phrase-count");
  var phraseList = document.getElementById("phrase-list");
  var phraseMore = document.getElementById("phrase-more");
  var historyList = document.getElementById("history-list");
  var historyMore = document.getElementById("history-more");
  var storageStatus = document.getElementById("storage-status");
  var alertBox = document.getElementById("alert");
  var alertText = document.getElementById("alert-text");
  var alertExport = document.getElementById("alert-export");
  var saveBtn = document.getElementById("save-btn");
  var copyBtn = document.getElementById("copy-btn");
  var clearBtn = document.getElementById("clear-btn");
  var focusBtn = document.getElementById("focus-btn");
  var installBtn = document.getElementById("install-btn");
  var downloadBtn = document.getElementById("download-btn");
  var backupBtn = document.getElementById("backup-btn");
  var restoreBtn = document.getElementById("restore-btn");
  var restoreFile = document.getElementById("restore-file");

  /* ------------------------------------------------------------------ *
   * Small helpers
   * ------------------------------------------------------------------ */

  function byLower(list) {
    var map = Object.create(null);
    list.forEach(function (item) { map[item.toLowerCase()] = true; });
    return map;
  }

  function uniqueByLower(list) {
    var seen = Object.create(null);
    var out = [];
    list.forEach(function (item) {
      var key = item.toLowerCase();
      if (!seen[key]) { seen[key] = true; out.push(item); }
    });
    return out;
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function timeNow() {
    var d = new Date();
    return pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  function fileStamp() {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) +
      "-" + pad(d.getHours()) + pad(d.getMinutes());
  }

  // date/ and time/ resolve against Yangon time, formatted the way the
  // daily write-ups use them: "15 November 2026" and "17:05 Hrs".
  function myanmarToday() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Yangon", day: "numeric", month: "long", year: "numeric"
    }).formatToParts(new Date());
    var d = "", m = "", y = "";
    parts.forEach(function (part) {
      if (part.type === "day") d = part.value;
      else if (part.type === "month") m = part.value;
      else if (part.type === "year") y = part.value;
    });
    return d + " " + m + " " + y;
  }

  function myanmarTime() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Yangon", hour: "2-digit", minute: "2-digit", hour12: false
    }).formatToParts(new Date());
    var h = "", mi = "";
    parts.forEach(function (part) {
      if (part.type === "hour") h = part.value;
      else if (part.type === "minute") mi = part.value;
    });
    return h + ":" + mi + " Hrs";
  }

  // Virtual shortcuts: not stored as phrases, resolved fresh on every
  // keystroke so the inserted text is always the current date/time.
  function dynamicTriggers() {
    return [
      { trigger: "date/", text: myanmarToday() },
      { trigger: "time/", text: myanmarTime() }
    ];
  }

  function fmtDate(iso) {
    try {
      return new Date(iso).toLocaleString(undefined, {
        year: "numeric", month: "short", day: "numeric",
        hour: "2-digit", minute: "2-digit"
      });
    } catch (e) { return ""; }
  }

  function newId() {
    return Date.now() + "-" + Math.random().toString(36).slice(2, 8);
  }

  // Buttons carry an optional <span class="btn-label"> so the icon or chip
  // around the text survives a label change.
  function labelNode(btn) {
    return btn.querySelector(".btn-label") || btn;
  }

  function setLabel(btn, label) {
    labelNode(btn).textContent = label;
  }

  function flashButton(btn, label) {
    var node = labelNode(btn);
    if (!node.dataset.original) node.dataset.original = node.textContent;
    node.textContent = label;
    clearTimeout(btn._flashTimer);
    btn._flashTimer = setTimeout(function () {
      node.textContent = node.dataset.original;
    }, 1200);
  }

  /* ------------------------------------------------------------------ *
   * Storage (all failures are visible to the user)
   * ------------------------------------------------------------------ */

  var storageAvailable = (function () {
    try {
      var key = "__writingAppProbe__";
      window.localStorage.setItem(key, "1");
      window.localStorage.removeItem(key);
      return true;
    } catch (e) { return false; }
  })();

  function read(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return { ok: true };
    } catch (e) {
      var full = e && (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED");
      return {
        ok: false,
        message: full
          ? "Browser storage is full. Download a backup now, then delete old entries."
          : "This browser is blocking local storage. Export your work to avoid losing it."
      };
    }
  }

  function showAlert(message) {
    alertText.textContent = message;
    alertBox.hidden = false;
  }

  function hideAlert() { alertBox.hidden = true; }

  function persist(key, value) {
    var result = write(key, value);
    if (!result.ok) showAlert(result.message);
    else hideAlert();
    return result.ok;
  }

  function setStatus(message, kind) {
    storageStatus.textContent = message;
    storageStatus.className = "status" + (kind ? " " + kind : "");
  }

  /* ------------------------------------------------------------------ *
   * Seed data
   * ------------------------------------------------------------------ */

  var seedVersion = 1;
  var seeds = [];

  (function loadSeedData() {
    var el = document.getElementById("seed-data");
    if (!el) return;
    try {
      var data = JSON.parse(el.textContent || "");
      if (data && typeof data.version === "number") seedVersion = data.version;
      if (data && Array.isArray(data.phrases)) {
        seeds = data.phrases
          .filter(function (p) { return p && typeof p.text === "string" && p.text.trim(); })
          .map(function (p) {
            return {
              text: p.text,
              trigger: typeof p.trigger === "string" ? p.trigger.toLowerCase() : ""
            };
          });
      }
    } catch (e) { seeds = []; }
  })();

  /* ------------------------------------------------------------------ *
   * Phrases: load, merge new seeds, keep deletions deleted
   * ------------------------------------------------------------------ */

  var removedSeeds = read(LS.removedSeeds, []);
  if (!Array.isArray(removedSeeds)) removedSeeds = [];
  removedSeeds = removedSeeds.filter(function (s) { return typeof s === "string" && s.trim(); });
  var removedSet = byLower(removedSeeds);

  var phrases = read(LS.phrases, null);
  var initNotice = "";

  function applySeedMigrations(fromVersion) {
    var changed = false;
    for (var version = fromVersion + 1; version <= seedVersion; version += 1) {
      var migration = SEED_MIGRATIONS[version];
      if (!migration) continue;
      var rename = migration.rename;
      if (rename) {
        phrases = phrases.map(function (text) {
          if (rename[text]) { changed = true; return rename[text]; }
          return text;
        });
        removedSeeds = removedSeeds.map(function (text) {
          if (rename[text]) { changed = true; return rename[text]; }
          return text;
        });
        var storedPins = read(LS.pinned, []);
        if (Array.isArray(storedPins)) {
          var pinsChanged = false;
          storedPins = storedPins.map(function (text) {
            if (rename[text]) { pinsChanged = true; return rename[text]; }
            return text;
          });
          if (pinsChanged) persist(LS.pinned, uniqueByLower(storedPins));
        }
        var storedUsage = read(LS.usage, {});
        if (storedUsage && typeof storedUsage === "object" && !Array.isArray(storedUsage)) {
          var usageChanged = false;
          Object.keys(storedUsage).forEach(function (text) {
            if (rename[text]) {
              storedUsage[rename[text]] = (storedUsage[rename[text]] || 0) + storedUsage[text];
              delete storedUsage[text];
              usageChanged = true;
            }
          });
          if (usageChanged) persist(LS.usage, storedUsage);
        }
      }
      if (migration.remove && migration.remove.length) {
        var removeSet = byLower(migration.remove);
        phrases = phrases.filter(function (text) {
          if (removeSet[text.toLowerCase()]) { changed = true; return false; }
          return true;
        });
        removedSeeds = removedSeeds.filter(function (text) {
          return !removeSet[text.toLowerCase()];
        });
        var pinsBeforeRemove = read(LS.pinned, []);
        if (Array.isArray(pinsBeforeRemove)) {
          var keptPins = pinsBeforeRemove.filter(function (text) {
            return !removeSet[text.toLowerCase()];
          });
          if (keptPins.length !== pinsBeforeRemove.length) persist(LS.pinned, keptPins);
        }
        var usageBeforeRemove = read(LS.usage, {});
        if (usageBeforeRemove && typeof usageBeforeRemove === "object" && !Array.isArray(usageBeforeRemove)) {
          var usageRemoved = false;
          Object.keys(usageBeforeRemove).forEach(function (text) {
            if (removeSet[text.toLowerCase()]) {
              delete usageBeforeRemove[text];
              usageRemoved = true;
            }
          });
          if (usageRemoved) persist(LS.usage, usageBeforeRemove);
        }
      }
    }
    if (changed) {
      phrases = uniqueByLower(phrases);
      removedSeeds = uniqueByLower(removedSeeds);
      removedSet = byLower(removedSeeds);
    }
    return changed;
  }

  if (!Array.isArray(phrases)) {
    phrases = uniqueByLower(
      seeds.map(function (s) { return s.text; })
        .filter(function (text) { return !removedSet[text.toLowerCase()]; })
    );
    persist(LS.phrases, phrases);
    persist(LS.seedVersion, seedVersion);
  } else {
    phrases = uniqueByLower(phrases.filter(function (s) {
      return typeof s === "string" && s.trim() && s.length <= 400;
    }));

    var appliedVersion = Number(read(LS.seedVersion, 0)) || 0;
    var added = 0;
    if (appliedVersion < seedVersion) {
      applySeedMigrations(appliedVersion);

      var present = byLower(phrases);
      seeds.forEach(function (seed) {
        var key = seed.text.toLowerCase();
        if (present[key] || removedSet[key]) return;
        phrases.push(seed.text);
        present[key] = true;
        added += 1;
      });
      persist(LS.phrases, phrases);
      persist(LS.removedSeeds, removedSeeds);
      persist(LS.seedVersion, seedVersion);
    }
    if (added) {
      initNotice = "Added " + added + " new auto text " + (added === 1 ? "item" : "items") + ".";
    }
  }

  /* ------------------------------------------------------------------ *
   * History
   * ------------------------------------------------------------------ */

  function sanitizeHistory(value) {
    if (!Array.isArray(value)) return [];
    var out = [];
    value.forEach(function (entry) {
      if (!entry || typeof entry !== "object") return;
      if (typeof entry.text !== "string" || !entry.text.trim()) return;
      out.push({
        id: entry.id == null ? newId() : String(entry.id),
        text: entry.text,
        date: typeof entry.date === "string" ? entry.date : new Date().toISOString()
      });
    });
    return out.slice(0, HISTORY_LIMIT);
  }

  var history = sanitizeHistory(read(LS.history, []));

  /* ------------------------------------------------------------------ *
   * Suggestion index
   * ------------------------------------------------------------------ */

  var phraseIndex = [];
  var triggerIndex = [];

  var pinned = read(LS.pinned, []);
  if (!Array.isArray(pinned)) pinned = [];
  pinned = uniqueByLower(pinned.filter(function (s) {
    return typeof s === "string" && s.trim();
  }));
  var pinnedSet = byLower(pinned);

  function savePinned() {
    pinnedSet = byLower(pinned);
    persist(LS.pinned, pinned);
  }

  function isPinned(text) {
    return !!pinnedSet[text.toLowerCase()];
  }

  // How often each phrase has been inserted; frequent phrases rank
  // higher in suggestions. Counts for phrases that no longer exist
  // are dropped on load.
  var usage = read(LS.usage, {});
  if (!usage || typeof usage !== "object" || Array.isArray(usage)) usage = {};
  (function sanitizeUsage() {
    var present = byLower(phrases);
    var clean = {};
    Object.keys(usage).forEach(function (text) {
      var count = usage[text];
      if (present[text.toLowerCase()] && typeof count === "number" && count > 0) {
        clean[text] = Math.floor(count);
      }
    });
    usage = clean;
  })();

  function usageCount(text) {
    return usage[text] || 0;
  }

  function recordUsage(text) {
    if (phrases.indexOf(text) === -1) return; // e.g. date/ and time/ inserts
    usage[text] = (usage[text] || 0) + 1;
    if (usage[text] > 1000) {
      Object.keys(usage).forEach(function (key) {
        usage[key] = Math.floor(usage[key] / 2);
      });
    }
    persist(LS.usage, usage);
  }

  // Pinned phrases come first, both in the Auto text list and in
  // suggestion ranking; relative order is otherwise unchanged.
  function orderedPhrases() {
    var first = [];
    var rest = [];
    phrases.forEach(function (text) {
      if (isPinned(text)) first.push(text);
      else rest.push(text);
    });
    return first.concat(rest);
  }

  function togglePin(text) {
    var key = text.toLowerCase();
    if (pinnedSet[key]) {
      pinned = pinned.filter(function (p) { return p.toLowerCase() !== key; });
    } else {
      pinned.push(text);
    }
    savePinned();
    rebuildIndex();
    renderPhrases();
    renderSuggestions();
  }

  function rebuildIndex() {
    phraseIndex = orderedPhrases().map(function (text) {
      return { text: text, lower: text.toLowerCase() };
    });

    var present = Object.create(null);
    phrases.forEach(function (text) { present[text] = true; });

    triggerIndex = seeds
      .filter(function (seed) { return seed.trigger && seed.trigger.length > 1 && present[seed.text]; })
      .map(function (seed) { return { text: seed.text, trigger: seed.trigger }; })
      .sort(function (a, b) { return a.trigger < b.trigger ? -1 : a.trigger > b.trigger ? 1 : 0; });
  }

  rebuildIndex();

  /* ------------------------------------------------------------------ *
   * Word and character count
   * ------------------------------------------------------------------ */

  var segmenter = null;
  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    try { segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" }); } catch (e) { segmenter = null; }
  }

  function countCharacters(text) {
    if (!text) return 0;
    if (segmenter) {
      var count = 0;
      var iterator = segmenter.segment(text);
      for (var part of iterator) { count += 1; }
      return count;
    }
    return Array.from(text).length;
  }

  function updateCount() {
    var text = editor.value;
    var trimmed = text.trim();
    var words = trimmed ? trimmed.split(/\s+/).length : 0;
    var characters = countCharacters(text);
    wordcount.textContent =
      words + (words === 1 ? " word" : " words") + " · " +
      characters + (characters === 1 ? " character" : " characters");
    wordcount.title = "Words are separated by spaces. Burmese text is measured more accurately by characters.";
  }

  /* ------------------------------------------------------------------ *
   * Draft autosave (debounced, flushed before leaving)
   * ------------------------------------------------------------------ */

  var draftTimer = null;

  function flushDraft() {
    if (draftTimer) { clearTimeout(draftTimer); draftTimer = null; }
    var result = write(LS.draft, editor.value);
    if (result.ok) {
      setStatus("Saved in this browser · " + timeNow());
    } else {
      setStatus("Not saved.", "error");
      showAlert(result.message);
    }
  }

  function scheduleDraftSave() {
    setStatus("Saving…");
    if (draftTimer) clearTimeout(draftTimer);
    draftTimer = setTimeout(flushDraft, 300);
  }

  /* ------------------------------------------------------------------ *
   * Auto-text suggestions
   * ------------------------------------------------------------------ */

  var composing = false;
  var currentMatches = [];
  var lastChipInsert = { match: null, time: 0 };
  var SUGGEST_TAIL = 400;

  function lastToken(text) {
    var match = text.match(/(\S+)$/);
    return match ? match[1] : "";
  }

  function hideSuggestions() {
    currentMatches = [];
    suggestBar.hidden = true;
    suggestBar.replaceChildren();
    suggestStatus.textContent = "";
  }

  // The typed text is the start of the shortcut, e.g. "pro-res" for "pro-res/".
  function triggerPrefixLength(beforeLower, trigger) {
    var max = Math.min(beforeLower.length, trigger.length);
    for (var n = max; n >= 2; n -= 1) {
      if (beforeLower.slice(-n) !== trigger.slice(0, n)) continue;
      var startIndex = beforeLower.length - n;
      if (startIndex === 0 || /\s/.test(beforeLower.charAt(startIndex - 1))) return n;
    }
    return 0;
  }

  function findMatches(before) {
    var beforeLower = before.toLowerCase();
    var token = lastToken(before);
    var tokenLower = token.toLowerCase();
    var seen = Object.create(null);
    var triggerMatches = [];
    var phraseMatches = [];

    var allTriggers = dynamicTriggers().concat(triggerIndex);
    for (var i = 0; i < allTriggers.length; i += 1) {
      var item = allTriggers[i];
      var length = triggerPrefixLength(beforeLower, item.trigger);
      if (length >= 2 && !seen[item.text]) {
        seen[item.text] = true;
        triggerMatches.push({ text: item.text, trigger: item.trigger, replaceLength: length });
      }
    }

    // Longest, most specific shortcut wins, and shorter matches inside it are dropped.
    // Equal-length shortcuts rank pinned first, then by how often each phrase is used.
    triggerMatches.sort(function (a, b) {
      return b.replaceLength - a.replaceLength ||
        (isPinned(b.text) ? 1 : 0) - (isPinned(a.text) ? 1 : 0) ||
        usageCount(b.text) - usageCount(a.text) ||
        (a.trigger < b.trigger ? -1 : a.trigger > b.trigger ? 1 : 0);
    });
    var keptStart = -1;
    var triggers = [];
    triggerMatches.forEach(function (match) {
      var start = beforeLower.length - match.replaceLength;
      if (keptStart !== -1 && start > keptStart) return;
      keptStart = start;
      triggers.push(match);
    });

    // Two-word match: "ye township" or "kanbalu townsh" still finds the
    // phrase, even though the space ends the single-word token.
    var twoWordMatches = [];
    var twoToken = before.match(/(\S+)\s+(\S+)$/);
    if (twoToken) {
      var twoText = (twoToken[1] + " " + twoToken[2]).toLowerCase();
      if (twoText.length >= 4) {
        for (var k = 0; k < phraseIndex.length; k += 1) {
          var twoPhrase = phraseIndex[k];
          if (twoPhrase.lower.indexOf(twoText) === 0 && twoPhrase.text.length > twoText.length && !seen[twoPhrase.text]) {
            seen[twoPhrase.text] = true;
            twoWordMatches.push({ text: twoPhrase.text, trigger: "", replaceLength: twoToken[0].length });
          }
        }
      }
    }

    if (token.length >= 2) {
      for (var j = 0; j < phraseIndex.length; j += 1) {
        var phrase = phraseIndex[j];
        if (phrase.lower.indexOf(tokenLower) === 0 && phrase.text.length > token.length && !seen[phrase.text]) {
          seen[phrase.text] = true;
          phraseMatches.push({ text: phrase.text, trigger: "", replaceLength: token.length });
        }
      }
    }

    // Pinned phrases first, then most-used; list order breaks ties.
    function byPinThenUsage(a, b) {
      var pinDiff = (isPinned(b.text) ? 1 : 0) - (isPinned(a.text) ? 1 : 0);
      return pinDiff || usageCount(b.text) - usageCount(a.text);
    }
    twoWordMatches.sort(byPinThenUsage);
    phraseMatches.sort(byPinThenUsage);

    return triggers.concat(twoWordMatches, phraseMatches).slice(0, SUGGESTION_LIMIT);
  }

  function renderSuggestions() {
    if (editor.selectionStart !== editor.selectionEnd) { hideSuggestions(); return; }

    var position = editor.selectionStart;
    var before = editor.value.slice(Math.max(0, position - SUGGEST_TAIL), position);
    if (!before.trim()) { hideSuggestions(); return; }

    var matches = findMatches(before);
    if (!matches.length) { hideSuggestions(); return; }

    if (!suggestBar.hidden && matches.length === currentMatches.length &&
        matches.every(function (m, i) {
          return m.text === currentMatches[i].text &&
            m.trigger === currentMatches[i].trigger &&
            m.replaceLength === currentMatches[i].replaceLength;
        })) {
      return;
    }

    currentMatches = matches;
    suggestBar.replaceChildren();

    var label = document.createElement("span");
    label.className = "suggest-label";
    label.textContent = "Auto text";
    suggestBar.appendChild(label);

    matches.forEach(function (match) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "suggest-chip";
      chip.textContent = (match.trigger ? match.trigger + " \u2192 " : "") + match.text;
      chip.title = "Insert: " + match.text;
      chip.setAttribute("aria-label", "Insert " + match.text);
      chip._match = match;
      chip.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        lastChipInsert = { match: match, time: Date.now() };
        insertPhrase(match);
      });
      chip.addEventListener("click", function () {
        if (lastChipInsert.match === match && Date.now() - lastChipInsert.time < 700) return;
        insertPhrase(match);
      });
      suggestBar.appendChild(chip);
    });

    suggestBar.hidden = false;
    suggestStatus.textContent = matches.length +
      (matches.length === 1 ? " suggestion available. " : " suggestions available. ") +
      "Press Alt+1 to insert the first.";
  }

  function insertPhrase(match) {
    var end = editor.selectionEnd || 0;
    var start = (editor.selectionStart || 0) - (match.replaceLength || 0);
    if (start < 0) start = 0;

    var insert = /\s$/.test(match.text) ? match.text : match.text + " ";
    replaceRange(insert, start, end);
    recordUsage(match.text);
    hideSuggestions();
    editor.focus();
    afterEdit();
  }

  /* ------------------------------------------------------------------ *
   * Phrase list
   * ------------------------------------------------------------------ */

  var phraseFilter = "";
  var phraseShowAll = false;

  function setPhraseError(message) {
    phraseError.textContent = message || "";
    if (message) phraseInput.setAttribute("aria-invalid", "true");
    else phraseInput.removeAttribute("aria-invalid");
  }

  function deletePhrase(text) {
    var index = phrases.indexOf(text);
    if (index === -1) return;

    phrases.splice(index, 1);
    persist(LS.phrases, phrases);

    if (isPinned(text)) {
      var pinKey = text.toLowerCase();
      pinned = pinned.filter(function (p) { return p.toLowerCase() !== pinKey; });
      savePinned();
    }

    if (usage[text]) {
      delete usage[text];
      persist(LS.usage, usage);
    }

    var seed = seeds.filter(function (s) { return s.text === text; })[0];
    if (seed) {
      var key = text.toLowerCase();
      if (!removedSet[key]) {
        removedSeeds.push(text);
        removedSet[key] = true;
        persist(LS.removedSeeds, removedSeeds);
      }
    }

    rebuildIndex();
    renderPhrases();
    renderSuggestions();
  }

  function phraseItem(text) {
    var pinnedNow = isPinned(text);
    var li = document.createElement("li");
    li.className = "phrase-item" + (pinnedNow ? " pinned" : "");

    var span = document.createElement("span");
    span.className = "phrase-text";
    span.textContent = text;
    span.title = text;

    var pin = document.createElement("button");
    pin.type = "button";
    pin.className = "icon-btn pin-btn" + (pinnedNow ? " pinned" : "");
    pin.textContent = pinnedNow ? "\u2605" : "\u2606";
    pin.title = pinnedNow ? "Unpin" : "Pin to top";
    pin.setAttribute("aria-label", (pinnedNow ? "Unpin auto text: " : "Pin auto text to top: ") + text);
    pin.setAttribute("aria-pressed", pinnedNow ? "true" : "false");
    pin.addEventListener("click", function () { togglePin(text); });

    var del = document.createElement("button");
    del.type = "button";
    del.className = "icon-btn";
    del.textContent = "\u00d7";
    del.title = "Delete";
    del.setAttribute("aria-label", "Delete auto text: " + text);
    del.addEventListener("click", function () { deletePhrase(text); });

    li.appendChild(span);
    li.appendChild(pin);
    li.appendChild(del);
    return li;
  }

  function emptyItem(message) {
    var li = document.createElement("li");
    li.className = "empty";
    li.textContent = message;
    return li;
  }

  function renderPhrases() {
    var filter = phraseFilter.trim().toLowerCase();
    var ordered = orderedPhrases();
    var matches = filter
      ? ordered.filter(function (p) { return p.toLowerCase().indexOf(filter) !== -1; })
      : ordered;

    var visible = (filter || phraseShowAll) ? matches : matches.slice(0, PHRASE_PREVIEW);

    phraseList.replaceChildren();

    if (!phrases.length) {
      phraseList.appendChild(emptyItem("No auto text yet."));
      phraseCount.textContent = "";
      phraseMore.hidden = true;
      return;
    }

    if (!matches.length) {
      phraseList.appendChild(emptyItem("No auto text matches \u201c" + phraseFilter.trim() + "\u201d."));
    } else {
      var fragment = document.createDocumentFragment();
      visible.forEach(function (text) { fragment.appendChild(phraseItem(text)); });
      phraseList.appendChild(fragment);
    }

    phraseCount.textContent = filter
      ? matches.length + " of " + phrases.length
      : phrases.length + (phrases.length === 1 ? " item" : " items");

    if (!filter && matches.length > PHRASE_PREVIEW) {
      phraseMore.hidden = false;
      setLabel(phraseMore, phraseShowAll ? "Show fewer" : "Show all " + matches.length);
    } else {
      phraseMore.hidden = true;
    }
  }

  function addPhrase() {
    var value = phraseInput.value.trim();
    if (!value) return;

    if (value.length > MAX_PHRASE_LENGTH) {
      setPhraseError("Keep auto text under " + MAX_PHRASE_LENGTH + " characters.");
      return;
    }
    if (phrases.some(function (p) { return p.toLowerCase() === value.toLowerCase(); })) {
      setPhraseError("That auto text already exists.");
      return;
    }

    setPhraseError("");
    phrases.unshift(value);

    var key = value.toLowerCase();
    if (removedSet[key]) {
      removedSeeds = removedSeeds.filter(function (s) { return s.toLowerCase() !== key; });
      delete removedSet[key];
      persist(LS.removedSeeds, removedSeeds);
    }

    persist(LS.phrases, phrases);
    rebuildIndex();
    phraseInput.value = "";
    phraseFilter = "";
    phraseFilterInput.value = "";
    phraseShowAll = false;
    renderPhrases();
    renderSuggestions();
    phraseInput.focus();
  }

  /* ------------------------------------------------------------------ *
   * Recent entries
   * ------------------------------------------------------------------ */

  var historyShowAll = false;

  function pushHistory(text) {
    if (!text || !text.trim()) return false;

    var existing = -1;
    for (var i = 0; i < history.length; i += 1) {
      if (history[i].text === text) { existing = i; break; }
    }
    if (existing === 0) return false;
    if (existing > 0) history.splice(existing, 1);

    history.unshift({
      id: newId(),
      text: text,
      date: new Date().toISOString()
    });
    history = history.slice(0, HISTORY_LIMIT);
    persist(LS.history, history);
    renderHistory();
    return true;
  }

  function renderHistory() {
    historyList.replaceChildren();
    var visible = historyShowAll ? history : history.slice(0, RECENT_PREVIEW);

    if (!history.length) {
      historyList.appendChild(emptyItem("Nothing saved yet."));
      historyMore.hidden = true;
      return;
    }

    visible.forEach(function (entry) {
      var li = document.createElement("li");
      li.className = "history-item";

      var main = document.createElement("button");
      main.type = "button";
      main.className = "history-main";
      main.title = "Open in editor";

      var preview = document.createElement("div");
      preview.className = "history-preview";
      var firstLine = (entry.text || "").split("\n")[0] || "(empty)";
      preview.textContent = firstLine.length > 90 ? firstLine.slice(0, 90) + "\u2026" : firstLine;
      preview.title = firstLine;

      var date = document.createElement("div");
      date.className = "history-date";
      date.textContent = fmtDate(entry.date);

      main.appendChild(preview);
      main.appendChild(date);
      main.addEventListener("click", function () { openEntry(entry); });

      var copy = document.createElement("button");
      copy.type = "button";
      copy.className = "chip-btn small";
      copy.textContent = "Copy";
      copy.addEventListener("click", function (e) {
        e.stopPropagation();
        copyText(entry.text || "", copy);
      });

      var del = document.createElement("button");
      del.type = "button";
      del.className = "icon-btn";
      del.textContent = "\u00d7";
      del.title = "Delete";
      del.setAttribute("aria-label", "Delete saved entry");
      del.addEventListener("click", function (e) {
        e.stopPropagation();
        if (!window.confirm("Delete this saved entry?")) return;
        history = history.filter(function (h) { return h.id !== entry.id; });
        persist(LS.history, history);
        renderHistory();
      });

      li.appendChild(main);
      li.appendChild(copy);
      li.appendChild(del);
      historyList.appendChild(li);
    });

    if (history.length > RECENT_PREVIEW) {
      historyMore.hidden = false;
      setLabel(historyMore, historyShowAll ? "Show fewer" : "Show all " + history.length);
    } else {
      historyMore.hidden = true;
    }
  }

  function openEntry(entry) {
    if (editor.value.trim() && editor.value !== entry.text) {
      pushHistory(editor.value);
    }
    replaceEditorText(entry.text || "");
    editor.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function saveEntry() {
    var text = editor.value;
    if (!text.trim()) {
      flashButton(saveBtn, "Nothing to save");
      return;
    }
    var added = pushHistory(text);
    flushDraft();
    flashButton(saveBtn, added ? "Saved" : "Already saved");
  }

  /* ------------------------------------------------------------------ *
   * Editor text replacement (keeps the native undo stack)
   * ------------------------------------------------------------------ */

  // setRangeText() does not participate in the browser's undo stack, but
  // execCommand() does. Fall back to setRangeText if execCommand is unavailable.
  function replaceRange(text, start, end) {
    editor.focus();
    editor.setSelectionRange(start, end);

    var applied = false;
    try {
      applied = text === ""
        ? document.execCommand("delete")
        : document.execCommand("insertText", false, text);
    } catch (e) { applied = false; }

    if (!applied) {
      editor.setRangeText(text, start, end, "end");
    }
  }

  function replaceEditorText(text) {
    replaceRange(text, 0, editor.value.length);
    afterEdit();
    flushDraft();
  }

  function clearEditor() {
    if (!editor.value) { editor.focus(); return; }
    var ok = window.confirm(
      "Clear the editor?\n\nYou can undo with Ctrl/Cmd+Z. Saved entries stay in Recent."
    );
    if (!ok) return;
    replaceEditorText("");
    editor.focus();
  }

  /* ------------------------------------------------------------------ *
   * Clipboard and files
   * ------------------------------------------------------------------ */

  function copyText(text, btn) {
    function fallback() {
      var helper = document.createElement("textarea");
      helper.className = "copy-helper";
      helper.value = text;
      helper.setAttribute("readonly", "");
      document.body.appendChild(helper);
      helper.select();
      try { document.execCommand("copy"); } catch (e) { /* ignore */ }
      helper.remove();
      done();
    }
    function done() {
      flashButton(btn, "Copied");
      btn.classList.add("copied-flash");
      setTimeout(function () { btn.classList.remove("copied-flash"); }, 1200);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  function download(filename, content, mime) {
    var blob = new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function downloadDraft() {
    if (!editor.value.trim()) { flashButton(downloadBtn, "Nothing to download"); return; }
    download("draft-" + fileStamp() + ".txt", editor.value, "text/plain;charset=utf-8");
    flashButton(downloadBtn, "Downloaded");
  }

  function makeBackup() {
    var payload = {
      app: "writing-app",
      schema: 1,
      exportedAt: new Date().toISOString(),
      draft: editor.value,
      phrases: phrases.slice(),
      pinned: pinned.slice(),
      usage: Object.assign({}, usage),
      history: history.slice()
    };
    download(
      "writing-app-backup-" + fileStamp() + ".json",
      JSON.stringify(payload, null, 2),
      "application/json"
    );
    flashButton(backupBtn, "Downloaded");
  }

  function restoreBackup(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var data;
      try { data = JSON.parse(String(reader.result)); }
      catch (e) { window.alert("That file isn\u2019t valid JSON."); return; }

      if (!data || typeof data !== "object" ||
          (typeof data.draft !== "string" && !Array.isArray(data.phrases) && !Array.isArray(data.history))) {
        window.alert("That doesn\u2019t look like a Writing App backup.");
        return;
      }

      var ok = window.confirm(
        "Restore this backup?\n\nIt replaces your current draft, auto text and recent entries."
      );
      if (!ok) return;

      if (typeof data.draft === "string") replaceEditorText(data.draft);

      if (Array.isArray(data.phrases)) {
        phrases = uniqueByLower(data.phrases.filter(function (p) {
          return typeof p === "string" && p.trim() && p.length <= MAX_PHRASE_LENGTH;
        }));

        var present = byLower(phrases);
        removedSeeds = seeds
          .map(function (s) { return s.text; })
          .filter(function (text) { return !present[text.toLowerCase()]; });
        removedSet = byLower(removedSeeds);

        persist(LS.phrases, phrases);
        persist(LS.removedSeeds, removedSeeds);
        persist(LS.seedVersion, seedVersion);

        if (Array.isArray(data.pinned)) {
          var restored = byLower(phrases);
          pinned = uniqueByLower(data.pinned.filter(function (p) {
            return typeof p === "string" && restored[p.toLowerCase()];
          }));
          savePinned();
        }

        if (data.usage && typeof data.usage === "object" && !Array.isArray(data.usage)) {
          var restoredForUsage = byLower(phrases);
          var cleanUsage = {};
          Object.keys(data.usage).forEach(function (text) {
            var count = data.usage[text];
            if (restoredForUsage[text.toLowerCase()] && typeof count === "number" && count > 0) {
              cleanUsage[text] = Math.floor(count);
            }
          });
          usage = cleanUsage;
          persist(LS.usage, usage);
        }

        rebuildIndex();
        renderPhrases();
        renderSuggestions();
      }

      if (Array.isArray(data.history)) {
        history = sanitizeHistory(data.history);
        persist(LS.history, history);
        renderHistory();
      }

      flushDraft();
      setStatus("Backup restored.", "ok");
    };
    reader.onerror = function () { window.alert("Couldn\u2019t read that file."); };
    reader.readAsText(file);
  }

  /* ------------------------------------------------------------------ *
   * Events
   * ------------------------------------------------------------------ */

  function afterEdit() {
    updateCount();
    scheduleDraftSave();
    renderSuggestions();
  }

  editor.addEventListener("input", afterEdit);
  editor.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowUp" ||
        e.key === "ArrowDown" || e.key === "Home" || e.key === "End") {
      renderSuggestions();
    }
  });
  editor.addEventListener("click", renderSuggestions);

  editor.addEventListener("compositionstart", function () {
    // Only tracked for the Tab / Alt+number guards below. Suggestions are
    // rendered during composition on purpose: touch keyboards hold the
    // current word in a single composition session until it is committed.
    composing = true;
  });
  editor.addEventListener("compositionend", function () {
    composing = false;
    renderSuggestions();
  });

  editor.addEventListener("keydown", function (e) {
    if (e.isComposing || composing) return;

    var digit = /^(?:Digit|Numpad)([1-5])$/.exec(e.code || "");
    if (digit && e.altKey && !e.metaKey && !e.ctrlKey) {
      var index = Number(digit[1]) - 1;
      if (currentMatches[index]) {
        e.preventDefault();
        insertPhrase(currentMatches[index]);
      }
      return;
    }

    if (e.key === "Escape" && currentMatches.length) {
      hideSuggestions();
    }
  });

  // Tab chooses the highlighted suggestion directly; Enter is not required.
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    if (currentMatches.length === 0) return;
    if (composing || e.isComposing) return;

    e.preventDefault();

    var target = null;
    if (suggestBar.contains(e.target)) {
      var chip = e.target && e.target.closest ? e.target.closest(".suggest-chip") : null;
      if (chip && chip._match) target = chip._match;
    }
    insertPhrase(target || currentMatches[0]);
  });

  document.addEventListener("click", function (e) {
    if (suggestBar.hidden) return;
    if (suggestBar.contains(e.target) || e.target === editor) return;
    hideSuggestions();
  });

  suggestBar.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      e.preventDefault();
      hideSuggestions();
      editor.focus();
    }
  });

  window.addEventListener("pagehide", flushDraft);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") flushDraft();
  });

  clearBtn.addEventListener("click", clearEditor);
  focusBtn.addEventListener("click", function () {
    var on = document.body.classList.toggle("focus-mode");
    setLabel(focusBtn, on ? "Exit focus" : "Focus");
    focusBtn.setAttribute("aria-pressed", on ? "true" : "false");
    editor.focus();
  });
  copyBtn.addEventListener("click", function () { copyText(editor.value, copyBtn); });
  saveBtn.addEventListener("click", saveEntry);

  phraseInput.addEventListener("input", function () { setPhraseError(""); });
  phraseInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); addPhrase(); }
  });
  document.getElementById("phrase-add").addEventListener("click", addPhrase);

  phraseFilterInput.addEventListener("input", function () {
    phraseFilter = phraseFilterInput.value;
    phraseShowAll = false;
    renderPhrases();
  });

  phraseMore.addEventListener("click", function () {
    phraseShowAll = !phraseShowAll;
    renderPhrases();
  });

  historyMore.addEventListener("click", function () {
    historyShowAll = !historyShowAll;
    renderHistory();
  });

  downloadBtn.addEventListener("click", downloadDraft);
  backupBtn.addEventListener("click", makeBackup);
  alertExport.addEventListener("click", makeBackup);

  restoreBtn.addEventListener("click", function () { restoreFile.click(); });
  restoreFile.addEventListener("change", function () {
    var file = restoreFile.files && restoreFile.files[0];
    restoreFile.value = "";
    if (file) restoreBackup(file);
  });

  /* ------------------------------------------------------------------ *
   * Theme
   * ------------------------------------------------------------------ */

  var THEME_KEY = "writingApp.theme.v1";

  function applyTheme(theme) {
    var next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    themeToggle.setAttribute(
      "aria-label",
      next === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
    var meta = document.getElementById("meta-theme");
    if (meta) meta.setAttribute("content", next === "dark" ? "#2e3940" : "#eef1f2");
  }

  applyTheme(read(THEME_KEY, "dark"));

  themeToggle.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    persist(THEME_KEY, next);
  });

  /* ------------------------------------------------------------------ *
   * Installable app (PWA): offline support + install button
   * ------------------------------------------------------------------ */

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () { /* offline support is optional */ });
    });
  }

  var deferredInstall = null;
  var runningStandalone =
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    window.navigator.standalone === true;

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredInstall = e;
    if (installBtn && !runningStandalone) installBtn.hidden = false;
  });

  window.addEventListener("appinstalled", function () {
    deferredInstall = null;
    if (installBtn) installBtn.hidden = true;
  });

  if (installBtn) {
    installBtn.addEventListener("click", function () {
      if (!deferredInstall) return;
      var promptEvent = deferredInstall;
      deferredInstall = null;
      installBtn.hidden = true;
      promptEvent.prompt();
      if (promptEvent.userChoice) promptEvent.userChoice.catch(function () { /* dismissed */ });
    });
  }

  /* ------------------------------------------------------------------ *
   * Init
   * ------------------------------------------------------------------ */

  var draft = read(LS.draft, "");
  editor.value = typeof draft === "string" ? draft : "";

  updateCount();
  renderPhrases();
  renderHistory();

  if (!storageAvailable) {
    setStatus("Not saved.", "error");
    showAlert("This browser is blocking local storage (private mode?). Export your work before closing this tab.");
  } else if (initNotice) {
    setStatus(initNotice, "ok");
  } else {
    setStatus("Saved in this browser only.");
  }
})();
