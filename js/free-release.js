// Free-release policy: remove review prompts; downloads and bulk downloads are unaffected.
(() => {
  const style = document.createElement('style');
  style.textContent = '.ttbd_popover { display: none !important; }';
  document.documentElement.append(style);

  const removeReviewPrompt = () => {
    document.querySelectorAll('.ttbd_popover').forEach((element) => element.remove());
  };

  removeReviewPrompt();
  new MutationObserver(removeReviewPrompt).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
