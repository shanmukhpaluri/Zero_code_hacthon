/**
 * ChefScale Engine - ZC_6D1F741C7A96_script.js
 * Pure JavaScript, Zero AI, Zero Network Dependencies
 */

(function () {
  'use strict';

  // Storage Keys
  const STORAGE_KEY_STATE = 'chefscale_saved_state_v2';
  const STORAGE_KEY_RECENTS = 'chefscale_recent_recipes_v2';

  // Curated Chef Recipe Database by Category
  const RECIPE_DATABASE = [
    {
      id: 'pasta-tuscan',
      category: 'Pasta & Italian',
      dishName: 'Creamy Tuscan Garlic Fettuccine',
      baseServings: 5,
      targetServings: 10,
      ingredients: [
        { name: 'Fresh Fettuccine Pasta', amount: 500, unit: 'g' },
        { name: 'Heavy Whipping Cream', amount: 350, unit: 'ml' },
        { name: 'Aged Parmigiano Reggiano', amount: 150, unit: 'g' },
      ],
    },
    {
      id: 'pasta-bolognese',
      category: 'Pasta & Italian',
      dishName: 'Classic Bolognese Tagliatelle',
      baseServings: 4,
      targetServings: 8,
      ingredients: [
        { name: 'Ground Beef & Pork Chuck', amount: 450, unit: 'g' },
        { name: 'Crushed San Marzano Tomatoes', amount: 400, unit: 'g' },
        { name: 'Egg Tagliatelle Pasta', amount: 400, unit: 'g' },
      ],
    },
    {
      id: 'risotto-porcini',
      category: 'Risotto & Grains',
      dishName: 'Artisan Porcini Mushroom Risotto',
      baseServings: 4,
      targetServings: 10,
      ingredients: [
        { name: 'Carnaroli or Arborio Rice', amount: 320, unit: 'g' },
        { name: 'Simmering Vegetable Broth', amount: 1200, unit: 'ml' },
        { name: 'Sliced Fresh Wild Mushrooms', amount: 250, unit: 'g' },
      ],
    },
    {
      id: 'risotto-saffron',
      category: 'Risotto & Grains',
      dishName: 'Golden Saffron Risotto alla Milanese',
      baseServings: 5,
      targetServings: 10,
      ingredients: [
        { name: 'Vialone Nano Rice', amount: 400, unit: 'g' },
        { name: 'Rich Beef Bone Stock', amount: 1400, unit: 'ml' },
        { name: 'Pure Saffron Threads', amount: 1.5, unit: 'g' },
      ],
    },
    {
      id: 'soup-onion',
      category: 'Soups & Broths',
      dishName: 'Velvety French Onion Soup',
      baseServings: 6,
      targetServings: 12,
      ingredients: [
        { name: 'Caramelized Yellow Onions', amount: 1200, unit: 'g' },
        { name: 'Rich Beef Stock', amount: 1500, unit: 'ml' },
        { name: 'Grated Gruyère Cheese', amount: 200, unit: 'g' },
      ],
    },
    {
      id: 'soup-bisque',
      category: 'Soups & Broths',
      dishName: 'Creamy Roasted Tomato Bisque',
      baseServings: 4,
      targetServings: 10,
      ingredients: [
        { name: 'Ripe Vine Tomatoes', amount: 900, unit: 'g' },
        { name: 'Heavy Cream', amount: 200, unit: 'ml' },
        { name: 'Fresh Sweet Basil', amount: 30, unit: 'g' },
      ],
    },
    {
      id: 'pastry-brulee',
      category: 'Pastry & Bakery',
      dishName: 'French Vanilla Crème Brûlée',
      baseServings: 6,
      targetServings: 12,
      ingredients: [
        { name: 'Large Egg Yolks', amount: 6, unit: 'items' },
        { name: 'Heavy Cream (36% fat)', amount: 500, unit: 'ml' },
        { name: 'Fine Caster Sugar', amount: 90, unit: 'g' },
      ],
    },
    {
      id: 'roast-chicken',
      category: 'Roasts & Mains',
      dishName: 'Rosemary Garlic Roast Chicken',
      baseServings: 5,
      targetServings: 10,
      ingredients: [
        { name: 'Whole Bone-in Chicken', amount: 1800, unit: 'g' },
        { name: 'Clarified Butter / Ghee', amount: 80, unit: 'g' },
        { name: 'Fresh Rosemary & Thyme', amount: 25, unit: 'g' },
      ],
    },
  ];

  // DOM Elements
  const form = document.getElementById('recipeScaleForm');
  const dishNameInput = document.getElementById('dishNameInput');
  const baseServingsInput = document.getElementById('baseServingsInput');
  const targetServingsInput = document.getElementById('targetServingsInput');
  
  const ing1Name = document.getElementById('ing1Name');
  const ing1Amount = document.getElementById('ing1Amount');
  const ing1Unit = document.getElementById('ing1Unit');

  const ing2Name = document.getElementById('ing2Name');
  const ing2Amount = document.getElementById('ing2Amount');
  const ing2Unit = document.getElementById('ing2Unit');

  const ing3Name = document.getElementById('ing3Name');
  const ing3Amount = document.getElementById('ing3Amount');
  const ing3Unit = document.getElementById('ing3Unit');

  const alertBanner = document.getElementById('alertBanner');
  const alertText = document.getElementById('alertText');
  const resultsCard = document.getElementById('resultsCard');
  const standbyCard = document.getElementById('standbyCard');

  const resultDishName = document.getElementById('resultDishName');
  const resultServingsText = document.getElementById('resultServingsText');
  const resultIngredientsList = document.getElementById('resultIngredientsList');

  const quickChefScenarioBtn = document.getElementById('quickChefScenarioBtn');
  const copyTicketBtn = document.getElementById('copyTicketBtn');
  const printTicketBtn = document.getElementById('printTicketBtn');
  const resetFormBtn = document.getElementById('resetFormBtn');

  // Top Bar Dropdown & Recents
  const recentRecipesBtn = document.getElementById('recentRecipesBtn');
  const recentDropdownMenu = document.getElementById('recentDropdownMenu');
  const recentDropdownList = document.getElementById('recentDropdownList');
  const clearRecentsBtn = document.getElementById('clearRecentsBtn');

  // Category Nav Filter & Catalog Grid
  const categoryPillsContainer = document.getElementById('categoryPillsContainer');
  const recipeCatalogGrid = document.getElementById('recipeCatalogGrid');

  let currentCategory = 'All';

  // Format numbers cleanly
  function formatAmount(num) {
    if (isNaN(num)) return '0';
    if (Number.isInteger(num)) return num.toString();
    const rounded = Math.round(num * 100) / 100;
    return rounded.toString();
  }

  // Hide validation alert
  function hideError() {
    alertBanner.classList.remove('active');
    alertText.textContent = '';
    baseServingsInput.classList.remove('error');
    targetServingsInput.classList.remove('error');
  }

  // Show validation alert & hide result (Rule #4)
  function showError(msg, field) {
    alertText.textContent = msg;
    alertBanner.classList.add('active');
    if (field === 'base') baseServingsInput.classList.add('error');
    if (field === 'target') targetServingsInput.classList.add('error');

    // STRICT REQUIREMENT 4: Show a message, and NO result, if either servings number is empty, zero or negative.
    resultsCard.classList.remove('active');
    standbyCard.classList.remove('hidden');
  }

  // Validate Servings numbers strictly
  function validateInputs(base, target) {
    if (base === '' || isNaN(base)) {
      showError("Recipe servings is missing. Servings cannot be empty, zero, or negative.", 'base');
      return false;
    }
    const numBase = Number(base);
    if (numBase <= 0) {
      showError(`Recipe servings (${numBase}) is invalid. Both servings numbers must be strictly greater than 0.`, 'base');
      return false;
    }

    if (target === '' || isNaN(target)) {
      showError("Servings wanted is missing. Servings cannot be empty, zero, or negative.", 'target');
      return false;
    }
    const numTarget = Number(target);
    if (numTarget <= 0) {
      showError(`Servings wanted (${numTarget}) is invalid. Both servings numbers must be strictly greater than 0.`, 'target');
      return false;
    }

    hideError();
    return true;
  }

  // Perform Rescaling & Render
  function performScaling(saveToRecents = true) {
    const dish = dishNameInput.value.trim() || "Chef's Handcrafted Recipe";
    const baseRaw = baseServingsInput.value.trim();
    const targetRaw = targetServingsInput.value.trim();

    if (!validateInputs(baseRaw, targetRaw)) {
      // Save state with hasCalculated = false
      saveCurrentState(false);
      return;
    }

    const base = Number(baseRaw);
    const target = Number(targetRaw);
    const multiplier = target / base;

    const ingArray = [
      {
        name: ing1Name.value.trim() || 'Ingredient 1',
        orig: parseFloat(ing1Amount.value) || 0,
        unit: ing1Unit.value.trim() || 'units',
      },
      {
        name: ing2Name.value.trim() || 'Ingredient 2',
        orig: parseFloat(ing2Amount.value) || 0,
        unit: ing2Unit.value.trim() || 'units',
      },
      {
        name: ing3Name.value.trim() || 'Ingredient 3',
        orig: parseFloat(ing3Amount.value) || 0,
        unit: ing3Unit.value.trim() || 'units',
      },
    ];

    // Compute: (original amount * servings wanted) / servings the recipe makes
    const computedResults = ingArray.map((ing) => {
      const calculated = (ing.orig * target) / base;
      const difference = calculated - ing.orig;
      return {
        ...ing,
        newAmount: calculated,
        difference: difference,
        formula: `(${ing.orig} × ${target}) ÷ ${base} = ${formatAmount(calculated)}`,
      };
    });

    // Render results
    resultDishName.textContent = dish;
    resultServingsText.textContent = `Scaled from ${base} to ${target} servings (${formatAmount(multiplier)}× ratio)`;

    resultIngredientsList.innerHTML = '';
    computedResults.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'scaled-ingredient-card';

      const diffMarkup = item.difference > 0
        ? `<span class="ing-diff-badge">+${formatAmount(item.difference)} ${item.unit} extra needed</span>`
        : '';

      card.innerHTML = `
        <div class="ing-name-wrap">
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <span class="ing-idx">${index + 1}</span>
            <span class="ing-res-title">${escapeHtml(item.name)}</span>
          </div>
          <span class="ing-res-formula">Formula: ${item.formula} ${escapeHtml(item.unit)}</span>
        </div>
        <div class="ing-amounts-wrap">
          <div class="ing-orig-badge">Original: ${item.orig} ${escapeHtml(item.unit)}</div>
          <div class="ing-new-badge">${formatAmount(item.newAmount)} <span style="font-size:0.85rem; font-family:var(--font-sans); color:var(--color-text-main); font-weight:600;">${escapeHtml(item.unit)}</span></div>
          ${diffMarkup}
        </div>
      `;
      resultIngredientsList.appendChild(card);
    });

    // Show result card, hide standby
    resultsCard.classList.add('active');
    standbyCard.classList.add('hidden');

    // Requirement 5: Save state to localStorage so reload still shows result
    saveCurrentState(true);

    // Save to Recent Recipes history
    if (saveToRecents) {
      addRecentRecipe({
        dishName: dish,
        baseServings: base,
        targetServings: target,
        ingredients: ingArray,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    }
  }

  // HTML sanitizer
  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  // Save current form state in localStorage
  function saveCurrentState(hasCalculated) {
    try {
      const state = {
        dishName: dishNameInput.value,
        baseServings: baseServingsInput.value,
        targetServings: targetServingsInput.value,
        ing1: { name: ing1Name.value, amount: ing1Amount.value, unit: ing1Unit.value },
        ing2: { name: ing2Name.value, amount: ing2Amount.value, unit: ing2Unit.value },
        ing3: { name: ing3Name.value, amount: ing3Amount.value, unit: ing3Unit.value },
        hasCalculated: hasCalculated,
      };
      localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(state));
    } catch {
      // Storage quota or disabled
    }
  }

  // Restore state from localStorage (Requirement 5)
  function restoreSavedState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STATE);
      if (saved) {
        const state = JSON.parse(saved);
        if (state.dishName !== undefined) dishNameInput.value = state.dishName;
        if (state.baseServings !== undefined) baseServingsInput.value = state.baseServings;
        if (state.targetServings !== undefined) targetServingsInput.value = state.targetServings;

        if (state.ing1) {
          ing1Name.value = state.ing1.name || '';
          ing1Amount.value = state.ing1.amount || '';
          ing1Unit.value = state.ing1.unit || 'g';
        }
        if (state.ing2) {
          ing2Name.value = state.ing2.name || '';
          ing2Amount.value = state.ing2.amount || '';
          ing2Unit.value = state.ing2.unit || 'ml';
        }
        if (state.ing3) {
          ing3Name.value = state.ing3.name || '';
          ing3Amount.value = state.ing3.amount || '';
          ing3Unit.value = state.ing3.unit || 'g';
        }

        if (state.hasCalculated) {
          // Perform scaling immediately without adding redundant recent entry
          performScaling(false);
          return;
        }
      } else {
        // First visit: load the chef's 5 to 10 recipe!
        loadPreset(RECIPE_DATABASE[0]);
      }
    } catch {
      loadPreset(RECIPE_DATABASE[0]);
    }
  }

  // Load a recipe into form
  function loadPreset(recipe) {
    dishNameInput.value = recipe.dishName;
    baseServingsInput.value = recipe.baseServings;
    targetServingsInput.value = recipe.targetServings;

    if (recipe.ingredients[0]) {
      ing1Name.value = recipe.ingredients[0].name;
      ing1Amount.value = recipe.ingredients[0].amount;
      ing1Unit.value = recipe.ingredients[0].unit;
    }
    if (recipe.ingredients[1]) {
      ing2Name.value = recipe.ingredients[1].name;
      ing2Amount.value = recipe.ingredients[1].amount;
      ing2Unit.value = recipe.ingredients[1].unit;
    }
    if (recipe.ingredients[2]) {
      ing3Name.value = recipe.ingredients[2].name;
      ing3Amount.value = recipe.ingredients[2].amount;
      ing3Unit.value = recipe.ingredients[2].unit;
    }

    performScaling(true);
  }

  // Recent Recipes Management
  function getRecentRecipes() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_RECENTS);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  function addRecentRecipe(item) {
    try {
      let recents = getRecentRecipes();
      // Remove duplicates by dishName
      recents = recents.filter((r) => r.dishName.toLowerCase() !== item.dishName.toLowerCase());
      recents.unshift(item);
      if (recents.length > 8) recents.pop();
      localStorage.setItem(STORAGE_KEY_RECENTS, JSON.stringify(recents));
      renderRecentDropdown();
    } catch {
      // Storage unavailable
    }
  }

  function renderRecentDropdown() {
    const recents = getRecentRecipes();
    if (!recents.length) {
      recentDropdownList.innerHTML = `<div class="dropdown-empty">No recent recipes searched yet.<br>Scale any recipe to see history here.</div>`;
      return;
    }

    recentDropdownList.innerHTML = '';
    recents.forEach((item) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dropdown-item-btn';
      btn.innerHTML = `
        <span class="dropdown-item-title">${escapeHtml(item.dishName)}</span>
        <span class="dropdown-item-meta">${item.baseServings} &rarr; ${item.targetServings} servings &bull; ${item.time}</span>
      `;
      btn.addEventListener('click', () => {
        dishNameInput.value = item.dishName;
        baseServingsInput.value = item.baseServings;
        targetServingsInput.value = item.targetServings;
        if (item.ingredients[0]) {
          ing1Name.value = item.ingredients[0].name;
          ing1Amount.value = item.ingredients[0].orig || item.ingredients[0].amount;
          ing1Unit.value = item.ingredients[0].unit;
        }
        if (item.ingredients[1]) {
          ing2Name.value = item.ingredients[1].name;
          ing2Amount.value = item.ingredients[1].orig || item.ingredients[1].amount;
          ing2Unit.value = item.ingredients[1].unit;
        }
        if (item.ingredients[2]) {
          ing3Name.value = item.ingredients[2].name;
          ing3Amount.value = item.ingredients[2].orig || item.ingredients[2].amount;
          ing3Unit.value = item.ingredients[2].unit;
        }
        recentDropdownMenu.classList.remove('show');
        performScaling(false);
      });
      li.appendChild(btn);
      recentDropdownList.appendChild(li);
    });
  }

  // Recipe Catalog & Category Filtering
  function renderCategories() {
    const categories = ['All', 'Pasta & Italian', 'Risotto & Grains', 'Soups & Broths', 'Pastry & Bakery', 'Roasts & Mains'];
    categoryPillsContainer.innerHTML = '';
    categories.forEach((cat) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `category-pill ${cat === currentCategory ? 'active' : ''}`;
      pill.textContent = cat;
      pill.addEventListener('click', () => {
        currentCategory = cat;
        renderCategories();
        renderCatalog();
      });
      categoryPillsContainer.appendChild(pill);
    });
  }

  function renderCatalog() {
    recipeCatalogGrid.innerHTML = '';
    const filtered = currentCategory === 'All'
      ? RECIPE_DATABASE
      : RECIPE_DATABASE.filter((r) => r.category === currentCategory);

    filtered.forEach((recipe) => {
      const card = document.createElement('div');
      card.className = 'recipe-catalog-card';
      card.innerHTML = `
        <span class="recipe-card-type">${escapeHtml(recipe.category)}</span>
        <span class="recipe-card-name">${escapeHtml(recipe.dishName)}</span>
        <span class="recipe-card-servings">Default recipe: ${recipe.baseServings} portions &bull; 3 core ingredients</span>
      `;
      card.addEventListener('click', () => {
        loadPreset(recipe);
        // Scroll to form smoothly
        form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
      recipeCatalogGrid.appendChild(card);
    });
  }

  // Setup Event Listeners
  function initEvents() {
    // Form submit
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      performScaling(true);
    });

    // Clear validation on input
    [baseServingsInput, targetServingsInput].forEach((inp) => {
      inp.addEventListener('input', () => {
        hideError();
      });
    });

    // Chef 5 -> 10 quick scenario button
    quickChefScenarioBtn.addEventListener('click', () => {
      loadPreset(RECIPE_DATABASE[0]);
    });

    // Quick multiplier buttons (10, 15, 20, etc.)
    document.querySelectorAll('.target-badge-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetVal = btn.getAttribute('data-target');
        if (targetVal) {
          targetServingsInput.value = targetVal;
          hideError();
        }
      });
    });

    // Reset Form button
    resetFormBtn.addEventListener('click', () => {
      dishNameInput.value = '';
      baseServingsInput.value = '';
      targetServingsInput.value = '';
      ing1Name.value = ''; ing1Amount.value = ''; ing1Unit.value = 'g';
      ing2Name.value = ''; ing2Amount.value = ''; ing2Unit.value = 'ml';
      ing3Name.value = ''; ing3Amount.value = ''; ing3Unit.value = 'g';
      hideError();
      resultsCard.classList.remove('active');
      standbyCard.classList.remove('hidden');
      try {
        localStorage.removeItem(STORAGE_KEY_STATE);
      } catch {}
    });

    // Recent recipes dropdown toggle
    recentRecipesBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      recentDropdownMenu.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
      if (!recentDropdownMenu.contains(e.target) && e.target !== recentRecipesBtn) {
        recentDropdownMenu.classList.remove('show');
      }
    });

    clearRecentsBtn.addEventListener('click', () => {
      try {
        localStorage.removeItem(STORAGE_KEY_RECENTS);
        renderRecentDropdown();
      } catch {}
    });

    // Copy Ticket
    copyTicketBtn.addEventListener('click', () => {
      const dish = resultDishName.textContent;
      const servings = resultServingsText.textContent;
      const items = Array.from(resultIngredientsList.querySelectorAll('.scaled-ingredient-card'))
        .map((el) => {
          const name = el.querySelector('.ing-res-title').textContent;
          const formula = el.querySelector('.ing-res-formula').textContent;
          const newAmt = el.querySelector('.ing-new-badge').textContent.trim();
          return `- ${name}: ${newAmt} (${formula})`;
        })
        .join('\n');

      const ticketText = `CHEF TICKET: ${dish}\n${servings}\n\nRESCALED INGREDIENTS:\n${items}\n\nGenerated by ChefScale`;

      if (navigator.clipboard) {
        navigator.clipboard.writeText(ticketText).then(() => {
          const originalText = copyTicketBtn.textContent;
          copyTicketBtn.textContent = 'Copied to Clipboard!';
          setTimeout(() => {
            copyTicketBtn.textContent = originalText;
          }, 2000);
        });
      }
    });

    // Print Ticket
    printTicketBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    initEvents();
    renderCategories();
    renderCatalog();
    renderRecentDropdown();
    restoreSavedState();
  });
})();
