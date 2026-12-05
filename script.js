const products = {
  rosewood: {
    title: 'Rosewood',
    colour: 'Wine red',
    image: 'assets/rosewood.webp',
    alt: 'Folded wine-red fabric with a woven gold border',
    description: 'Deep wine red with a restrained gold edge, for occasions that call for a richer colour.'
  },
  turmeric: {
    title: 'Turmeric',
    colour: 'Warm ochre',
    image: 'assets/turmeric.webp',
    alt: 'Turmeric-yellow woven fabric folded in soft layers',
    description: 'A warm ochre palette with a softly contrasting woven border.'
  },
  peacock: {
    title: 'Peacock',
    colour: 'Deep teal',
    image: 'assets/peacock.webp',
    alt: 'Deep teal woven fabric with a muted gold border',
    description: 'A cool, deep teal with a fine gold edge that brings out the colour of the fabric.'
  }
};

const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('.product')];
const filterStatus = document.getElementById('filter-status');
const dialog = document.getElementById('product-dialog');
const detailImage = document.getElementById('detail-image');
const detailTitle = document.getElementById('detail-title');
const detailColour = document.getElementById('detail-colour');
const detailDescription = document.getElementById('detail-description');
const copyButton = document.getElementById('copy-enquiry');
const copyStatus = document.getElementById('copy-status');
const copyFallback = document.getElementById('copy-fallback');
const copyMessage = document.getElementById('copy-message');
let openProduct;
let enquiryProduct;

filters.addEventListener('change', (event) => {
  const tone = event.target.value;
  for (const card of cards) {
    card.hidden = tone !== 'all' && card.dataset.tone !== tone;
  }
  const visibleCount = cards.filter((card) => !card.hidden).length;
  filterStatus.textContent = `${visibleCount} ${visibleCount === 1 ? 'style' : 'styles'} shown.`;
});

document.querySelector('.collection-grid').addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-product]');
  if (!trigger) return;

  openProduct = products[trigger.dataset.product];
  detailImage.src = openProduct.image;
  detailImage.alt = openProduct.alt;
  detailTitle.textContent = openProduct.title;
  detailColour.textContent = openProduct.colour;
  detailDescription.textContent = openProduct.description;
  dialog.showModal();
});

dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

document.getElementById('detail-enquiry').addEventListener('click', () => {
  enquiryProduct = openProduct;
  copyButton.textContent = `Copy ${enquiryProduct.title} enquiry`;
  copyFallback.hidden = true;
  copyStatus.textContent = `${enquiryProduct.title} selected.`;
  dialog.close();
  document.getElementById('enquiry').scrollIntoView();
  copyButton.focus({ preventScroll: true });
});

copyButton.addEventListener('click', async () => {
  const message = enquiryProduct
    ? `Hi Sri Veda Handlooms! Do you have any Mangalagiri sarees in ${enquiryProduct.colour.toLowerCase()}? Could you share photos, prices and availability? Thank you!`
    : 'Hi Sri Veda Handlooms! Could you share photos, prices and availability for your current Mangalagiri saree collection? Thank you!';

  try {
    await navigator.clipboard.writeText(message);
    copyFallback.hidden = true;
    copyStatus.textContent = 'Enquiry copied. You can paste it into Instagram.';
  } catch {
    copyMessage.value = message;
    copyFallback.hidden = false;
    copyStatus.textContent = 'Select and copy the enquiry text below.';
    copyMessage.focus();
    copyMessage.select();
  }
});
