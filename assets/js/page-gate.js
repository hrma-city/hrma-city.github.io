/* ==========================================================================
   页面级门禁包装器 · page-gate.js
   --------------------------------------------------------------------------
   用途：让「面向客户获客」的公开工具页在未登录状态下直接可用。
   做法：不修改全站共享门禁 access-gate.js 本体。
        本包装器先判断当前页是否在公开清单里：
          · 在清单 → 不加载 access-gate.js，直接放行；
          · 不在清单 → 原样加载 access-gate.js，登录墙行为完全不变。

   ⚠️ 与 assets/js/public-access.js 的分工：
        public-access.js 负责在 DOM 上打公开标记（供页面内逻辑识别）；
        page-gate.js 负责「要不要加载门禁」这个真正决定跳转的动作。
   ========================================================================== */
(function () {
  'use strict';
  var PUBLIC = [
    'ai-coach-product.html',
    'ai-coach-teacher.html',
    'ai-verifier.html',
    'jt-engine.html',
    'jt-checker.html',
    'ai-avatar-coach.html',
    'jt-portable.html',
    'standards.html',
    'resolve.html',
    'selfcheck.html',
    'adoption-proof.html',
    'teacher-levels.html',
    'course-badge.html',
    'teaching-standards.html'
  ];
  var file = (location.pathname.split('/').pop() || '').toLowerCase();
  if (PUBLIC.indexOf(file) !== -1) {
    window.__RMC_PUBLIC_ACCESS__ = true;
    document.documentElement.setAttribute('data-rmc-public', '1');
    return;
  }
  var s = document.createElement('script');
  s.src = 'assets/js/access-gate.js?v=v12';
  s.async = false;
  document.head.appendChild(s);
})();
