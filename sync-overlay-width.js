(() => {
  const sidebar = document.querySelector('.sidebar');
  const page = document.body;
  const leftOverlay = document.getElementById('project-overlay');
  const rightOverlay = document.getElementById('project-overlay-right');
  const usesSingleColumnProjectLayout = () =>
    window.matchMedia('(max-width: 750px)').matches;

  const syncOverlayWidth = () => {
    if (!sidebar || !leftOverlay || !page) return;

    if (usesSingleColumnProjectLayout()) {
      leftOverlay.style.left = '';
      leftOverlay.style.width = '';

      if (rightOverlay) {
        rightOverlay.style.left = '';
        rightOverlay.style.right = '';
      }

      return;
    }

    const pageBounds = page.getBoundingClientRect();
    const sidebarBounds = sidebar.getBoundingClientRect();
    const sidebarBoundary = Math.ceil(sidebarBounds.right) + 1;
    const pageRightInset = Math.max(0, window.innerWidth - pageBounds.right);

    // Confine both panes to the centered page frame, including subpixel safety.
    leftOverlay.style.left = `${pageBounds.left}px`;
    leftOverlay.style.width = `${sidebarBoundary - pageBounds.left}px`;

    if (rightOverlay) {
      rightOverlay.style.left = `${sidebarBoundary}px`;
      rightOverlay.style.right = `${pageRightInset}px`;
    }
  };

  // Initial sync
  syncOverlayWidth();

  // Sync on resize (debounced)
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(syncOverlayWidth, 100);
  });

  const sidebarResizeObserver = new ResizeObserver(syncOverlayWidth);
  sidebarResizeObserver.observe(sidebar);

  document.fonts?.ready.then(syncOverlayWidth);

  // Sync when left overlay is activated
  if (leftOverlay) {
    const observer = new MutationObserver(() => {
      if (leftOverlay.classList.contains('active')) {
        syncOverlayWidth();
      }
    });

    observer.observe(leftOverlay, { attributes: true });
  }
})();
