const STORAGE_KEY = 'cozyCoffeeHighScore';
const WELCOME_KEY = 'cozyCoffeeWelcomeSeen';

const INGREDIENTS = {
  espresso: { name: 'Espresso', icon: '☕', color: '#3d2314', pourColor: '#3d2314', tagBg: '#3d2314', tagText: '#fff' },
  water: { name: 'Su', icon: '💧', color: 'rgba(135, 206, 235, 0.85)', pourColor: '#87ceeb', tagBg: '#b3e5fc', tagText: '#01579b' },
  milk: { name: 'Süt', icon: '🥛', color: '#f5e6d3', pourColor: '#f5e6d3', tagBg: '#fff8e1', tagText: '#795548' },
  chocolate: { name: 'Çikolata', icon: '🍫', color: '#6b4423', pourColor: '#6b4423', tagBg: '#6b4423', tagText: '#fff' },
  foam: { name: 'Köpük', icon: '☁️', color: '#fffef5', pourColor: '#fffef5', tagBg: '#fafafa', tagText: '#616161' },
  matcha: { name: 'Matcha Tozu', icon: '🍵', color: '#7cb342', pourColor: '#7cb342', tagBg: '#7cb342', tagText: '#fff' }
};

const LAYER_ORDER = ['espresso', 'matcha', 'water', 'milk', 'chocolate', 'foam'];

const DRINKS = {
  latte: {
    name: 'Latte',
    icon: '🍶',
    recipe: ['espresso', 'milk'],
    recipeText: 'Espresso + Süt'
  },
  mocha: {
    name: 'Mocha',
    icon: '🍫',
    recipe: ['espresso', 'milk', 'chocolate'],
    recipeText: 'Espresso + Süt + Çikolata'
  },
  cappuccino: {
    name: 'Cappuccino',
    icon: '☁️',
    recipe: ['espresso', 'milk', 'foam'],
    recipeText: 'Espresso + Süt + Köpük'
  },
  americano: {
    name: 'Americano',
    icon: '💧',
    recipe: ['espresso', 'water'],
    recipeText: 'Espresso + Su'
  },
  matcha: {
    name: 'Matcha',
    icon: '🍵',
    recipe: ['matcha', 'milk'],
    recipeText: 'Matcha Tozu + Süt'
  }
};

const CUPS = {
  glass: {
    name: 'Cam',
    icon: '🥛',
    phrases: [
      'Cam bardakta olsun lütfen!',
      'Lütfen cam bardak kullanın.',
      'Cam bardağı tercih ediyorum.'
    ]
  },
  ceramic: {
    name: 'Seramik',
    icon: '☕',
    phrases: [
      'Seramik fincanda servis eder misiniz?',
      'Seramik bardak istiyorum.',
      'Klasik seramik fincan olsun lütfen.'
    ]
  },
  togo: {
    name: 'Paket',
    icon: '🥤',
    phrases: [
      'Paket bardakta alabilir miyim?',
      'Yanıma paket bardak olsun lütfen.',
      'Paket (to-go) bardak istiyorum.'
    ]
  }
};

const SIZES = {
  small: { name: 'Küçük', label: 'küçük boy' },
  medium: { name: 'Orta', label: 'orta boy' },
  large: { name: 'Büyük', label: 'büyük boy' }
};

const MILKS = {
  whole: { name: 'Tam Yağlı', label: 'tam yağlı süt' },
  oat: { name: 'Yulaf', label: 'yulaf sütü' },
  almond: { name: 'Badem', label: 'badem sütü' },
  soy: { name: 'Soya', label: 'soya sütü' },
  none: { name: 'Sütsüz', label: 'sütsüz' }
};

const HELP_LABELS = {
  cup: { label: 'Bardak', icon: '🥤' },
  size: { label: 'Boyut', icon: '📏' },
  milk: { label: 'Süt Türü', icon: '🥛' },
  drink: { label: 'İçecek', icon: '☕' },
  ingredients: { label: 'Malzemeler', icon: '🧪' }
};

