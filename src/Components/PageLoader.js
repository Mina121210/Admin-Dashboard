
// PageLoader helpers
export function showPageLoader(callback) {
  const bar = document.getElementById("pageLoader");
  const overlay = document.getElementById("pageLoaderOverlay");

  if (!bar) {
    if (callback) {
      callback();
    }
    return;
  }

  bar.classList.remove("done");
  bar.style.width = "0%";
  void bar.offsetWidth;
  bar.classList.add("active");

  if (overlay) {
    overlay.classList.add("show");
  }

  setTimeout(function () {
    bar.classList.remove("active");
    bar.classList.add("done");

    setTimeout(function () {
      if (overlay) {
        overlay.classList.remove("show");
      }
      bar.classList.remove("done");
      bar.style.width = "0%";
      if (callback) {
        callback();
      }
    }, 200);
  }, 1000);
}

export function navigateWithLoader(callback) {
  showPageLoader(function () {
    if (typeof callback === "function") {
      callback();
    }
  });
}