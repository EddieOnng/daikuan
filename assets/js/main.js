/* 明融 · 交互脚本（原生 JS，无依赖） */
(function () {
  'use strict';

  // 移动端导航
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 年份
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // FAQ 手风琴：同一时间只展开一个
  var details = document.querySelectorAll('.faq-list details');
  details.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      details.forEach(function (other) {
        if (other !== d) other.open = false;
      });
    });
  });

  // 咨询表单：前端校验后生成邮件草稿（静态站无后端）
  var form = document.getElementById('consult-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = document.getElementById('form-msg');
      var required = form.querySelectorAll('[required]');
      var ok = true;
      required.forEach(function (el) {
        if (!el.value.trim()) ok = false;
      });
      var phone = form.querySelector('#phone');
      if (phone && phone.value.trim() && !/^1[3-9]\d{9}$/.test(phone.value.trim())) ok = false;
      if (!ok) {
        msg.style.color = '#b91c1c';
        msg.textContent = '请填写完整信息，手机号格式应为 11 位中国大陆号码。';
        return;
      }
      var data = new FormData(form);
      var lines = ['【免费融资评估咨询】', ''];
      data.forEach(function (v, k) {
        var label = ({ name: '称呼', phone: '手机', city: '所在区域', need: '资金需求', message: '情况说明' })[k] || k;
        lines.push(label + '：' + v);
      });
      lines.push('', '（请上线前将邮箱替换为真实业务邮箱）');
      window.location.href = 'mailto:hello@example.com?subject=' + encodeURIComponent('免费融资评估咨询') + '&body=' + encodeURIComponent(lines.join('\n'));
      msg.style.color = '#0e8559';
      msg.textContent = '已打开邮件客户端，请发送邮件完成提交；也可直接拨打页面电话。';
    });
  }
})();