const CUSTOMER_AVATARS = ['🧑', '👩', '👨', '🧒', '👧', '👴', '👵', '🧑‍🦱', '👩‍🦰'];

const ORDER_TEMPLATES = [
  'Bir {size} {milk} {drink} istiyorum. {cupPhrase}',
  'Bana bir {drink} lütfen — {size}, {milk}. {cupPhrase}',
  'Merhaba! {drink} alabilir miyim? {size}, {milk}. {cupPhrase}',
  '{cupPhrase} İçinde {size} {drink}, {milk} olsun.',
  'Günaydın! {size} {drink}, {milk}. {cupPhrase}',
  '{drink} rica ediyorum: {size}, {milk}. {cupPhrase}',
  'Acaba {size} {drink} yapabilir misiniz? {milk}. {cupPhrase}',
  'Selam! {drink} lazım — {size}, {milk}. {cupPhrase}',
  'Canım {drink} çekti! {size}, {milk}. {cupPhrase}'
];

const SERVE_LABEL = '🎁 Teslim Et';
const SERVE_WAIT_LABEL = '⏳ Teslim ediliyor...';

const decks = { drink: [], cup: [], size: [] };

const state = {
  coins: 0,
  score: 0,
  highScore: 0,
  round: 0,
  currentOrder: null,
  lastOrderKey: '',
  selections: { cup: null, size: null, milk: null, ingredients: [] },
  lastIngredients: [],
  lastCup: null,
  isProcessing: false,
  isSpawning: false,
  helpActive: false,
  helpUsesLeft: 3,
  roundTimer: null
};

