(function () {
  "use strict";

  const templates = window.FingerOracleTemplates;
  const app = document.getElementById("app");
  const toast = document.getElementById("toast");
  const HOLD_MS = 800;

  if (!templates || !app) {
    return;
  }

  const state = {
    step: 0,
    users: [
      { name: "", mbti: "" },
      { name: "", mbti: "" }
    ],
    errors: [{}, {}],
    daily: null,
    result: null
  };

  let cleanupCurrentStep = null;
  let toastTimer = null;
  let lockedScrollY = 0;

  render();

  function isSmartphone() {
    const ua = navigator.userAgent || "";
    const directMatch = /iPhone|iPod|Android.+Mobile|Windows Phone|webOS/i.test(ua);
    const touchNarrow = navigator.maxTouchPoints > 0 && window.innerWidth <= 900;
    return directMatch || touchNarrow;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeName(value) {
    return String(value || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 10);
  }

  function setStep(nextStep) {
    if (cleanupCurrentStep) {
      cleanupCurrentStep();
      cleanupCurrentStep = null;
    }
    state.step = nextStep;
    render();
  }

  function validateUser(index) {
    const user = state.users[index];
    const errors = {};

    user.name = sanitizeName(user.name);
    user.mbti = String(user.mbti || "").toUpperCase();

    if (!user.name) {
      errors.name = "お名前の入力が必要です。";
    }
    if (!templates.MBTI_TYPES.includes(user.mbti)) {
      errors.mbti = "タイプの選択がまだ完了していません。";
    }
    return errors;
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function hideToast() {
      toast.classList.remove("is-visible");
    }, 1800);
  }

  function lockBodyForRitual() {
    lockedScrollY = window.scrollY || 0;
    document.body.classList.add("ritual-lock");
    document.body.style.top = `-${lockedScrollY}px`;
  }

  function unlockBodyForRitual() {
    document.body.classList.remove("ritual-lock");
    const top = document.body.style.top;
    document.body.style.top = "";
    if (top) {
      window.scrollTo(0, lockedScrollY);
    }
  }

  function renderMbtiButtons(selected) {
    return templates.MBTI_TYPES.map(function mapMbti(type) {
      const selectedClass = selected === type ? " is-selected" : "";
      const pressed = selected === type ? "true" : "false";
      return `<button type="button" class="mbti-btn${selectedClass}" data-mbti="${type}" aria-pressed="${pressed}">${type}</button>`;
    }).join("");
  }

  function renderIntro() {
    app.innerHTML = `
      <section class="panel panel-intro">
        <p class="eyebrow">SMARTPHONE RITUAL</p>
        <h1 class="title">同棲ルール錬金所</h1>
        <p class="subtitle">二人の指先を照合し、関係性の波形を解析します。</p>
        <button id="startBtn" class="btn btn-primary">照合を開始します</button>
      </section>
    `;
    const startBtn = document.getElementById("startBtn");
    startBtn.addEventListener("click", function start() {
      setStep(1);
    });
  }

  function renderInputStep(index) {
    const user = state.users[index];
    const errors = state.errors[index] || {};
    const isFirst = index === 0;
    const title = isFirst ? "一人目の情報を入力してください" : "二人目の情報を入力してください";
    const note = isFirst
      ? "名前は最大10文字です。MBTIタイプを選択して次へ進んでください。"
      : "二人目の情報を入力すると照合儀式へ進みます。";
    const nextText = isFirst ? "次へ進みます" : "照合儀式へ進みます";
    const backButton = isFirst
      ? `<button type="button" id="backBtn" class="btn btn-ghost">入口へ戻ります</button>`
      : `<button type="button" id="backBtn" class="btn btn-ghost">一人目の入力へ戻ります</button>`;

    app.innerHTML = `
      <section class="panel">
        <h2 class="form-title">${title}</h2>
        <p class="form-sub">${note}</p>
        <div class="field">
          <label class="label" for="nameInput">お名前</label>
          <input
            id="nameInput"
            class="input"
            type="text"
            maxlength="10"
            inputmode="text"
            autocapitalize="none"
            autocomplete="off"
            placeholder="10文字までで入力してください"
            value="${escapeHtml(user.name)}"
          >
          <p class="helper">前後の空白は自動で整えます。</p>
          <p class="error" id="nameError">${errors.name ? escapeHtml(errors.name) : ""}</p>
        </div>
        <div class="mbti-wrap">
          <p class="label">MBTIタイプを選択してください</p>
          <div class="mbti-grid" id="mbtiGrid">${renderMbtiButtons(user.mbti)}</div>
          <p class="error" id="mbtiError">${errors.mbti ? escapeHtml(errors.mbti) : ""}</p>
        </div>
        <div class="actions">
          <button type="button" id="nextBtn" class="btn btn-primary">${nextText}</button>
          ${backButton}
        </div>
      </section>
    `;

    const nameInput = document.getElementById("nameInput");
    const mbtiGrid = document.getElementById("mbtiGrid");
    const nextBtn = document.getElementById("nextBtn");
    const backBtn = document.getElementById("backBtn");
    const nameError = document.getElementById("nameError");
    const mbtiError = document.getElementById("mbtiError");

    nameInput.addEventListener("input", function onInput() {
      state.users[index].name = nameInput.value.slice(0, 10);
      if (state.errors[index].name) {
        state.errors[index].name = "";
        nameError.textContent = "";
      }
    });

    nameInput.addEventListener("blur", function onBlur() {
      const sanitized = sanitizeName(nameInput.value);
      state.users[index].name = sanitized;
      nameInput.value = sanitized;
    });

    mbtiGrid.addEventListener("click", function onGridClick(event) {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const mbti = target.dataset.mbti;
      if (!mbti) return;

      state.users[index].mbti = mbti;
      const buttons = mbtiGrid.querySelectorAll(".mbti-btn");
      buttons.forEach(function updateButton(button) {
        const selected = button.dataset.mbti === mbti;
        button.classList.toggle("is-selected", selected);
        button.setAttribute("aria-pressed", selected ? "true" : "false");
      });

      if (state.errors[index].mbti) {
        state.errors[index].mbti = "";
        mbtiError.textContent = "";
      }
    });

    nextBtn.addEventListener("click", function onNext() {
      state.users[index].name = sanitizeName(nameInput.value);
      state.errors[index] = validateUser(index);

      if (state.errors[index].name || state.errors[index].mbti) {
        renderInputStep(index);
        return;
      }

      if (isFirst) {
        setStep(2);
      } else {
        setStep(3);
      }
    });

    backBtn.addEventListener("click", function onBack() {
      setStep(isFirst ? 0 : 1);
    });
  }

  function renderRitual() {
    const userA = state.users[0];
    const userB = state.users[1];

    state.daily = templates.buildDailyContext(userA, userB, new Date());

    app.innerHTML = `
      <section class="panel ritual-panel">
        <h2 class="ritual-title">照合儀式を開始します</h2>
        <p id="ritualMain" class="ritual-copy-main">上に${escapeHtml(userA.name)}さん、下に${escapeHtml(userB.name)}さんの指を置いてください。</p>
        <p id="ritualSub" class="ritual-copy-sub">指はそっと置き、動かさないでください。離すと照合は最初からになります。</p>

        <div class="ritual-stage" id="ritualStage" aria-label="指先照合ステージ">
          <div class="edge-guard left"></div>
          <div class="edge-guard right"></div>
          <section class="ritual-zone top" id="zoneTop">
            <p class="zone-name">${escapeHtml(userA.name)}さん</p>
            <div class="orb"><div class="orb-particles"></div></div>
          </section>
          <section class="ritual-zone bottom" id="zoneBottom">
            <p class="zone-name">${escapeHtml(userB.name)}さん</p>
            <div class="orb"><div class="orb-particles"></div></div>
          </section>
          <div class="beam"></div>
          <div class="merge-core"></div>
        </div>

        <div class="hold-meter">
          <div id="holdFill" class="hold-fill"></div>
        </div>
        <p id="holdLabel" class="hold-label">同時接触を待っています。</p>

        <section id="scanPanel" class="scan-panel hidden" aria-live="polite">
          <p id="scanLabel" class="scan-label">照合中です…</p>
          <div class="scan-meter">
            <div id="scanFill" class="scan-fill"></div>
          </div>
          <p id="scanPercent" class="scan-percent">0%</p>
        </section>

        <div class="actions">
          <button id="abortRitualBtn" type="button" class="btn btn-ghost">最初から入力し直します</button>
        </div>
      </section>
    `;

    cleanupCurrentStep = setupRitualHandlers();
  }

  function setupRitualHandlers() {
    const stage = document.getElementById("ritualStage");
    const zoneTop = document.getElementById("zoneTop");
    const zoneBottom = document.getElementById("zoneBottom");
    const ritualMain = document.getElementById("ritualMain");
    const holdFill = document.getElementById("holdFill");
    const holdLabel = document.getElementById("holdLabel");
    const scanPanel = document.getElementById("scanPanel");
    const scanLabel = document.getElementById("scanLabel");
    const scanFill = document.getElementById("scanFill");
    const scanPercent = document.getElementById("scanPercent");
    const abortBtn = document.getElementById("abortRitualBtn");

    if (!stage || !zoneTop || !zoneBottom || !ritualMain || !holdFill || !holdLabel || !scanPanel || !scanLabel || !scanFill || !scanPercent || !abortBtn) {
      return function noop() {};
    }

    const ritualState = {
      holdStart: 0,
      connected: false,
      scanning: false,
      rafId: 0,
      scanDurationMs: 3500
    };

    const scanRng = templates.createRng((state.daily.seed ^ 0x51f15e5) >>> 0);
    ritualState.scanDurationMs = 3500 + Math.floor(scanRng() * 2001);

    lockBodyForRitual();

    function setWaitingMessage(topActive, bottomActive) {
      if (ritualState.scanning) return;
      if (topActive && !bottomActive) {
        ritualMain.textContent = `下のオーブを待っています。${state.users[1].name}さんの指を置いてください。`;
        holdLabel.textContent = "上側の反応を確認しました。下側の接触をお待ちしています。";
        return;
      }
      if (!topActive && bottomActive) {
        ritualMain.textContent = `上のオーブを待っています。${state.users[0].name}さんの指を置いてください。`;
        holdLabel.textContent = "下側の反応を確認しました。上側の接触をお待ちしています。";
        return;
      }
      ritualMain.textContent = `上に${state.users[0].name}さん、下に${state.users[1].name}さんの指を置いてください。`;
      holdLabel.textContent = "同時接触を待っています。";
    }

    function resetHold(withResetMessage) {
      if (ritualState.connected || ritualState.scanning) return;
      ritualState.holdStart = 0;
      holdFill.style.width = "0%";
      if (withResetMessage) {
        holdLabel.textContent = "指が離れたため、照合を最初からやり直します。";
      }
    }

    function completeRitual() {
      if (ritualState.connected || ritualState.scanning) return;
      ritualState.connected = true;
      ritualState.scanning = true;

      stage.classList.add("is-connected");
      holdFill.style.width = "100%";
      holdLabel.textContent = "照合条件を満たしました。波形を統合しています。";
      ritualMain.textContent = "照合中です… 微細な揺らぎを解析しています。";

      scanPanel.classList.remove("hidden");
      scanLabel.textContent = "照合中です…";

      window.setTimeout(function flashAndScan() {
        stage.classList.add("is-flash");
        startScanProgress();
      }, 180);
    }

    function startScanProgress() {
      const startAt = performance.now();

      function tick(now) {
        const elapsed = now - startAt;
        const ratio = Math.min(1, elapsed / ritualState.scanDurationMs);
        const eased = 1 - Math.pow(1 - ratio, 1.8);
        let value = Math.min(99, Math.floor(eased * 100));
        if (ratio >= 1) {
          value = 100;
        }
        scanFill.style.width = `${value}%`;
        scanPercent.textContent = `${value}%`;

        if (ratio < 1) {
          ritualState.rafId = window.requestAnimationFrame(tick);
          return;
        }

        state.result = templates.generateDiagnosis({
          a: state.users[0],
          b: state.users[1],
          dateKey: state.daily.dateKey
        });
        setStep(4);
      }

      ritualState.rafId = window.requestAnimationFrame(tick);
    }

    function evaluateTouches(touchList) {
      if (ritualState.scanning) return;

      const rect = stage.getBoundingClientRect();
      const midY = rect.top + rect.height / 2;
      let topActive = false;
      let bottomActive = false;

      for (let i = 0; i < touchList.length; i += 1) {
        const touch = touchList.item(i);
        if (!touch) continue;

        const insideX = touch.clientX >= rect.left && touch.clientX <= rect.right;
        const insideY = touch.clientY >= rect.top && touch.clientY <= rect.bottom;
        if (!insideX || !insideY) continue;

        if (touch.clientY < midY) {
          topActive = true;
        } else {
          bottomActive = true;
        }
      }

      zoneTop.classList.toggle("is-active", topActive);
      zoneBottom.classList.toggle("is-active", bottomActive);
      stage.classList.toggle("is-both", topActive && bottomActive);

      if (topActive && bottomActive) {
        ritualMain.textContent = "指先の反応を照合しています。二人の波形が一致するまで固定してください。";
        if (!ritualState.holdStart) {
          ritualState.holdStart = performance.now();
        }
        const elapsed = performance.now() - ritualState.holdStart;
        const ratio = Math.min(1, elapsed / HOLD_MS);
        holdFill.style.width = `${Math.round(ratio * 100)}%`;

        if (ratio < 1) {
          const remain = Math.max(0, (HOLD_MS - elapsed) / 1000);
          holdLabel.textContent = `同時接触を維持してください。残り${remain.toFixed(1)}秒です。`;
        } else {
          completeRitual();
        }
      } else {
        resetHold(Boolean(ritualState.holdStart));
        setWaitingMessage(topActive, bottomActive);
      }
    }

    function onTouch(event) {
      if (event.cancelable) {
        event.preventDefault();
      }
      evaluateTouches(event.touches);
    }

    function onAbort() {
      setStep(0);
    }

    function preventGesture(event) {
      if (event.cancelable) {
        event.preventDefault();
      }
    }

    let lastTouchEnd = 0;
    function preventDoubleTapZoom(event) {
      const now = Date.now();
      if (now - lastTouchEnd < 320 && event.cancelable) {
        event.preventDefault();
      }
      lastTouchEnd = now;
    }

    function preventPageScroll(event) {
      if (state.step === 3 && event.cancelable) {
        event.preventDefault();
      }
    }

    stage.addEventListener("touchstart", onTouch, { passive: false });
    stage.addEventListener("touchmove", onTouch, { passive: false });
    stage.addEventListener("touchend", onTouch, { passive: false });
    stage.addEventListener("touchcancel", onTouch, { passive: false });
    stage.addEventListener("gesturestart", preventGesture, { passive: false });
    stage.addEventListener("gesturechange", preventGesture, { passive: false });
    stage.addEventListener("gestureend", preventGesture, { passive: false });
    stage.addEventListener("touchend", preventDoubleTapZoom, { passive: false });
    document.addEventListener("touchmove", preventPageScroll, { passive: false });
    abortBtn.addEventListener("click", onAbort);

    return function cleanup() {
      stage.removeEventListener("touchstart", onTouch);
      stage.removeEventListener("touchmove", onTouch);
      stage.removeEventListener("touchend", onTouch);
      stage.removeEventListener("touchcancel", onTouch);
      stage.removeEventListener("gesturestart", preventGesture);
      stage.removeEventListener("gesturechange", preventGesture);
      stage.removeEventListener("gestureend", preventGesture);
      stage.removeEventListener("touchend", preventDoubleTapZoom);
      document.removeEventListener("touchmove", preventPageScroll);
      abortBtn.removeEventListener("click", onAbort);
      if (ritualState.rafId) {
        window.cancelAnimationFrame(ritualState.rafId);
      }
      unlockBodyForRitual();
    };
  }

  function buildShareText() {
    if (!state.result) return "";
    return [
      `${state.result.pairText}（${state.result.mbtiText}）`,
      "",
      "先頭の一撃（事故ポイント）",
      state.result.blocks.accident.first,
      state.result.blocks.accident.second,
      "",
      "おすすめの家事フォーメーションです",
      state.result.blocks.formation.name,
      state.result.blocks.formation.commander,
      state.result.blocks.formation.executor,
      state.result.blocks.formation.behaviorHeading,
      `${state.result.nameA}さん：${state.result.blocks.formation.behaviorA}`,
      `${state.result.nameB}さん：${state.result.blocks.formation.behaviorB}`,
      state.result.blocks.formation.tonightRule,
      "",
      "信じるかどうかは、あなたたち次第です。",
      "",
      "#同棲ルール錬金所"
    ].join("\n");
  }

  async function copyFallback(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
  }

  async function shareResult() {
    const title = "照合結果（同棲ルール錬金所）";
    const text = buildShareText();
    if (!text) return;

    if (navigator.share) {
      try {
        await navigator.share({ title: title, text: text });
        return;
      } catch (error) {
        if (error && error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await copyFallback(text);
      showToast("共有文をコピーしました。");
    } catch (error) {
      showToast("共有文のコピーに失敗しました。");
    }
  }

  function renderResult() {
    if (!state.result) {
      setStep(0);
      return;
    }

    app.innerHTML = `
      <section class="panel result-panel" id="resultCard">
        <h2 class="result-title">照合結果です</h2>
        <p class="pair-line">${escapeHtml(state.result.pairText)}</p>
        <p class="mbti-line">${escapeHtml(state.result.mbtiText)}</p>

        <article class="result-block">
          <h3>先頭の一撃（事故ポイント）</h3>
          <p class="result-line">${escapeHtml(state.result.blocks.accident.first)}</p>
          <p class="result-line">${escapeHtml(state.result.blocks.accident.second)}</p>
        </article>
        <article class="result-block">
          <h3>おすすめの家事フォーメーションです</h3>
          <p class="formation-name">${escapeHtml(state.result.blocks.formation.name)}</p>
          <p class="result-line">${escapeHtml(state.result.blocks.formation.commander)}</p>
          <p class="result-line">${escapeHtml(state.result.blocks.formation.executor)}</p>
          <p class="result-subhead">${escapeHtml(state.result.blocks.formation.behaviorHeading)}</p>
          <p class="result-line">${escapeHtml(state.result.nameA)}さん：${escapeHtml(state.result.blocks.formation.behaviorA)}</p>
          <p class="result-line">${escapeHtml(state.result.nameB)}さん：${escapeHtml(state.result.blocks.formation.behaviorB)}</p>
          <p class="result-subhead">${escapeHtml(state.result.blocks.formation.tonightRule)}</p>
        </article>
        <p class="closing">信じるかどうかは、あなたたち次第です。</p>
      </section>

      <div class="result-actions">
        <button id="shareBtn" type="button" class="btn btn-light">共有します</button>
        <button id="retryBtn" type="button" class="btn btn-ghost">もう一度照合します</button>
      </div>
    `;

    const shareBtn = document.getElementById("shareBtn");
    const retryBtn = document.getElementById("retryBtn");

    shareBtn.addEventListener("click", function onShare() {
      shareResult();
    });
    retryBtn.addEventListener("click", function onRetry() {
      state.users = [
        { name: "", mbti: "" },
        { name: "", mbti: "" }
      ];
      state.errors = [{}, {}];
      state.daily = null;
      state.result = null;
      setStep(0);
    });
  }

  function renderMobileOnly() {
    app.innerHTML = `
      <section class="panel mobile-only">
        <h1>この診断はスマホ専用です。</h1>
        <p>iPhoneまたはAndroidのスマホからアクセスしてください。PCでは照合機能をご利用いただけません。</p>
      </section>
    `;
  }

  function render() {
    if (!isSmartphone()) {
      if (cleanupCurrentStep) {
        cleanupCurrentStep();
        cleanupCurrentStep = null;
      }
      renderMobileOnly();
      return;
    }

    if (state.step !== 3) {
      document.body.classList.remove("capture-mode");
      window.scrollTo(0, 0);
    }

    if (state.step === 0) {
      renderIntro();
      return;
    }
    if (state.step === 1) {
      renderInputStep(0);
      return;
    }
    if (state.step === 2) {
      renderInputStep(1);
      return;
    }
    if (state.step === 3) {
      renderRitual();
      return;
    }
    renderResult();
  }
})();
