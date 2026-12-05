const categories = {
  cotton: { name: 'Cotton sarees', singular: 'Cotton saree', enquiry: 'cotton sarees' },
  'silk-cotton': { name: 'Silk-cotton sarees', singular: 'Silk-cotton saree', enquiry: 'silk-cotton sarees' },
  dress: { name: 'Dress materials', singular: 'Dress material', enquiry: 'unstitched dress materials' },
  dupatta: { name: 'Dupattas', singular: 'Dupatta', enquiry: 'dupattas' }
};

const products = {
  rosewood: {
    name: 'Rosewood', category: 'cotton', price: 1450, colour: 'Wine red', fabric: 'Cotton',
    alt: 'Folded wine-red fabric with a woven gold border',
    description: 'A rich wine-red drape with a narrow gold border and a softly textured body.'
  },
  turmeric: {
    name: 'Turmeric', category: 'cotton', price: 1650, colour: 'Warm ochre', fabric: 'Cotton',
    alt: 'Turmeric-yellow woven fabric folded in soft layers',
    description: 'Warm ochre cotton with a tonal woven border that catches the light as it folds.'
  },
  peacock: {
    name: 'Peacock', category: 'cotton', price: 1750, colour: 'Deep teal', fabric: 'Cotton',
    alt: 'Deep teal woven fabric with a muted gold border',
    description: 'A deep teal body with a fine gold edge and a clean, understated finish.'
  },
  'ivory-wine': {
    name: 'Ivory & Wine', category: 'silk-cotton', price: 2450, colour: 'Ivory and wine red', fabric: 'Silk-cotton blend',
    alt: 'Cream fabric with a wine-red border and subtle gold weave',
    description: 'Warm ivory with a wine-red border and a subtle sheen for festive draping.'
  },
  'midnight-zari': {
    name: 'Midnight Zari', category: 'silk-cotton', price: 2800, colour: 'Midnight blue', fabric: 'Silk-cotton blend',
    alt: 'Midnight-blue fabric with a wide gold woven border',
    description: 'Midnight blue with a wider gold border that stands out against the dark field.'
  },
  'sage-weave': {
    name: 'Sage Weave', category: 'dress', price: 1650, colour: 'Sage green', fabric: 'Cotton',
    alt: 'Coordinated pale sage-green unstitched fabrics folded together',
    description: 'A soft sage palette with coordinating neutral fabric for a tailored unstitched set.'
  },
  'fig-stripe': {
    name: 'Fig Stripe', category: 'dress', price: 1550, colour: 'Fig plum', fabric: 'Cotton',
    alt: 'A stack of fig-plum striped cotton and coordinating neutral fabric',
    description: 'Fine stripes in a muted fig shade, paired with a softer tone for contrast.'
  },
  'rust-zari': {
    name: 'Rust Zari', category: 'dupatta', price: 850, colour: 'Terracotta', fabric: 'Cotton',
    alt: 'Terracotta fabric with fine gold stripes and a tasseled edge',
    description: 'A terracotta drape with fine gold lines and a short tasseled edge.'
  },
  'indigo-stripe': {
    name: 'Indigo Stripe', category: 'dupatta', price: 950, colour: 'Indigo blue', fabric: 'Cotton',
    alt: 'Indigo fabric with pale woven stripes and cotton tassels',
    description: 'Indigo and ivory stripes with soft fringe, suited to layering over plain cotton.'
  }
};

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const categoryOptions = document.querySelector('.category-options');
const catalogue = document.getElementById('catalogue');
const catalogueTitle = document.getElementById('catalogue-title');
const catalogueCount = document.getElementById('catalogue-count');
const sort = document.getElementById('catalogue-sort');
const reset = document.getElementById('reset-category');
const grid = document.getElementById('product-grid');
const cardTemplate = document.getElementById('product-template');
const dialog = document.getElementById('product-dialog');
const detailImage = document.getElementById('detail-image');
const copyButton = document.getElementById('copy-enquiry');
const copyStatus = document.getElementById('copy-status');
const copyFallback = document.getElementById('copy-fallback');
const copyMessage = document.getElementById('copy-message');
let activeCategory = 'all';
let openProduct;
let enquiryProduct;

function createCard(id, product) {
  const card = cardTemplate.content.cloneNode(true);
  const button = card.querySelector('button');
  const price = money.format(product.price);
  button.dataset.product = id;
  button.setAttribute('aria-label', `View ${product.name}, ${price}`);
  card.querySelector('img').src = `assets/${id}.webp`;
  card.querySelector('.product-kind').textContent = categories[product.category].singular;
  card.querySelector('.product-name').textContent = product.name;
  card.querySelector('.product-price').textContent = price;
  return card;
}

function renderCatalogue() {
  const visible = Object.entries(products).filter(([, product]) => activeCategory === 'all' || product.category === activeCategory);
  if (sort.value === 'low') visible.sort(([, first], [, second]) => first.price - second.price);
  if (sort.value === 'high') visible.sort(([, first], [, second]) => second.price - first.price);

  catalogueTitle.textContent = categories[activeCategory]?.name ?? 'All styles';
  catalogueCount.textContent = `${visible.length} styles`;
  reset.hidden = activeCategory === 'all';
  grid.replaceChildren(...visible.map(([id, product]) => createCard(id, product)));
}

function selectCategory(category, jumpToProducts = false) {
  activeCategory = category;
  for (const button of categoryOptions.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.category === activeCategory));
  }
  renderCatalogue();
  if (jumpToProducts) catalogue.scrollIntoView({ block: 'start' });
  catalogue.focus({ preventScroll: true });
}

categoryOptions.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-category]');
  if (button) selectCategory(button.dataset.category, true);
});
reset.addEventListener('click', () => selectCategory('all'));
sort.addEventListener('change', renderCatalogue);

grid.addEventListener('click', (event) => {
  const trigger = event.target.closest('button[data-product]');
  if (!trigger) return;

  const id = trigger.dataset.product;
  openProduct = products[id];
  detailImage.src = `assets/${id}.webp`;
  detailImage.alt = openProduct.alt;
  document.getElementById('detail-title').textContent = openProduct.name;
  document.getElementById('detail-category').textContent = categories[openProduct.category].singular;
  document.getElementById('detail-price').textContent = money.format(openProduct.price);
  document.getElementById('detail-colour').textContent = openProduct.colour;
  document.getElementById('detail-fabric').textContent = openProduct.fabric;
  document.getElementById('detail-description').textContent = openProduct.description;
  dialog.showModal();
});

dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

document.getElementById('detail-enquiry').addEventListener('click', () => {
  enquiryProduct = openProduct;
  copyButton.textContent = `Copy ${enquiryProduct.name} enquiry`;
  copyFallback.hidden = true;
  copyStatus.textContent = `${enquiryProduct.name} selected.`;
  dialog.close();
  document.getElementById('enquiry').scrollIntoView();
  copyButton.focus({ preventScroll: true });
});

copyButton.addEventListener('click', async () => {
  const message = enquiryProduct
    ? `Hi Sri Veda Handlooms! Do you have any ${categories[enquiryProduct.category].enquiry} in ${enquiryProduct.colour.toLowerCase()}? Could you share photos, prices and availability? Thank you!`
    : 'Hi Sri Veda Handlooms! Could you share photos, prices and availability for your current collection? Thank you!';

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

renderCatalogue();
