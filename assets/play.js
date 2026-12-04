// 게임을 감싼 페이지: 키 입력이 틀(iframe) 안의 게임으로 가게 한다. 게임 파일은 고치지 않는다.
//
// 게임은 누를 때의 기본 동작을 막기 때문에(끌 때 화면이 따라 움직이지 않게), 게임 안을 눌러도 틀이 키 입력을 받는 상태가 되지 않는다.
// 그래서 (1) 페이지가 열리거나 다시 보일 때, 위쪽 띠의 빈 곳이나 게임을 누를 때 틀에 키 입력을 넘기고,
// (2) 그래도 바깥 페이지로 온 게임 키는 같은 키를 게임에 그대로 전해 준다. 스페이스 바와 방향키로 바깥 페이지가 움직이지도 않게 한다.
(function () {
  "use strict";
  var frame = document.querySelector("iframe");
  if (!frame) return;
  var GAME_KEYS = ["Space", "Enter", "NumpadEnter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "KeyA", "KeyD"];

  function give() {
    // 링크로 가려고 Tab 을 누르는 사람을 막지 않도록, 링크에 초점이 있으면 그대로 둔다
    var active = document.activeElement;
    if (active && active !== document.body && active !== frame) return;
    try {
      frame.focus({ preventScroll: true });
      if (frame.contentWindow) frame.contentWindow.focus();
    } catch (e) {}
  }

  function pass(event) {
    if (GAME_KEYS.indexOf(event.code) < 0 || event.ctrlKey || event.metaKey || event.altKey) return;
    var target = event.target;
    // 링크 위에서 누른 Enter·스페이스는 링크의 것이다
    if (target && target.closest && target.closest("a, button") && (event.code === "Enter" || event.code === "NumpadEnter" || event.code === "Space")) return;
    event.preventDefault();
    try {
      var win = frame.contentWindow;
      win.dispatchEvent(new win.KeyboardEvent(event.type, { code: event.code, key: event.key, repeat: event.repeat, bubbles: true, cancelable: true }));
    } catch (e) {}
    if (event.type === "keyup") {
      if (document.activeElement && document.activeElement.blur && document.activeElement !== frame) document.activeElement.blur();
      give();
    }
  }

  window.addEventListener("keydown", pass);
  window.addEventListener("keyup", pass);
  frame.addEventListener("load", give);
  window.addEventListener("pageshow", give);
  window.addEventListener("focus", give);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) give(); });
  document.addEventListener("pointerup", function (event) {
    if (event.target && event.target.closest && event.target.closest("a")) return;
    if (document.activeElement && document.activeElement !== frame && document.activeElement.blur) document.activeElement.blur();
    give();
  });
  // 게임 안을 누르면 틀이 키 입력을 받게 한다(게임이 기본 동작을 막아 저절로는 되지 않는다). 같은 출처라 틀 안의 일을 들을 수 있다
  function wire() {
    try { frame.contentWindow.addEventListener("pointerdown", function () { frame.contentWindow.focus(); }, true); } catch (e) {}
  }
  frame.addEventListener("load", wire);
  if (frame.contentDocument && frame.contentDocument.readyState === "complete") { wire(); give(); }
})();
