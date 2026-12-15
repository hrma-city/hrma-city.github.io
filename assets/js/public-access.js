/* ==========================================================================
   公开获客页放行 · public-access.js
   --------------------------------------------------------------------------
   用途：让「面向客户获客」的工具页在未登录状态下直接可用。
   原则：不改动全站共享门禁 access-gate.js，只对这批页面做放行，
        避免影响全站登录态与既有版本号。

   放行页清单（每行一个文件名）：
     ai-coach-product.html   AI 教学教练（教师获客主入口）
     ai-coach-teacher.html   教学教练（判定表驱动）
     ai-verifier.html        AI 教案校验器
     jt-engine.html          判定表引擎
     jt-checker.html         判定表核查器（表 A/E/C）
     ai-avatar-coach.html    教练分身（提示词+知识库形态）
   ========================================================================== */
(function () {
  'use strict';
  var PUBLIC = {
    'ai-coach-product.html': 1,
    'ai-coach-teacher.html': 1,
    'ai-verifier.html': 1,
    'jt-engine.html': 1,
    'jt-checker.html': 1,
    'ai-avatar-coach.html': 1
  };
  var file = location.pathname.split('/').pop() || '';
  if (PUBLIC[file] === 1) {
    window.__RMC_PUBLIC_ACCESS__ = true;
    document.documentElement.setAttribute('data-rmc-public', '1');
  }
})();
