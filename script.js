const categories = {
  handlooms: 'Mangalagiri Handlooms',
  pattu: 'Mangalagiri Pattu Sarees',
  cotton: 'Mangalagiri Cotton Sarees'
};

const products = {
  'pattu-checks': {
    name: 'Mangalagiri Pattu Saree with Checks', category: 'pattu', kind: 'Pattu saree', price: 2450,
    colour: 'Wine red and ivory', fabric: 'Silk-cotton blend', enquiry: 'a Mangalagiri pattu saree with woven checks in wine red and ivory',
    alt: 'A wine-red pattu-style saree with fine ivory checks and a woven gold border',
    description: 'Fine ivory checks on a wine-red body, finished with a contrasting gold border.'
  },
  'digital-print': {
    name: 'Mangalagiri Digital Print Cotton Saree', category: 'cotton', kind: 'Cotton saree', price: 1650,
    colour: 'Warm ochre and maroon', fabric: 'Cotton', enquiry: 'a Mangalagiri digital print cotton saree in warm ochre',
    alt: 'Ochre cotton saree with repeating maroon floral prints and a woven border',
    description: 'Small maroon botanical prints on warm ochre cotton with a simple woven border.'
  },
  shibori: {
    name: 'Shibori-Style Cotton Saree', category: 'cotton', kind: 'Cotton saree', price: 1750,
    colour: 'Indigo and ivory', fabric: 'Cotton', enquiry: 'an indigo Shibori-style cotton saree',
    alt: 'Indigo cotton saree with irregular ivory Shibori-style bands',
    description: 'Soft ivory bands break up the indigo in a pattern inspired by Shibori resist dyeing.'
  },
  bandhani: {
    name: 'Bandhani-Style Pattu Saree', category: 'pattu', kind: 'Pattu saree', price: 2800,
    colour: 'Plum and cream', fabric: 'Silk-cotton blend', enquiry: 'a plum Bandhani-style pattu saree',
    alt: 'Plum pattu-style saree with cream Bandhani-style dotted motifs and a gold border',
    description: 'Small cream dots form diamond motifs on a plum ground with a gold border.'
  },
  rosewood: {
    name: 'Wine Cotton Saree with Zari Border', category: 'cotton', kind: 'Cotton saree', price: 1450,
    colour: 'Wine red', fabric: 'Cotton', enquiry: 'a wine-red cotton saree with a zari border',
    alt: 'Folded wine-red fabric with a woven gold border',
    description: 'A rich wine-red drape with a narrow gold border and a softly textured body.'
  },
  'sage-weave': {
    name: 'Sage Cotton Dress Material', category: 'handlooms', kind: 'Dress material', price: 1650,
    colour: 'Sage green', fabric: 'Cotton', enquiry: 'sage-green cotton dress material',
    alt: 'Coordinated pale sage-green unstitched fabrics folded together',
    description: 'A soft sage palette with coordinating neutral fabric for a tailored unstitched set.'
  },
  'fig-stripe': {
    name: 'Striped Cotton Dress Material', category: 'handlooms', kind: 'Dress material', price: 1550,
    colour: 'Fig plum', fabric: 'Cotton', enquiry: 'plum-striped cotton dress material',
    alt: 'A stack of fig-plum striped cotton and coordinating neutral fabric',
    description: 'Fine stripes in a muted fig shade, paired with a softer tone for contrast.'
  },
  'rust-zari': {
    name: 'Rust Cotton Dupatta', category: 'handlooms', kind: 'Dupatta', price: 850,
    colour: 'Terracotta', fabric: 'Cotton', enquiry: 'a terracotta cotton dupatta with gold stripes',
    alt: 'Terracotta fabric with fine gold stripes and a tasseled edge',
    description: 'A terracotta drape with fine gold lines and a short tasseled edge.'
  },
  'indigo-stripe': {
    name: 'Indigo Striped Cotton Dupatta', category: 'handlooms', kind: 'Dupatta', price: 950,
    colour: 'Indigo blue', fabric: 'Cotton', enquiry: 'an indigo striped cotton dupatta',
    alt: 'Indigo fabric with pale woven stripes and cotton tassels',
    description: 'Indigo and ivory stripes with soft fringe, suited to layering over plain cotton.'
  }
};

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const categoryOptions = document.querySelector('.category-options');
const catalogue = document.getElementById('catalogue');
const catalogueTitle = document.getElementById('catalogue-title');
const catalogueCount = document.getElementById('catalogue-count');
const categorySelect = document.getElementById('catalogue-category');
const sort = document.getElementById('catalogue-sort');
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
  card.querySelector('.product-kind').textContent = product.kind;
  card.querySelector('.product-name').textContent = product.name;
  card.querySelector('.product-price').textContent = price;
  return card;
}

function renderCatalogue() {
  const visible = Object.entries(products).filter(([, product]) => activeCategory === 'all' || product.category === activeCategory);
  if (sort.value === 'low') visible.sort(([, first], [, second]) => first.price - second.price);
  if (sort.value === 'high') visible.sort(([, first], [, second]) => second.price - first.price);

  catalogueTitle.textContent = categories[activeCategory] ?? 'All styles';
  catalogueCount.textContent = `${visible.length} styles`;
  grid.replaceChildren(...visible.map(([id, product]) => createCard(id, product)));
}

function selectCategory(category, jumpToProducts = false) {
  activeCategory = category;
  categorySelect.value = category;
  for (const button of categoryOptions.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.category === activeCategory));
  }
  renderCatalogue();
  if (jumpToProducts) {
    catalogue.scrollIntoView({ block: 'start' });
    catalogue.focus({ preventScroll: true });
  }
}

categoryOptions.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-category]');
  if (button) selectCategory(button.dataset.category, true);
});
categorySelect.addEventListener('change', () => selectCategory(categorySelect.value));
sort.addEventListener('change', renderCatalogue);

grid.addEventListener('click', (event) => {
  const trigger = event.target.closest('button[data-product]');
  if (!trigger) return;

  const id = trigger.dataset.product;
  openProduct = products[id];
  detailImage.src = `assets/${id}.webp`;
  detailImage.alt = openProduct.alt;
  document.getElementById('detail-title').textContent = openProduct.name;
  document.getElementById('detail-category').textContent = openProduct.kind;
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
    ? `Hi Sri Veda Handlooms! I’m looking for ${enquiryProduct.enquiry}. Could you share photos, prices and availability? Thank you!`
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
