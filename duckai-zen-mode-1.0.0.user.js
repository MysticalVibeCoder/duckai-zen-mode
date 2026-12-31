// ==UserScript==
// @name         Duck.ai Zen Mode
// @namespace    duckai-zen-mode
// @version      1.0.0
// @description  Hides non-essential Duck.ai UI elements with a native-styled Zen Mode toggle.
// @license      MIT
// @match        https://duck.ai/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(() => {
    'use strict';

    const STORAGE_KEY = 'duckai_zen_mode_enabled';
    const STYLE_ID = 'duckai-zen-styles';
    const VISIBILITY_ID = 'duckai-zen-visibility';
    const CONTAINER_CLASS = 'duckai-zen-container';
    const DIVIDER_CLASS = 'duckai-zen-divider';
    const HIDDEN_ATTR = 'data-duckai-zen-hidden';
    const LABEL_TEXT = 'Zen Mode';
    const ANCHOR_SELECTOR = 'body > div:nth-of-type(7) > div.vSUK4rDF5TokrddWhGsq.VvxNrmbg7QdAUxQmPMEj.undefined.Y1oYm33hMwABeMhFc5q_.Emml397dxnWP9PJj16zZ > div.Upav7B4z7R8y9teiNMvE.utioJEGk0zpxnMY_gdwd.undefined.rxQNZC7fO65PM7GLeyVk.ma3KMxsA_yMc8b2n5z7s > div.YuzYwFR19uMSux8uXJNs > div.YsYfn7ay1GNHT0Mz25Lg > div.AkmA3vYYj4P3fRNaMAdy > div.jQKDPE75rwupgRHRBr_S > div:nth-of-type(3)';
    const NATIVE_DIVIDER_SELECTOR = 'body > div:nth-of-type(7) > div.vSUK4rDF5TokrddWhGsq.VvxNrmbg7QdAUxQmPMEj.undefined.Y1oYm33hMwABeMhFc5q_.Emml397dxnWP9PJj16zZ > div.Upav7B4z7R8y9teiNMvE.utioJEGk0zpxnMY_gdwd.undefined.rxQNZC7fO65PM7GLeyVk.ma3KMxsA_yMc8b2n5z7s > div.YuzYwFR19uMSux8uXJNs > div.YsYfn7ay1GNHT0Mz25Lg > div.AkmA3vYYj4P3fRNaMAdy > div.jQKDPE75rwupgRHRBr_S > hr:nth-of-type(2)';
    const LABEL_CANDIDATES = 'li, [role="menuitem"], button, a';
    const HIDDEN_LABELS = ['duckduckgo subscription', 'feedback'];

    const HIDDEN_SELECTORS = [
        '.j3Cwk4bsFKCrashzeo_w.ahbl526spEolnfxwKyog',
        '.lueiClc06nfOhBN_PDXp.hXnadeOC1AXrKREcJN_g.OIfHZOPafEMtTIjhXn8S',
        '.ur9AHxiVIri2LviQXJsE',
        '.wIE2aI_pSNpnjFWtecbf',
        '.U79_Rt0ENrYvKZoVx6A9',
        '.UYSu9cPtND0KnLpWl5_f',
        '.Nlpvkvo2n04mS2ccH7bv',
        'button.J1xtb3wfmrQQjXDJ1pqO.waBs6klFIdKLnv628F2x.OIfHZOPafEMtTIjhXn8S.AZjLrfaWIMJeLRuScrre:nth-of-type(3)',
        '.UISCZ3SQqeYy4aYecKGn',
        '.mNIy8m9SBxtL_FMyOQra',
        '.PlXZhwYS6if4NfXTCyUh',
        '.uXStGhFMOG7AMRuD8p1R.dayoyUO_F_CrfpDaiEqQ.OIfHZOPafEMtTIjhXn8S.ERIa29PfuaKVaXZQQlfZ',
        'li:nth-of-type(5) > .HWZr5ofoBB48zLMUrb8L',
        '.E33hnqkwhXVuUEPBXb4z > div',
        '.E33hnqkwhXVuUEPBXb4z > button.J1xtb3wfmrQQjXDJ1pqO.waBs6klFIdKLnv628F2x.OIfHZOPafEMtTIjhXn8S.AZjLrfaWIMJeLRuScrre:nth-of-type(2)',
        '.OkiH8_IHK8ApC_mnvM7m > div.GCkQv_GDL7EtyG3FUymF.K_9oP05fCN5eEvAe5fo8:nth-of-type(3)',
        '.uhwisZN7eQm7h4zjlWxP > div:nth-of-type(2)',
        'body > div:nth-of-type(7) > div.vSUK4rDF5TokrddWhGsq.VvxNrmbg7QdAUxQmPMEj.undefined.Y1oYm33hMwABeMhFc5q_.Emml397dxnWP9PJj16zZ > div.Upav7B4z7R8y9teiNMvE.utioJEGk0zpxnMY_gdwd.undefined.rxQNZC7fO65PM7GLeyVk.ma3KMxsA_yMc8b2n5z7s > div.YuzYwFR19uMSux8uXJNs > div.YsYfn7ay1GNHT0Mz25Lg.TeBqWsZW9eMLDfqmK8P0 > ul.M7rfn7eyPF6tRljEMnO0 > li:nth-of-type(2)',
        'body > div:nth-of-type(8) > div.vSUK4rDF5TokrddWhGsq.VvxNrmbg7QdAUxQmPMEj.undefined.Y1oYm33hMwABeMhFc5q_.Emml397dxnWP9PJj16zZ > div.Upav7B4z7R8y9teiNMvE.utioJEGk0zpxnMY_gdwd.undefined.rxQNZC7fO65PM7GLeyVk.ma3KMxsA_yMc8b2n5z7s > div.YuzYwFR19uMSux8uXJNs > div.YsYfn7ay1GNHT0Mz25Lg.TeBqWsZW9eMLDfqmK8P0 > ul.M7rfn7eyPF6tRljEMnO0 > li:nth-of-type(2)',
        'body > div:nth-of-type(7) > div.vSUK4rDF5TokrddWhGsq.VvxNrmbg7QdAUxQmPMEj.undefined.Y1oYm33hMwABeMhFc5q_.Emml397dxnWP9PJj16zZ > div.Upav7B4z7R8y9teiNMvE.utioJEGk0zpxnMY_gdwd.undefined.rxQNZC7fO65PM7GLeyVk.ma3KMxsA_yMc8b2n5z7s > div.YuzYwFR19uMSux8uXJNs > div.YsYfn7ay1GNHT0Mz25Lg > div.AkmA3vYYj4P3fRNaMAdy > div.jQKDPE75rwupgRHRBr_S > div:nth-of-type(4)',
        'body > div:nth-of-type(7) > div.vSUK4rDF5TokrddWhGsq.VvxNrmbg7QdAUxQmPMEj.undefined.Y1oYm33hMwABeMhFc5q_.Emml397dxnWP9PJj16zZ > div.Upav7B4z7R8y9teiNMvE.utioJEGk0zpxnMY_gdwd.undefined.rxQNZC7fO65PM7GLeyVk.ma3KMxsA_yMc8b2n5z7s > div.YuzYwFR19uMSux8uXJNs > div.YsYfn7ay1GNHT0Mz25Lg > div.AkmA3vYYj4P3fRNaMAdy > div.jQKDPE75rwupgRHRBr_S > button.x2zAP2PlwtF0hKfYhFN3.OIfHZOPafEMtTIjhXn8S.hXnadeOC1AXrKREcJN_g.JQQMINd0Mhl0LXr2AlpF'
    ];

    const PROTECTED_GUARD = `:not(.${CONTAINER_CLASS}):not(.${CONTAINER_CLASS} *):not(:has(.${CONTAINER_CLASS}))`;

    const STYLES = `
        .${CONTAINER_CLASS} {
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            padding: 12px 0;
            cursor: pointer;
            user-select: none;
        }
        .duckai-zen-label {
            font-size: 16px;
            font-weight: 400;
            line-height: 1.4;
            color: var(--ds-text-primary-color);
            margin-right: 10px;
        }
        .${DIVIDER_CLASS} {
            width: 100%;
            margin: 0;
            border: none;
            border-top: 1px solid var(--ds-surface-decoration-primary);
        }
        .duckai-zen-track {
            position: relative;
            flex: 0 0 42px;
            width: 42px;
            height: 24px;
            border-radius: var(--ds-radius-x03);
            background: var(--ds-control-tertiary-background-color);
            transition: background-color .15s ease;
            -webkit-tap-highlight-color: transparent;
        }
        .duckai-zen-track[data-on] {
            background: var(--ds-accent-primary);
        }
        .duckai-zen-track:focus-visible {
            outline: 2px solid var(--ds-accent-primary);
            outline-offset: 2px;
        }
        .duckai-zen-knob {
            position: absolute;
            top: 2px;
            left: 2px;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background-color: var(--ds-color-white);
            transition: left .15s linear;
        }
        .duckai-zen-track[data-on] .duckai-zen-knob {
            left: 20px;
        }
    `;

    let zenEnabled = false;

    const readState = () => {
        try {
            return localStorage.getItem(STORAGE_KEY) === 'true';
        } catch {
            return false;
        }
    };

    const writeState = (enabled) => {
        try {
            localStorage.setItem(STORAGE_KEY, String(enabled));
        } catch {
            return;
        }
    };

    const injectStyles = () => {
        if (document.getElementById(STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = STYLES;
        document.documentElement.appendChild(style);
    };

    const normalizeText = (text) => text.replace(/\s+/g, ' ').trim().toLowerCase();

    const checkItem = (el) => {
        if (!el || el.nodeType !== Node.ELEMENT_NODE) return;
        if (el.hasAttribute(HIDDEN_ATTR) || !el.matches(LABEL_CANDIDATES)) return;
        if (el.closest(`.${CONTAINER_CLASS}`)) return;
        if (HIDDEN_LABELS.includes(normalizeText(el.textContent))) {
            el.setAttribute(HIDDEN_ATTR, '');
            el.style.setProperty('display', 'none', 'important');
        }
    };

    const hideLabeledItems = (root) => {
        if (root.nodeType !== Node.ELEMENT_NODE) return;
        checkItem(root);
        root.querySelectorAll(LABEL_CANDIDATES).forEach(checkItem);
    };

    const restoreLabeledItems = () => {
        document.querySelectorAll(`[${HIDDEN_ATTR}]`).forEach((el) => {
            el.removeAttribute(HIDDEN_ATTR);
            el.style.removeProperty('display');
        });
    };

    const syncDivider = (enabled) => {
        document.querySelectorAll(`.${DIVIDER_CLASS}`).forEach((el) => el.remove());

        const container = document.querySelector(`.${CONTAINER_CLASS}`);
        if (enabled || !container) return;

        const nativeDivider = document.querySelector(NATIVE_DIVIDER_SELECTOR);
        const divider = nativeDivider ? nativeDivider.cloneNode(false) : document.createElement('hr');
        divider.removeAttribute('id');
        divider.classList.add(DIVIDER_CLASS);
        container.after(divider);
    };

    const applyVisibility = (enabled) => {
        zenEnabled = enabled;
        let style = document.getElementById(VISIBILITY_ID);

        if (!enabled) {
            style?.remove();
            restoreLabeledItems();
        } else {
            if (!style) {
                style = document.createElement('style');
                style.id = VISIBILITY_ID;
                document.documentElement.appendChild(style);
            }
            const rules = HIDDEN_SELECTORS.map((selector) => `${selector}${PROTECTED_GUARD}`);
            style.textContent = `${rules.join(',\n')} { display: none !important; }`;
            hideLabeledItems(document.documentElement);
        }

        syncDivider(enabled);
    };

    const createToggle = () => {
        const container = document.createElement('div');
        container.className = CONTAINER_CLASS;

        const label = document.createElement('span');
        label.className = 'duckai-zen-label';
        label.textContent = LABEL_TEXT;

        const track = document.createElement('div');
        track.className = 'duckai-zen-track';
        track.setAttribute('role', 'switch');
        track.setAttribute('tabindex', '0');
        track.setAttribute('aria-label', LABEL_TEXT);

        const knob = document.createElement('div');
        knob.className = 'duckai-zen-knob';
        track.appendChild(knob);

        container.append(label, track);

        const render = (enabled) => {
            track.setAttribute('aria-checked', String(enabled));
            track.toggleAttribute('data-on', enabled);
        };

        const setEnabled = (enabled) => {
            writeState(enabled);
            render(enabled);
            applyVisibility(enabled);
        };

        const toggle = () => setEnabled(!zenEnabled);

        container.addEventListener('click', toggle);
        track.addEventListener('keydown', (event) => {
            if (event.key === ' ' || event.key === 'Enter') {
                event.preventDefault();
                toggle();
            }
        });

        render(zenEnabled);
        return container;
    };

    const injectToggle = () => {
        if (!document.querySelector(`.${CONTAINER_CLASS}`)) {
            const anchor = document.querySelector(ANCHOR_SELECTOR);
            if (!anchor?.parentNode) return;
            anchor.parentNode.insertBefore(createToggle(), anchor);
        }

        if (!zenEnabled && !document.querySelector(`.${DIVIDER_CLASS}`)) {
            syncDivider(false);
        }
    };

    let injectScheduled = false;
    const scheduleInject = () => {
        if (injectScheduled) return;
        injectScheduled = true;
        requestAnimationFrame(() => {
            injectScheduled = false;
            injectToggle();
        });
    };

    const ownerElement = (node) => (node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement);

    const onMutations = (mutations) => {
        if (zenEnabled) {
            for (const mutation of mutations) {
                checkItem(ownerElement(mutation.target)?.closest(LABEL_CANDIDATES));
                for (const node of mutation.addedNodes) {
                    hideLabeledItems(node);
                }
            }
        }
        scheduleInject();
    };

    const init = () => {
        zenEnabled = readState();
        injectStyles();
        applyVisibility(zenEnabled);
        new MutationObserver(onMutations).observe(document.documentElement, {
            childList: true,
            subtree: true,
            characterData: true
        });
        injectToggle();
    };

    init();
})();
