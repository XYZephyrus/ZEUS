// ==UserScript==
// @name         TensorArt Ultimate Script
// @namespace    https://github.com/XYZephyrus/ZEUS
// @version      v2.10.2 Ultimate
// @description  Superb reachability + AMOLED dark mode
// @author       Zephyrus
// @run-at       document-start
// @match        *://tensor.art/*
// @downloadURL  https://github.com/XYZephyrus/ZEUS/raw/refs/heads/main/script-tensorart-ultimate-script.user.js
// @updateURL    https://github.com/XYZephyrus/ZEUS/raw/refs/heads/main/script-tensorart-ultimate-script.user.js
// @grant        GM_addStyle
// ==/UserScript==

(function() {
    'use strict';
    GM_addStyle(`

/* Overall & Front UI */
/* Workflow bar down */
.n-tabs-nav--line-type {
 padding-left: 120px !important;
 position: fixed !important;
 bottom: -1px !important;
 left: 0 !important;
 right: 0 !important;
 top: auto !important;
 z-index: 9998 !important;
 background-color: var(--body-background-color, #000000) !important;
 justify-content: center !important;
 }

/* Add to library btn whitening - refactor selector - 2.09 style glass*/
.n-image-preview-toolbar, .px-24, .bg-text-primary, .flex-c.bg-mask-default {
 color: white !important;
 background-color: rgba(0,0,0,0.15) !important;
 backdrop-filter: blur(3px);
 border: 1px solid rgba(255,255,255,0.2) !important;
 }

/* Result list side padding remove - 2.06 */
.scrollbar-normal {
 padding: 0 !important;
 }

/* Remix bar transparent - refactor selector */
.absolute.bottom-0.left-0.right-0.z-10 {
 border: none !important;
 border-top: 1px solid rgba(255,255,255,0.1) !important;
 color: black;
 background-color: rgba(0,0,0,0) !important;
 }

/* Generate Button stretch + bottoming (refactor selector) */
.c-text-anti.text-nowrap {
 position: fixed !important;
 border-radius: 0 !important;
 width: 100vw !important;
 height: 33px !important; 
 max-width: none;
 bottom: 42px !important;
 left: 0 !important;
 right: 0 !important;
 z-index: 20 !important;
 }

/* Create btn bottoming - refactor selector */
.h-28.cursor-pointer {
 position: fixed !important;
 border-radius: 0 !important;
 height: 33px !important; 
 width: 100vw !important;
 max-width: none;
 bottom: 0px !important;
 left: 0 !important;
 right: 0 !important;
 z-index: 20 !important;
 }

/* Create's Popout bottoming - refactor selector - 2.09 style (radius+position+glass) */
.border-0.border-b {
 background-color: rgba(0,0,0,0.15) !important;
 backdrop-filter: blur(10px);
 position: fixed !important;
 top: 356px !important;
 left: 50px !important;
 right: 0 !important;
 border: 1px solid rgba(255,255,255,0.2) !important;
 border-radius: 10px !important;
 z-index: 20 !important;
 }

/* Lib drawer transparent - 2.10 style */
.n-drawer-container * {
 background-color: rgba(0,0,0,0.15) !important;
 border-radius: 10px !important;
 bottom: -5px !important;
 }
          
/* Credit Counter bottoming */
.bg-brand-container {
 position: fixed !important;
 top: auto !important;
 bottom: 6px !important;
 right: auto !important;
 left: 10px !important;
 width: max-content !important;
 display: flex; 
 justify-content: center;
 z-index: 99999 !important;
background-color:var(--body-background-color, #181818) !important;
}

/* Small label - style */
.rd-lb-0 {
 background-color: #1a1a1a !important;
 }

/* Blackout */
.w-full, .p-y-8, body, .z-40, .scrollbar-normal, .p-12, .sd-editor-card, .b-solid {
 background-color: #000000 !important;
 }

/* Close button bottoming */
.b {
 position: fixed !important;
 bottom: 5px !important;
 right: 16px !important;
 top: auto !important;
 left: auto !important;
 z-index: 99999 !important;
 }

/* Prompt panels down */
.sd-generate-panel {
 background-color: #000000 !important;
 padding-top: 100px !important;
 z-index: 10 !important;
 }

/* Workflow panel bottom padding - style */
.flex-1.scroll-bar-base {
 padding-bottom: 10px !important;
 }

/* Seed Section - 2.08*/
.vi-form-item {
 position: fixed !important;
 z-index: -1 !important;
 width: 90vw !important;
 top: 45px !important;
 bottom: auto !important;
 }

/* nano banana btn + caption lib popup drawer + prompt warning delete - 2.10.2 fix model label not showing in search */
.object-contain, .pt-8.px-12.pb-12.bg-bg-on-primary.rd-6.flex.flex-col.gap-8, .bottom-2 {
 display: none !important;
 }

/* Remove dead space scroll bar leftover */
.mt--20 {
 padding-right: 5px !important;
 }

/* Remove small dead space bottom library */
.pr-12 {
 margin-bottom: -50px !important;
 }

/* Remove dead space top library */
.pt-24 {
 padding-top: 0px !important;
 margin-bottom: 5px !important;
 margin-top: 0px !important ;
 }

/* Useless Bar up*/
.n-tabs-nav--bar-type {
 position: fixed !important;
 z-index: 9999 !important;
 padding-left: 10px !important;
 padding-right: 500px !important;
 top: -4px !important;
 bottom: auto !important;
 left: 2px !important;
 right: auto !important;
 background-color: #000000 !important;
 }

    `);

/* Generate + create + close + remix btn vibration - 2.07 */
document.addEventListener('click', (event) => {
    if (event.target.closest('.c-text-anti, .h-28, .n-popover__content, .b, .bottom-0')) {
        navigator.vibrate(1);
    }
}, true);

})();
