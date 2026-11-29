const newsletter = document.querySelector<HTMLFormElement>('.footer-newsletter');
const subscribeButton = newsletter?.querySelector<HTMLButtonElement>('button');
const newsletterStatus = newsletter?.querySelector('[role="status"]');

if (newsletter && subscribeButton && newsletterStatus) {
  newsletter.addEventListener('submit', (event) => {
    event.preventDefault();
    newsletterStatus.textContent = 'Newsletter signup is unavailable in this preview.';
  });
  subscribeButton.disabled = false;
}
