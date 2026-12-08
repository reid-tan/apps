// 中英切换。放在 <head> 里同步执行，先定语言再画页面，避免闪一下另一种语言。
// 优先级：网址里的 ?lang=zh / ?lang=en > 上次手动选的 > 浏览器语言（中文系显示中文，其余显示英文）。
(function () {
  var root = document.documentElement;
  var param = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = param === "zh" || param === "en" ? param
    : saved === "zh" || saved === "en" ? saved
    : /^zh\b/i.test(navigator.language || "") ? "zh" : "en";

  function apply(next) {
    lang = next;
    root.dataset.lang = next;
    root.lang = next === "zh" ? "zh-Hans" : "en";
    var title = root.dataset["title" + (next === "zh" ? "Zh" : "En")];
    if (title) document.title = title;
  }
  apply(lang);

  // 站内链接带上当前语言，换页后不会跳回另一种语言。
  function syncLinks() {
    document.querySelectorAll("a[data-keep-lang]").forEach(function (a) {
      var url = new URL(a.getAttribute("href"), location.href);
      url.searchParams.set("lang", lang);
      a.href = url.pathname.split("/").pop() + url.search + url.hash;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncLinks();

    document.querySelectorAll(".lang").forEach(function (button) {
      button.addEventListener("click", function () {
        apply(lang === "zh" ? "en" : "zh");
        try { localStorage.setItem("lang", lang); } catch (e) {}
        var url = new URL(location.href);
        url.searchParams.set("lang", lang);
        history.replaceState(null, "", url);
        syncLinks();
      });
    });

    document.querySelectorAll("[data-copy]").forEach(function (button) {
      button.addEventListener("click", function () {
        var text = button.getAttribute("data-copy");
        var status = button.parentElement.querySelector(".copied");
        function done(ok) {
          if (!status) return;
          status.textContent = ok
            ? (lang === "zh" ? "已复制" : "Copied")
            : (lang === "zh" ? "没能复制，请选中上面的邮箱手动复制" : "Couldn't copy. Select the address above to copy it.");
        }
        // 老办法：有些内嵌浏览器不给剪贴板接口权限，用临时文本框 + execCommand 兜底。
        function legacyCopy() {
          var box = document.createElement("textarea");
          box.value = text;
          box.setAttribute("readonly", "");
          box.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
          document.body.appendChild(box);
          box.select();
          box.setSelectionRange(0, text.length);
          var ok = false;
          try { ok = document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(box);
          button.focus();
          return ok;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy()); });
        } else {
          done(legacyCopy());
        }
      });
    });
  });
})();