const els = {
  coins: document.getElementById('coins'),
  score: document.getElementById('score'),
  highScore: document.getElementById('highScore'),
  customer: document.getElementById('customer'),
  orderText: document.getElementById('orderText'),
  orderDetail: document.getElementById('orderDetail'),
  speechBubble: document.getElementById('speechBubble'),
  feedback: document.getElementById('feedback'),
  previewText: document.getElementById('previewText'),
  drinkPreview: document.getElementById('drinkPreview'),
  cupVisual: document.getElementById('cupVisual'),
  cupLayers: document.getElementById('cupLayers'),
  cupSteam: document.getElementById('cupSteam'),
  cupScene: document.getElementById('cupScene'),
  pourStream: document.getElementById('pourStream'),
  pourIcon: document.getElementById('pourIcon'),
  ingredientTags: document.getElementById('ingredientTags'),
  serveBtn: document.getElementById('serveBtn'),
  coinPopup: document.getElementById('coinPopup'),
  helpBtn: document.getElementById('helpBtn'),
  helpPanel: document.getElementById('helpPanel'),
  helpList: document.getElementById('helpList'),
  closeHelpBtn: document.getElementById('closeHelpBtn'),
  welcomeModal: document.getElementById('welcomeModal'),
  startBtn: document.getElementById('startBtn'),
  coinsStat: document.querySelector('.stat'),
  menuList: document.getElementById('menuList'),
  milkPicker: document.getElementById('milkPicker'),
  milkIngredientBtn: document.getElementById('milkIngredientBtn')
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawFromDeck(name, pool) {
  if (decks[name].length === 0) decks[name] = shuffle(pool);
  return decks[name].pop();
}

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function orderKey(order) {
  return `${order.drink}-${order.cup}-${order.size}-${order.milk}`;
}

function getRequiredIngredients(order) {
  const recipe = [...DRINKS[order.drink].recipe];
  if (order.milk !== 'none' && !recipe.includes('milk')) {
    recipe.push('milk');
  }
  return recipe.sort();
}

function ingredientsMatch(selected, required) {
  const sel = [...selected].sort();
  const req = [...required].sort();
  return sel.length === req.length && sel.every((v, i) => v === req[i]);
}

function getEffectiveMilk(milk, order) {
  if (order?.milk === 'none' && milk === null) return 'none';
  return milk;
}

function isMilkRequired(order) {
  return order?.milk !== 'none';
}

function isMilkSelectionDone(order, milk) {
  if (!order) return milk !== null;
  if (order.milk === 'none') return milk === null || milk === 'none';
  return milk === order.milk;
}

function formatIngredientsList(keys) {
  return keys.map(k => INGREDIENTS[k].name).join(' + ');
}

function getItemName(type, key) {
  if (type === 'ingredients') return formatIngredientsList(key);
  const maps = { cup: CUPS, drink: DRINKS, size: SIZES, milk: MILKS };
  return maps[type][key].name;
}

function getItemIcon(type, key) {
  if (type === 'drink') return DRINKS[key].icon;
  const maps = { cup: CUPS, size: SIZES, milk: MILKS };
  return maps[type]?.[key]?.icon || '';
}

function generateOrder() {
  let order = null;
  let attempts = 0;

  do {
    const drink = drawFromDeck('drink', Object.keys(DRINKS));
    const cup = drawFromDeck('cup', Object.keys(CUPS));
    const size = drawFromDeck('size', Object.keys(SIZES));
    const needsMilk = DRINKS[drink].recipe.includes('milk');
    const milk = needsMilk
      ? randomFrom(Object.keys(MILKS).filter(k => k !== 'none'))
      : (Math.random() > 0.8 ? randomFrom(Object.keys(MILKS).filter(k => k !== 'none')) : 'none');

    const cupPhrase = randomFrom(CUPS[cup].phrases);
    const template = randomFrom(ORDER_TEMPLATES);
    const text = template
      .replace('{drink}', DRINKS[drink].name)
      .replace('{cupPhrase}', cupPhrase)
      .replace('{size}', SIZES[size].label)
      .replace('{milk}', MILKS[milk].label);

    const requiredIngredients = getRequiredIngredients({ drink, milk });
    order = { drink, cup, size, milk, text, cupPhrase, requiredIngredients };
    attempts++;
  } while (orderKey(order) === state.lastOrderKey && attempts < 15);

  return order;
}

function displayOrder(order) {
  if (els.orderText) els.orderText.textContent = order.text;
  if (els.orderDetail) {
    els.orderDetail.textContent =
      `📋 Menü: ${DRINKS[order.drink].recipeText} · ` +
      `${CUPS[order.cup].icon} ${CUPS[order.cup].name} · ${SIZES[order.size].name}`;
  }
  if (els.speechBubble) {
    els.speechBubble.classList.remove('bubble-new');
    void els.speechBubble.offsetWidth;
    els.speechBubble.classList.add('bubble-new');
  }
  highlightMenuDrink(order.drink);
}

function highlightMenuDrink(drinkKey) {
  if (!els.menuList) return;
  els.menuList.querySelectorAll('li').forEach((li, i) => {
    const keys = Object.keys(DRINKS);
    li.classList.toggle('menu-active', keys[i] === drinkKey);
  });
}

function loadHighScore() {
  const saved = localStorage.getItem(STORAGE_KEY);
  state.highScore = saved ? parseInt(saved, 10) : 0;
  if (els.highScore) els.highScore.textContent = state.highScore;
}

function saveHighScore() {
  if (state.score > state.highScore) {
    state.highScore = state.score;
    localStorage.setItem(STORAGE_KEY, state.highScore.toString());
    if (els.highScore) els.highScore.textContent = state.highScore;
  }
}

function updateUI() {
  if (els.coins) els.coins.textContent = state.coins;
  if (els.score) els.score.textContent = state.score;
  updateHelpBtn();
}

function setServeButtonState(disabled, label) {
  if (!els.serveBtn) return;
  els.serveBtn.disabled = disabled;
  els.serveBtn.innerHTML = `<span>${label}</span>`;
}

function resetProcessingState() {
  state.isProcessing = false;
  setServeButtonState(false, SERVE_LABEL);
  updateHelpBtn();
}

function updateHelpBtn() {
  if (!els.helpBtn) return;
  const remaining = state.helpUsesLeft;
  els.helpBtn.innerHTML = remaining > 0
    ? `<span>💡</span> Yardım <span class="help-count">(${remaining})</span>`
    : `<span>💡</span> Yardım`;
  els.helpBtn.disabled = state.isProcessing || !state.currentOrder;
}

function clearRoundTimer() {
  if (state.roundTimer) {
    clearTimeout(state.roundTimer);
    state.roundTimer = null;
  }
}

function clearHelpHighlights() {
  document.querySelectorAll('.option-btn.help-highlight').forEach(btn => {
    btn.classList.remove('help-highlight');
  });
}

function hideHelp() {
  state.helpActive = false;
  if (els.helpPanel) els.helpPanel.classList.add('hidden');
  clearHelpHighlights();
}

function showHelp() {
  if (state.isProcessing || !state.currentOrder) return;
  if (state.helpUsesLeft <= 0) {
    if (els.previewText) els.previewText.textContent = '😅 Yardım hakkın bitti! Menüye bak!';
    setTimeout(updatePreview, 2000);
    return;
  }

  state.helpUsesLeft--;
  state.helpActive = true;
  updateHelpBtn();
  renderHelpPanel();
}

function renderHelpPanel() {
  if (!state.currentOrder || !els.helpList) return;

  const order = state.currentOrder;
  els.helpList.innerHTML = '';

  const items = [
    { type: 'drink', value: order.drink, done: true },
    { type: 'cup', value: order.cup, done: state.selections.cup === order.cup },
    { type: 'size', value: order.size, done: state.selections.size === order.size },
    { type: 'milk', value: order.milk, done: isMilkSelectionDone(order, state.selections.milk) },
    {
      type: 'ingredients',
      value: order.requiredIngredients,
      done: ingredientsMatch(state.selections.ingredients, order.requiredIngredients)
    }
  ];

  items.forEach(({ type, value, done }) => {
    const meta = HELP_LABELS[type];
    let displayValue = '';
    let icon = meta.icon;

    if (type === 'ingredients') {
      displayValue = formatIngredientsList(value);
    } else if (type === 'drink') {
      displayValue = DRINKS[value].name;
      icon = DRINKS[value].icon;
    } else {
      displayValue = getItemName(type, value);
      icon = getItemIcon(type, value) || meta.icon;
    }

    const li = document.createElement('li');
    li.className = done ? 'help-item done' : 'help-item';
    li.innerHTML = `
      <span class="help-item-label">${meta.icon} ${meta.label}</span>
      <span class="help-item-value">${icon} ${displayValue} ${done ? '✓' : ''}</span>
    `;
    els.helpList.appendChild(li);
  });

  if (els.helpPanel) els.helpPanel.classList.remove('hidden');
  clearHelpHighlights();

  if (state.selections.cup !== order.cup) {
    document.querySelector(`.options[data-type="cup"] .option-btn[data-value="${order.cup}"]`)?.classList.add('help-highlight');
  }
  if (state.selections.size !== order.size) {
    document.querySelector(`.options[data-type="size"] .option-btn[data-value="${order.size}"]`)?.classList.add('help-highlight');
  }
  if (isMilkRequired(order) && state.selections.milk !== order.milk) {
    toggleMilkPicker(true);
    document.querySelector(`.options[data-type="milk"] .option-btn[data-value="${order.milk}"]`)?.classList.add('help-highlight');
    els.milkIngredientBtn?.classList.add('help-highlight');
  }

  order.requiredIngredients.forEach(ing => {
    if (!state.selections.ingredients.includes(ing)) {
      if (ing === 'milk') {
        els.milkIngredientBtn?.classList.add('help-highlight');
        toggleMilkPicker(true);
      } else {
        document.querySelector(`.options[data-type="ingredients"] .option-btn[data-value="${ing}"]`)?.classList.add('help-highlight');
      }
    }
  });
}

function toggleMilkPicker(forceOpen) {
  if (!els.milkPicker) return;
  const isOpen = !els.milkPicker.classList.contains('hidden');
  const open = forceOpen !== undefined ? forceOpen : !isOpen;
  els.milkPicker.classList.toggle('hidden', !open);
  els.milkIngredientBtn?.classList.toggle('milk-picker-open', open);
}

function updateMilkBadge(milkType) {
  const label = els.milkIngredientBtn?.querySelector('.milk-type-label');
  if (!label) return;
  if (milkType !== null) {
    label.textContent = MILKS[milkType].name;
    label.classList.remove('hidden');
  } else {
    label.textContent = '';
    label.classList.add('hidden');
  }
}

function applyMilkSelection(milkType) {
  state.selections.milk = milkType;

  document.querySelectorAll('.options[data-type="milk"] .option-btn').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.value === milkType);
  });

  const idx = state.selections.ingredients.indexOf('milk');
  if (milkType !== 'none') {
    if (idx < 0) state.selections.ingredients.push('milk');
    els.milkIngredientBtn?.classList.add('selected');
  } else {
    if (idx >= 0) state.selections.ingredients.splice(idx, 1);
    els.milkIngredientBtn?.classList.add('selected');
  }

  updateMilkBadge(milkType);
  updatePreview();
}

