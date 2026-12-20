(() => {
  // components/top-bar.js
  function registerTopBar(ctx, React) {
    function renderTopBar() {
      if (navigator.standalone !== true) return null;
      return React.createElement("div", {
        "aria-hidden": true,
        style: {
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 11,
          zIndex: 2147483647,
          pointerEvents: "none",
          backgroundColor: "var(--dsw-alias-bg-base, #fff)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text"
        }
      });
    }
    ctx.slots.inject("shell.overlay", () => ctx.slots.register({
      name: "shell.overlay",
      id: "ios-fixes.top-bar",
      order: 100
    }, renderTopBar));
  }

  // components/touch-scroll.js
  function trackSwipe(event) {
    const scroller = event.target.closest?.("[data-conversation-scroll]");
    const flow = scroller?.querySelector("[data-chat-flow]");
    if (!flow?.querySelector("[data-chat-history]")) return;
    const firstRow = () => flow.querySelector("[data-chat-paging-anchor]:not([hidden])");
    let row = firstRow();
    if (!row) return;
    const readTop = () => row.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
    let top = readTop();
    let timer;
    const observer = new MutationObserver(() => {
      if (!flow.contains(row)) return stop();
      const first = firstRow();
      if (!first || first === row) return;
      const shift = readTop() - top;
      if (shift > 1) scroller.scrollTop += shift;
      row = first;
      top = readTop();
    });
    function recordScroll() {
      top = readTop();
      clearTimeout(timer);
      timer = setTimeout(finish, 180);
    }
    function finish() {
      stop();
      if (!("onscrollend" in scroller)) scroller.dispatchEvent(new Event("scrollend"));
    }
    function stop() {
      clearTimeout(timer);
      observer.disconnect();
      scroller.removeEventListener("scroll", recordScroll);
      scroller.removeEventListener("scrollend", stop);
    }
    observer.observe(row.parentElement, { childList: true });
    timer = setTimeout(stop, 1500);
    scroller.addEventListener("scroll", recordScroll, { passive: true });
    scroller.addEventListener("scrollend", stop);
    return stop;
  }
  function registerTouchScroll(ctx) {
    if (!navigator.maxTouchPoints) return;
    ctx.effect(() => {
      let stop;
      function start(event) {
        stop?.();
        stop = trackSwipe(event);
      }
      document.addEventListener("touchstart", start, { passive: true, capture: true });
      return () => {
        document.removeEventListener("touchstart", start, true);
        stop?.();
      };
    });
  }

  // client.js
  window.__ModuleLoader__.load({
    id: "@local/dsh-ios-fixes",
    factory(require2) {
      return {
        inject: ["slots"],
        apply(ctx) {
          registerTopBar(ctx, require2("react"));
          registerTouchScroll(ctx);
        }
      };
    }
  });
})();
