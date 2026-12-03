// 영상 그림을 누르면 그때 유튜브에서 영상을 불러온다. 누르기 전에는 유튜브에 아무 요청도 가지 않는다.
// 이 스크립트가 꺼져 있어도 아래의 "YouTube에서 보기" 링크로 볼 수 있다.
(function () {
  "use strict";
  var boxes = document.querySelectorAll("[data-yt]");
  for (var i = 0; i < boxes.length; i++) wire(boxes[i]);

  function wire(box) {
    var button = box.querySelector("button");
    var id = box.getAttribute("data-yt");
    if (!button || !/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    button.addEventListener("click", function () {
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      frame.title = box.getAttribute("data-title") || "유튜브 영상";
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      button.replaceWith(frame);
      frame.focus();
    });
  }
})();