function clearSelections() {
  state.selections = { cup: null, size: null, milk: null, ingredients: [] };
  state.lastIngredients = [];
  state.lastCup = null;
  document.querySelectorAll('.option-btn.selected').forEach(btn => {
    btn.classList.remove('selected');
  });
  toggleMilkPicker(false);
  updateMilkBadge(null);
  if (els.drinkPreview) els.drinkPreview.classList.remove('ready');
  if (els.previewText) els.previewText.textContent = 'Menüye bak, malzemeleri seç...';
  renderCupVisual(null, [], null);
  hideHelp();
}

function sortIngredients(ingredients) {
  return [...ingredients].sort(
    (a, b) => LAYER_ORDER.indexOf(a) - LAYER_ORDER.indexOf(b)
  );
}

function showPourEffect(ingredientKey) {
  if (!els.pourStream || !els.pourIcon) return;
  const ing = INGREDIENTS[ingredientKey];
  if (!ing) return;

  els.pourIcon.textContent = ing.icon;
  els.pourStream.style.setProperty('--pour-color', ing.pourColor);
  els.pourStream.classList.remove('hidden');

  window.setTimeout(() => {
    els.pourStream.classList.add('hidden');
  }, 700);
}

function renderCupVisual(cup, ingredients, size) {
  if (!els.cupVisual || !els.cupLayers) return;

  const sorted = sortIngredients(ingredients);
  const newlyAdded = sorted.filter(i => !state.lastIngredients.includes(i));
  const cupChanged = cup !== state.lastCup;

  els.cupVisual.className = 'cup-visual';
  if (cup) {
    els.cupVisual.classList.add(`cup-${cup}`);
    if (size) els.cupVisual.classList.add(`size-${size}`);
    els.cupVisual.classList.remove('cup-empty');
  } else {
    els.cupVisual.classList.add('cup-empty');
  }

  const hasHot = sorted.includes('espresso') || sorted.includes('matcha');
  els.cupVisual.classList.toggle('has-hot', hasHot);

  els.cupLayers.innerHTML = '';
  const count = sorted.length;
  const layerGrow = count > 0 ? (1 / count) : 0;

  sorted.forEach((key, index) => {
    const ing = INGREDIENTS[key];
    const layer = document.createElement('div');
    layer.className = 'cup-layer';
    layer.style.background = ing.color;
    layer.style.flexGrow = layerGrow;
    layer.style.setProperty('--layer-grow', layerGrow);

    if (newlyAdded.includes(key)) {
      layer.classList.add('layer-pour');
      layer.style.flexGrow = '0';
      const ripple = document.createElement('div');
      ripple.className = 'cup-layer-ripple';
      layer.appendChild(ripple);
      window.setTimeout(() => {
        layer.style.flexGrow = String(layerGrow);
      }, 700);
    } else {
      layer.style.flexGrow = String(layerGrow);
    }

    if (key === 'foam') {
      layer.style.borderTop = '3px solid rgba(255,255,255,0.8)';
    }

    els.cupLayers.appendChild(layer);
  });

  if (els.ingredientTags) {
    els.ingredientTags.innerHTML = sorted.map(key => {
      const ing = INGREDIENTS[key];
      return `<span class="ing-tag" style="background:${ing.tagBg};color:${ing.tagText}">${ing.icon} ${ing.name}</span>`;
    }).join('');
  }

  if (cupChanged && cup) {
    els.cupVisual.classList.remove('cup-pop');
    void els.cupVisual.offsetWidth;
    els.cupVisual.classList.add('cup-pop');
  }

  if (newlyAdded.length > 0) {
    showPourEffect(newlyAdded[newlyAdded.length - 1]);
    if (els.cupScene) {
      els.cupScene.classList.remove('cup-wobble');
      void els.cupScene.offsetWidth;
      els.cupScene.classList.add('cup-wobble');
    }
  }

  state.lastIngredients = [...sorted];
  state.lastCup = cup;
}

