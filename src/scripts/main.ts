import Collapse from 'bootstrap/js/dist/collapse';
import './blog';
import './footer';

const header = document.querySelector<HTMLElement>('.site-header');

if (header) {
  const desktopBars = header.querySelectorAll<HTMLElement>('.header-desktop');
  const stickyBar = header.querySelector<HTMLElement>('.header-desktop--sticky');
  const mobileBar = header.querySelector<HTMLElement>('.header-mobile');
  const mobileNav = header.querySelector<HTMLElement>('#header-mobile-nav');
  const mobileButton = header.querySelector<HTMLButtonElement>('[aria-controls="header-mobile-nav"]');
  const mobileViewport = matchMedia('(max-width: 1024px)');

  function setMenuOpen(button: HTMLButtonElement, open: boolean) {
    const menu = button.nextElementSibling;
    button.setAttribute('aria-expanded', String(open));

    if (!open) {
      menu?.querySelectorAll('button[aria-expanded="true"]').forEach((child) => {
        child.setAttribute('aria-expanded', 'false');
      });
      return;
    }

    const item = button.closest('li');
    item?.parentElement?.querySelectorAll<HTMLButtonElement>(':scope > li > button[aria-expanded="true"]').forEach((peer) => {
      if (peer !== button) setMenuOpen(peer, false);
    });

    if (!item || !menu) return;
    const leftEdge = item.getBoundingClientRect();
    const opensSideways = !item.parentElement?.classList.contains('header-menu--root');
    const rightEdge = opensSideways ? leftEdge.right : leftEdge.left;
    item.classList.toggle('opens-left', rightEdge + menu.getBoundingClientRect().width > document.documentElement.clientWidth);
  }

  function closeDesktopMenus() {
    desktopBars.forEach((bar) => {
      bar.querySelectorAll<HTMLButtonElement>('button[aria-expanded="true"]').forEach((button) => {
        setMenuOpen(button, false);
      });
    });
  }

  desktopBars.forEach((bar) => {
    bar.querySelectorAll<HTMLButtonElement>('.header-menu button').forEach((button) => {
      const item = button.closest('li');
      item?.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'mouse') setMenuOpen(button, true);
      });
      item?.addEventListener('pointerleave', (event) => {
        if (event.pointerType === 'mouse' && !item.contains(document.activeElement)) setMenuOpen(button, false);
      });
      item?.addEventListener('focusout', (event) => {
        if (!item.contains(event.relatedTarget as Node | null) && !item.matches(':hover')) setMenuOpen(button, false);
      });
      button.addEventListener('click', (event) => {
        const wasOpen = button.getAttribute('aria-expanded') === 'true';
        const mouseClick = event instanceof PointerEvent && event.pointerType === 'mouse';
        setMenuOpen(button, mouseClick || !wasOpen);
      });
      button.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowDown') return;
        event.preventDefault();
        setMenuOpen(button, true);
        button.nextElementSibling?.querySelector<HTMLElement>('a, button')?.focus();
      });
    });
  });

  const dialogs = header.querySelectorAll<HTMLDialogElement>('dialog');
  dialogs.forEach((dialog) => {
    const openers = header.querySelectorAll<HTMLButtonElement>(`[aria-controls="${dialog.id}"]`);
    openers.forEach((button) => {
      button.addEventListener('click', () => {
        closeDesktopMenus();
        dialog.showModal();
      });
    });
    dialog.querySelector('[data-close-dialog]')?.addEventListener('click', () => dialog.close());

    if (dialog.id === 'header-panel') {
      dialog.addEventListener('click', (event) => {
        const bounds = dialog.getBoundingClientRect();
        if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right)) {
          dialog.close();
        }
      });
    }

    mobileViewport.addEventListener('change', () => {
      if (mobileViewport.matches && dialog.open) dialog.close();
    });
  });

  document.addEventListener('click', (event) => {
    if (event.target instanceof Element && !event.target.closest('.header-desktop nav')) closeDesktopMenus();
  });

  header.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !(event.target instanceof Element) || event.target.closest('dialog')) return;

    const focusedItem = event.target.closest('.header-desktop li');
    const focusedButton = focusedItem?.querySelector<HTMLButtonElement>(':scope > button[aria-expanded="true"]')
      ?? focusedItem?.parentElement?.closest('li')?.querySelector<HTMLButtonElement>(':scope > button[aria-expanded="true"]');

    if (focusedButton) {
      event.preventDefault();
      setMenuOpen(focusedButton, false);
      focusedButton.focus();
    } else if (mobileNav?.classList.contains('show')) {
      event.preventDefault();
      Collapse.getOrCreateInstance(mobileNav, { toggle: false }).hide();
      mobileButton?.focus();
    }
  });

  if (stickyBar && mobileBar && mobileButton) {
    let lastScroll = Math.max(0, window.scrollY);
    let frame = 0;

    function updateBars() {
      if (!stickyBar || !mobileBar || !mobileButton) return;
      const scroll = Math.max(0, window.scrollY);
      const desktopVisible = !mobileViewport.matches && scroll > 950;
      const mobileFixed = mobileViewport.matches && scroll > 70;
      const mobileVisible = mobileFixed && (
        mobileButton.getAttribute('aria-expanded') === 'true'
        || mobileBar.contains(document.activeElement)
        || scroll < lastScroll
        || (scroll === lastScroll && mobileBar.classList.contains('is-visible'))
      );

      stickyBar.classList.toggle('is-visible', desktopVisible);
      stickyBar.inert = !desktopVisible;
      mobileBar.classList.toggle('is-fixed', mobileFixed);
      mobileBar.classList.toggle('is-visible', mobileVisible);

      if (!desktopVisible && stickyBar.querySelector('button[aria-expanded="true"]')) closeDesktopMenus();
      lastScroll = scroll;
      frame = 0;
    }

    window.addEventListener('scroll', () => {
      if (!frame) frame = requestAnimationFrame(updateBars);
    }, { passive: true });
    mobileViewport.addEventListener('change', () => {
      closeDesktopMenus();
      if (!mobileViewport.matches && mobileNav?.classList.contains('show')) {
        Collapse.getOrCreateInstance(mobileNav, { toggle: false }).hide();
      }
      updateBars();
    });
    updateBars();
  }
}
