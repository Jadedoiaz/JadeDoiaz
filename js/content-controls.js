// Install before page content renders, including entries loaded by the journal.
(function () {
  "use strict";

  function isWritingField(node) {
    const element = node instanceof Element ? node : node?.parentElement;
    return !!element && (element.isContentEditable || !!element.closest("input, textarea, select"));
  }

  function blockPublishedContent(event) {
    if (!isWritingField(event.target)) event.preventDefault();
  }

  for (const type of ["copy", "cut", "selectstart", "contextmenu", "dragstart"]) {
    document.addEventListener(type, blockPublishedContent, true);
  }

  document.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && !event.altKey &&
        ["a", "c", "x"].includes(event.key.toLowerCase())) {
      blockPublishedContent(event);
    }
  }, true);
})();