function isReadyToServe() {
  const { cup, size, milk, ingredients } = state.selections;
  const order = state.currentOrder;
  if (!cup || !size || ingredients.length === 0) return false;
  if (isMilkRequired(order)) return milk !== null;
  return true;
}

function updatePreview() {
  const { cup, size, milk, ingredients } = state.selections;
  const parts = [];

  if (cup) parts.push(CUPS[cup].name);
  if (size) parts.push(SIZES[size].name);
  if (milk !== null) parts.push(MILKS[milk].name);
  if (ingredients.length > 0) {
    parts.push(formatIngredientsList(ingredients));
  }

  renderCupVisual(cup, ingredients, size);

  if (!els.previewText || !els.drinkPreview) return;

  if (isReadyToServe()) {
    els.previewText.textContent = parts.join(' · ');
    els.previewText.classList.add('ready-hint');
    els.drinkPreview.classList.add('ready');
  } else if (parts.length > 0) {
    els.previewText.textContent = parts.join(' · ');
    els.previewText.classList.remove('ready-hint');
    els.drinkPreview.classList.remove('ready');
  } else {
    els.previewText.textContent = 'Menüye bak, malzemeleri seç...';
    els.previewText.classList.remove('ready-hint');
    els.drinkPreview.classList.remove('ready');
  }

  if (state.helpActive && state.currentOrder) {
    renderHelpPanel();
  }
}

