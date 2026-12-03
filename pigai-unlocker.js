// ==UserScript==
// @name         让你的批改网彻底滚蛋吧
// @namespace    https://github.com/PykeDove/pigai-unlocker
// @version      1.0.0
// @description  解除批改网的禁止复制、粘贴、右键菜单限制。支持最新版批改网。
// @author       PykeDove
// @match        https://www.pigai.org/*
// @run-at       document-start
// @license      MIT
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    window.init_no_paste = function() {
        console.log('[批改网解锁] init_no_paste 已被拦截');
    };

    document.onpaste = null;
    document.oncontextmenu = null;
    document.onselectstart = null;
    document.addEventListener('DOMContentLoaded', function() {
        const target = document.querySelector('#contents');
        if (!target) return;

        target.onpaste = null;
        target.oncontextmenu = null;
        target.onselectstart = null;
        target.ondragenter = null;
        target.ondragover = null;
        target.ondrop = null;

        if (window.jQuery) {
            window.jQuery('#contents').unbind('paste contextmenu selectstart dragenter dragover drop');
        }
    });
})();