function resetCustomerAnimation() {
  if (!els.customer) return;
  els.customer.classList.remove('customer-enter', 'customer-leave', 'customer-happy', 'customer-sad');
  els.customer.style.opacity = '';
  els.customer.style.transform = '';
  void els.customer.offsetWidth;
  els.customer.classList.add('customer-enter');
}

function spawnNewCustomer() {
  if (state.isSpawning) return;
  state.isSpawning = true;
  clearRoundTimer();
  clearSelections();

  if (els.feedback) {
    els.feedback.classList.add('hidden');
    els.feedback.classList.remove('success', 'fail');
  }

  state.helpUsesLeft = 3;
  state.round += 1;

  const avatar = els.customer?.querySelector('.customer-avatar');
  if (avatar) avatar.textContent = randomFrom(CUSTOMER_AVATARS);

  resetCustomerAnimation();

  const order = generateOrder();
  state.lastOrderKey = orderKey(order);
  state.currentOrder = order;
  displayOrder(order);

  resetProcessingState();
  state.isSpawning = false;
}

function endRound() {
  clearRoundTimer();
  resetProcessingState();

  if (els.customer) {
    els.customer.classList.remove('customer-enter', 'customer-happy', 'customer-sad');
    els.customer.classList.add('customer-leave');
  }

  state.roundTimer = window.setTimeout(spawnNewCustomer, 900);
}

function showCoinPopup() {
  if (!els.coinPopup) return;
  els.coinPopup.classList.remove('hidden');
  els.coinPopup.style.animation = 'none';
  void els.coinPopup.offsetWidth;
  els.coinPopup.style.animation = '';
  window.setTimeout(() => els.coinPopup.classList.add('hidden'), 1000);
}

function handleSuccess() {
  state.coins += 10;
  state.score += 10;
  updateUI();
  saveHighScore();
  hideHelp();

  if (els.customer) els.customer.classList.add('customer-happy');
  if (els.feedback) {
    els.feedback.textContent = '⭐ Harika! +10 Coin';
    els.feedback.classList.remove('hidden', 'fail');
    els.feedback.classList.add('success');
  }

  if (els.coinsStat) {
    els.coinsStat.classList.add('coin-bump');
    window.setTimeout(() => els.coinsStat.classList.remove('coin-bump'), 400);
  }

  showCoinPopup();
  window.setTimeout(endRound, 1100);
}

function handleFail() {
  hideHelp();

  if (els.customer) els.customer.classList.add('customer-sad');
  if (els.feedback) {
    els.feedback.textContent = '😢 Müşteri Gitti';
    els.feedback.classList.remove('hidden', 'success');
    els.feedback.classList.add('fail');
  }

  state.score = 0;
  updateUI();
  window.setTimeout(endRound, 1100);
}

function checkOrder() {
  const { cup, size, milk, ingredients } = state.selections;
  const order = state.currentOrder;
  const effectiveMilk = getEffectiveMilk(milk, order);
  if (!order || !cup || !size || effectiveMilk === null || ingredients.length === 0) return false;

  return (
    cup === order.cup &&
    size === order.size &&
    effectiveMilk === order.milk &&
    ingredientsMatch(ingredients, order.requiredIngredients)
  );
}

function handleServe() {
  if (state.isProcessing) return;

  const { cup, size, milk, ingredients } = state.selections;
  const order = state.currentOrder;

  if (!cup || !size) {
    if (els.previewText) els.previewText.textContent = '⚠️ Bardak ve boyut seç!';
    return;
  }

  if (isMilkRequired(order) && milk === null) {
    if (els.previewText) els.previewText.textContent = '⚠️ Süt türü seç! (Süt\'e tıkla)';
    return;
  }

  if (ingredients.length === 0) {
    if (els.previewText) els.previewText.textContent = '⚠️ Menüden malzeme ekle!';
    return;
  }

  state.isProcessing = true;
  setServeButtonState(true, SERVE_WAIT_LABEL);
  hideHelp();
  updateHelpBtn();

  const correct = checkOrder();

  window.setTimeout(() => {
    if (correct) handleSuccess();
    else handleFail();
  }, 400);
}

function initOptions() {
  els.milkIngredientBtn?.addEventListener('click', () => {
    if (state.isProcessing) return;
    toggleMilkPicker();
    els.milkIngredientBtn.classList.remove('help-highlight');
  });

  document.querySelectorAll('.options[data-type="milk"] .option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.isProcessing) return;
      applyMilkSelection(btn.dataset.value);
      btn.classList.remove('help-highlight');
    });
  });

  document.querySelectorAll('.options').forEach(group => {
    const type = group.dataset.type;
    if (type === 'milk') return;

    group.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.isProcessing) return;

        if (type === 'ingredients') {
          if (btn.dataset.value === 'milk') return;

          const val = btn.dataset.value;
          const idx = state.selections.ingredients.indexOf(val);
          if (idx >= 0) {
            state.selections.ingredients.splice(idx, 1);
            btn.classList.remove('selected');
          } else {
            state.selections.ingredients.push(val);
            btn.classList.add('selected');
          }
          btn.classList.remove('help-highlight');
          updatePreview();
          return;
        }

        group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.selections[type] = btn.dataset.value;
        btn.classList.remove('help-highlight');
        updatePreview();
      });
    });
  });
}

function showWelcomeIfNeeded() {
  if (!els.welcomeModal || localStorage.getItem(WELCOME_KEY)) return;

  els.welcomeModal.classList.remove('hidden');
  els.startBtn?.addEventListener('click', () => {
    localStorage.setItem(WELCOME_KEY, 'true');
    els.welcomeModal.classList.add('hidden');
  }, { once: true });
}

function init() {
  loadHighScore();
  updateUI();
  initOptions();
  showWelcomeIfNeeded();

  els.serveBtn?.addEventListener('click', handleServe);
  els.helpBtn?.addEventListener('click', showHelp);
  els.closeHelpBtn?.addEventListener('click', hideHelp);

  spawnNewCustomer();
}

init();
