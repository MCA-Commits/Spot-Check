// Spot Check — Home Page Application Logic
// Handles Perundurai restaurant directory, active restaurant showcase,
// interactive menu card (with explicit Not Available notifications),
// seating overview + total seats, and navigation to Login when selected.

const LOGIN_ROUTE = 'login.html';

const ZONE_COLORS = {
  window: '#74c69d',
  family: '#f4a261',
  outdoor: '#90be6d',
  couple: '#e76f51',
  private: '#e9c46a'
};

const SEATING_ICONS = {
  window: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="3" y1="12" x2="21" y2="12"/></svg>`,
  family: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  outdoor: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 14c.6-2.5-.3-5.2-2.5-6.6A5 5 0 0 0 5 10c0 2.1 1.3 4 3.2 4.7"/><path d="M12 14v7"/><path d="M7 21h10"/><circle cx="19" cy="5" r="2"/></svg>`,
  couple: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
};

const state = {
  activeRestaurantId: PERUNDURAI_RESTAURANTS[0].id,
  selectedCategory: 'All',
  searchQuery: '',
  activePhotoIndex: 0,
  activeMenuCategory: 'All',
  vegOnly: false,
  selectedDishesByRestaurant: {},
  suggestedAlternativeName: null,
  toastTimer: null
};

const el = {
  totalRestaurantsCount: document.getElementById('totalRestaurantsCount'),
  totalTownSeatsCount: document.getElementById('totalTownSeatsCount'),
  heroExploreBtn: document.getElementById('heroExploreBtn'),
  heroFeaturedImg: document.getElementById('heroFeaturedImg'),
  heroFeaturedCategory: document.getElementById('heroFeaturedCategory'),
  heroFeaturedArea: document.getElementById('heroFeaturedArea'),
  heroFeaturedRating: document.getElementById('heroFeaturedRating'),
  heroFeaturedName: document.getElementById('heroFeaturedName'),
  heroFeaturedTagline: document.getElementById('heroFeaturedTagline'),
  heroFeaturedSeats: document.getElementById('heroFeaturedSeats'),
  heroFeaturedZones: document.getElementById('heroFeaturedZones'),
  heroFeaturedPrice: document.getElementById('heroFeaturedPrice'),
  restaurantSearch: document.getElementById('restaurantSearch'),
  categoryFilters: document.getElementById('categoryFilters'),
  directoryResultCount: document.getElementById('directoryResultCount'),
  restaurantGrid: document.getElementById('restaurantGrid'),
  activeCategoryBadge: document.getElementById('activeCategoryBadge'),
  activeDietBadge: document.getElementById('activeDietBadge'),
  activeTotalSeatsBadge: document.getElementById('activeTotalSeatsBadge'),
  activeRestaurantName: document.getElementById('activeRestaurantName'),
  activeRestaurantTagline: document.getElementById('activeRestaurantTagline'),
  activeRestaurantIntro: document.getElementById('activeRestaurantIntro'),
  activeAddress: document.getElementById('activeAddress'),
  activeTimings: document.getElementById('activeTimings'),
  activeRatingText: document.getElementById('activeRatingText'),
  activePriceForTwo: document.getElementById('activePriceForTwo'),
  galleryMainImg: document.getElementById('galleryMainImg'),
  galleryCaption: document.getElementById('galleryCaption'),
  galleryThumbs: document.getElementById('galleryThumbs'),
  highlightsList: document.getElementById('highlightsList'),
  menuHeading: document.getElementById('menuHeading'),
  vegOnlyToggle: document.getElementById('vegOnlyToggle'),
  unavailableBanner: document.getElementById('unavailableBanner'),
  unavailableTitle: document.getElementById('unavailableTitle'),
  unavailableMessage: document.getElementById('unavailableMessage'),
  suggestAltBtn: document.getElementById('suggestAltBtn'),
  dismissAlertBtn: document.getElementById('dismissAlertBtn'),
  menuCategoryTabs: document.getElementById('menuCategoryTabs'),
  menuGrid: document.getElementById('menuGrid'),
  selectedDishesCount: document.getElementById('selectedDishesCount'),
  selectedDishesNames: document.getElementById('selectedDishesNames'),
  seatingHeading: document.getElementById('seatingHeading'),
  totalSeatsNumber: document.getElementById('totalSeatsNumber'),
  totalSeatsSubtext: document.getElementById('totalSeatsSubtext'),
  capacityBar: document.getElementById('capacityBar'),
  capacityLegend: document.getElementById('capacityLegend'),
  seatingGrid: document.getElementById('seatingGrid'),
  openLightboxBtn: document.getElementById('openLightboxBtn'),
  photoLightbox: document.getElementById('photoLightbox'),
  closeLightboxBtn: document.getElementById('closeLightboxBtn'),
  lightboxImg: document.getElementById('lightboxImg'),
  lightboxCaption: document.getElementById('lightboxCaption'),
  headerLoginBtn: document.getElementById('headerLoginBtn'),
  loginHandoffModal: document.getElementById('loginHandoffModal'),
  closeLoginHandoffBtn: document.getElementById('closeLoginHandoffBtn'),
  backToHomeBtn: document.getElementById('backToHomeBtn'),
  loginTargetUrl: document.getElementById('loginTargetUrl'),
  handoffSummary: document.getElementById('handoffSummary'),
  toast: document.getElementById('toast')
};

function getActiveRestaurant() {
  return (
    PERUNDURAI_RESTAURANTS.find((r) => r.id === state.activeRestaurantId) ||
    PERUNDURAI_RESTAURANTS[0]
  );
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message, isError = false) {
  if (state.toastTimer) clearTimeout(state.toastTimer);
  el.toast.textContent = message;
  el.toast.classList.toggle('error', isError);
  el.toast.classList.remove('hidden');
  state.toastTimer = setTimeout(() => {
    el.toast.classList.add('hidden');
  }, 3600);
}

// ---------- Hero & Directory Rendering ----------

function renderTownMetrics() {
  const totalRestaurants = PERUNDURAI_RESTAURANTS.length;
  const totalSeats = PERUNDURAI_RESTAURANTS.reduce((sum, r) => sum + r.totalSeats, 0);
  el.totalRestaurantsCount.textContent = totalRestaurants;
  el.totalTownSeatsCount.textContent = totalSeats.toLocaleString('en-IN');
  if (el.heroExploreBtn) {
    el.heroExploreBtn.textContent = `Explore All ${totalRestaurants} Restaurants`;
  }
}

function renderCategoryFilters() {
  const categories = ['All', ...new Set(PERUNDURAI_RESTAURANTS.map((r) => r.category))];
  el.categoryFilters.innerHTML = categories
    .map((cat) => {
      const count =
        cat === 'All'
          ? PERUNDURAI_RESTAURANTS.length
          : PERUNDURAI_RESTAURANTS.filter((r) => r.category === cat).length;
      const activeClass = state.selectedCategory === cat ? 'active' : '';
      return `<button type="button" class="filter-chip ${activeClass}" data-category="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
    })
    .join('');
}

function getFilteredRestaurants() {
  const query = state.searchQuery.trim().toLowerCase();
  return PERUNDURAI_RESTAURANTS.filter((r) => {
    const matchesCat = state.selectedCategory === 'All' || r.category === state.selectedCategory;
    if (!matchesCat) return false;
    if (!query) return true;
    const inBasic =
      r.name.toLowerCase().includes(query) ||
      r.area.toLowerCase().includes(query) ||
      r.category.toLowerCase().includes(query) ||
      r.tagline.toLowerCase().includes(query);
    const inMenu = r.menu.some((item) => item.name.toLowerCase().includes(query));
    return inBasic || inMenu;
  });
}

function renderDirectory() {
  const list = getFilteredRestaurants();
  el.directoryResultCount.textContent = `Showing ${list.length} of ${PERUNDURAI_RESTAURANTS.length} restaurants in Perundurai`;

  if (list.length === 0) {
    el.restaurantGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 36px; background: var(--bg); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        <strong>No restaurants matched "${escapeHtml(state.searchQuery)}"</strong>
        <p style="margin: 6px 0 0; color: var(--ink-muted);">Try searching for "NH 544", "Biryani", "Seenapuram", "Pure Veg", or "KEC".</p>
      </div>
    `;
    return;
  }

  el.restaurantGrid.innerHTML = list
    .map((r) => {
      const isSelected = r.id === state.activeRestaurantId;
      const isPureVeg = r.dietType === 'Pure Veg';
      return `
        <article class="rest-card ${isSelected ? 'is-selected' : ''}" data-rest-id="${escapeHtml(r.id)}" tabindex="0" role="button" aria-pressed="${isSelected}">
          <div class="rest-card-img">
            <img src="${escapeHtml(r.photos[0].src)}" alt="${escapeHtml(r.name)}" loading="lazy" />
            <span class="rest-card-diet ${isPureVeg ? 'veg' : ''}">${escapeHtml(r.dietType)}</span>
          </div>
          <div class="rest-card-body">
            <div class="rest-card-meta">
              <span>${escapeHtml(r.area)}</span>
              <span>&#9733; ${r.rating}</span>
            </div>
            <h3>${escapeHtml(r.name)}</h3>
            <p>${escapeHtml(r.tagline)}</p>
            <div class="rest-card-footer">
              <span class="seats-chip">${r.totalSeats} Total Seats &bull; ${r.seatingTypes.length} Zones</span>
              <span class="select-link">${isSelected ? 'Viewing Now' : 'View Details &rarr;'}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// ---------- Active Restaurant Showcase (Hero card, Intro, Photos, Highlights) ----------

function renderHeroFeatured(rest) {
  el.heroFeaturedImg.src = rest.photos[0].src;
  el.heroFeaturedImg.alt = rest.name;
  el.heroFeaturedCategory.textContent = rest.category;
  el.heroFeaturedArea.textContent = rest.area;
  el.heroFeaturedRating.textContent = `★ ${rest.rating}`;
  el.heroFeaturedName.textContent = rest.name;
  el.heroFeaturedTagline.textContent = rest.tagline;
  el.heroFeaturedSeats.textContent = rest.totalSeats;
  el.heroFeaturedZones.textContent = rest.seatingTypes.length;
  el.heroFeaturedPrice.textContent = `${rest.priceForTwo} for two`;
}

function renderGallery(rest) {
  const safeIndex = Math.min(state.activePhotoIndex, rest.photos.length - 1);
  state.activePhotoIndex = Math.max(0, safeIndex);
  const currentPhoto = rest.photos[state.activePhotoIndex];

  el.galleryMainImg.src = currentPhoto.src;
  el.galleryMainImg.alt = `${rest.name} — ${currentPhoto.caption}`;
  el.galleryCaption.textContent = currentPhoto.caption;

  el.galleryThumbs.innerHTML = rest.photos
    .map(
      (photo, idx) => `
      <button type="button" class="thumb-btn ${idx === state.activePhotoIndex ? 'active' : ''}" data-photo-idx="${idx}" aria-label="View photo ${idx + 1}">
        <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.caption)}" />
      </button>
    `
    )
    .join('');
}

function renderShowcase(rest) {
  el.activeCategoryBadge.textContent = rest.category;
  el.activeDietBadge.textContent = rest.dietType;
  el.activeTotalSeatsBadge.textContent = `${rest.totalSeats} Total Seats`;
  el.activeRestaurantName.textContent = rest.name;
  el.activeRestaurantTagline.textContent = rest.tagline;
  el.activeRestaurantIntro.textContent = rest.introduction;
  el.activeAddress.textContent = rest.address;
  el.activeTimings.textContent = rest.timings;
  el.activeRatingText.textContent = `★ ${rest.rating} (${rest.reviewCount.toLocaleString('en-IN')} reviews)`;
  el.activePriceForTwo.textContent = `${rest.priceForTwo} approx. for two`;

  renderGallery(rest);

  el.highlightsList.innerHTML = rest.highlights
    .map(
      (h) => `
      <li class="highlight-item">
        <span class="highlight-check" aria-hidden="true">&#10003;</span>
        <span>${escapeHtml(h)}</span>
      </li>
    `
    )
    .join('');
}

// ---------- Interactive Menu Card ----------

function getSelectedDishIds(restId) {
  if (!state.selectedDishesByRestaurant[restId]) {
    state.selectedDishesByRestaurant[restId] = new Set();
  }
  return state.selectedDishesByRestaurant[restId];
}

function hideUnavailableAlert() {
  el.unavailableBanner.classList.add('hidden');
  state.suggestedAlternativeName = null;
}

function showUnavailableAlert(rest, item) {
  el.unavailableTitle.textContent = `${item.name} is NOT available`;
  const reason = item.unavailableReason || 'This dish is currently unavailable at this time.';
  const altHint = item.alternativeDish ? ` Recommended available option: ${item.alternativeDish}.` : '';
  el.unavailableMessage.textContent = `At ${rest.name}: ${reason}${altHint}`;

  if (item.alternativeDish) {
    state.suggestedAlternativeName = item.alternativeDish;
    el.suggestAltBtn.textContent = `Choose ${item.alternativeDish}`;
    el.suggestAltBtn.classList.remove('hidden');
  } else {
    state.suggestedAlternativeName = null;
    el.suggestAltBtn.classList.add('hidden');
  }

  el.unavailableBanner.classList.remove('hidden');
  el.unavailableBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  showToast(`Not Available: "${item.name}" is currently unavailable.`, true);
}

function renderMenuCard(rest) {
  el.menuHeading.textContent = `Menu Card — ${rest.name}`;
  const categories = ['All', ...new Set(rest.menu.map((item) => item.category))];
  if (!categories.includes(state.activeMenuCategory)) {
    state.activeMenuCategory = 'All';
  }

  el.menuCategoryTabs.innerHTML = categories
    .map(
      (cat) => `
      <button type="button" class="filter-chip ${state.activeMenuCategory === cat ? 'active' : ''}" data-menu-cat="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>
    `
    )
    .join('');

  const filteredItems = rest.menu.filter((item) => {
    const matchCat = state.activeMenuCategory === 'All' || item.category === state.activeMenuCategory;
    const matchVeg = !state.vegOnly || item.isVeg;
    return matchCat && matchVeg;
  });

  const pickedSet = getSelectedDishIds(rest.id);

  if (filteredItems.length === 0) {
    el.menuGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 28px; background: var(--bg); border-radius: var(--radius-md); border: 1px dashed var(--border);">
        No dishes match this filter. Try turning off "Veg Only" or switching to "All".
      </div>
    `;
  } else {
    el.menuGrid.innerHTML = filteredItems
      .map((item) => {
        const isPicked = pickedSet.has(item.id);
        const availClass = item.isAvailable ? 'yes' : 'no';
        const cardStateClass = !item.isAvailable ? 'is-unavailable' : isPicked ? 'is-picked' : '';
        const actionLabel = !item.isAvailable
          ? 'Not Available'
          : isPicked
          ? 'Selected ✓'
          : 'Choose Dish';

        return `
          <article class="menu-item-card ${cardStateClass}" data-dish-id="${escapeHtml(item.id)}" tabindex="0" role="button">
            <div>
              <div class="menu-item-head">
                <span class="diet-dot ${item.isVeg ? '' : 'nonveg'}" title="${item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}"></span>
                <span class="menu-item-title">${escapeHtml(item.name)}</span>
                ${item.badge ? `<span class="chef-tag">${escapeHtml(item.badge)}</span>` : ''}
                <span class="avail-tag ${availClass}">${item.isAvailable ? 'Available' : 'Not Available'}</span>
              </div>
              <p class="menu-item-desc">${escapeHtml(item.description)}</p>
              <span class="menu-item-cat">${escapeHtml(item.category)}</span>
            </div>
            <div class="menu-item-right">
              <span class="menu-price">₹${item.price}</span>
              <button type="button" class="menu-action-btn">${actionLabel}</button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Update shortlisted dishes tray
  const pickedItems = rest.menu.filter((m) => pickedSet.has(m.id));
  el.selectedDishesCount.textContent = `${pickedItems.length} ${pickedItems.length === 1 ? 'dish' : 'dishes'} shortlisted at ${rest.name}`;
  el.selectedDishesNames.textContent =
    pickedItems.length > 0
      ? pickedItems.map((m) => `${m.name} (₹${m.price})`).join(' • ')
      : 'Tap any available dish above to shortlist it for your visit.';
}

function handleDishSelection(dishId) {
  const rest = getActiveRestaurant();
  const item = rest.menu.find((m) => m.id === dishId);
  if (!item) return;

  if (!item.isAvailable) {
    showUnavailableAlert(rest, item);
    return;
  }

  hideUnavailableAlert();
  const pickedSet = getSelectedDishIds(rest.id);
  if (pickedSet.has(item.id)) {
    pickedSet.delete(item.id);
    showToast(`Removed "${item.name}" from your shortlist.`);
  } else {
    pickedSet.add(item.id);
    showToast(`Added "${item.name}" to your shortlist.`);
  }
  renderMenuCard(rest);
}

// ---------- Seating Overview & Total Seats + Navigate to Login ----------

function renderSeatingOverview(rest) {
  el.seatingHeading.textContent = `Seating Types & Total Seats — ${rest.name}`;
  el.totalSeatsNumber.textContent = rest.totalSeats;
  el.totalSeatsSubtext.textContent = `Distributed across ${rest.seatingTypes.length} seating environments (${rest.seatingTypes.map((s) => s.type).join(', ')})`;

  // Capacity stacked bar & legend
  el.capacityBar.innerHTML = rest.seatingTypes
    .map((zone) => {
      const pct = ((zone.seats / rest.totalSeats) * 100).toFixed(1);
      const color = ZONE_COLORS[zone.id] || '#74c69d';
      return `<div class="cap-segment" style="width: ${pct}%; background: ${color};" title="${escapeHtml(zone.label)}: ${zone.seats} seats (${pct}%)"></div>`;
    })
    .join('');

  el.capacityLegend.innerHTML = rest.seatingTypes
    .map((zone) => {
      const color = ZONE_COLORS[zone.id] || '#74c69d';
      return `
        <span class="legend-item">
          <span class="legend-swatch" style="background: ${color};"></span>
          <span>${escapeHtml(zone.type)}: <strong>${zone.seats} seats</strong></span>
        </span>
      `;
    })
    .join('');

  // Seating Type Cards
  el.seatingGrid.innerHTML = rest.seatingTypes
    .map((zone) => {
      const iconSvg = SEATING_ICONS[zone.id] || SEATING_ICONS.family;
      return `
        <article class="seating-card" data-seating-id="${escapeHtml(zone.id)}" tabindex="0" role="button" aria-label="Select ${escapeHtml(zone.label)} and navigate to Login">
          <div class="seating-card-top">
            <div class="seating-icon-box">${iconSvg}</div>
            <span class="seating-type-pill">${escapeHtml(zone.type)} Seating</span>
          </div>
          <h3>${escapeHtml(zone.label)}</h3>
          <p>${escapeHtml(zone.description)}</p>
          <div class="seating-stats">
            <div>
              <strong>${zone.seats}</strong>
              <span>Seats</span>
            </div>
            <div>
              <strong>${zone.tables}</strong>
              <span>Tables</span>
            </div>
            <div>
              <strong>${zone.availableTables}</strong>
              <span>Open Now</span>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-full btn-sm">
            Select &amp; Go to Login &rarr;
          </button>
        </article>
      `;
    })
    .join('');
}

function navigateToLogin(rest, seatingZone) {
  const pickedSet = getSelectedDishIds(rest.id);
  const pickedDishes = rest.menu.filter((m) => pickedSet.has(m.id)).map((m) => m.name);

  const params = new URLSearchParams({
    restaurant: rest.id
  });
  if (seatingZone) {
    params.set('seating', seatingZone.id);
  }

  const targetUrl = `${LOGIN_ROUTE}?${params.toString()}`;

  // Persist booking intent for the Login module
  try {
    sessionStorage.setItem(
      'spotCheckBookingDraft',
      JSON.stringify({
        restaurantId: rest.id,
        restaurantName: rest.name,
        totalSeats: rest.totalSeats,
        seatingType: seatingZone ? seatingZone.type : null,
        seatingLabel: seatingZone ? seatingZone.label : 'Any Available Seating',
        shortlistedDishes: pickedDishes
      })
    );
  } catch (_) {
    // Ignore storage quota errors in private browsing
  }

  // Update URL hash so navigation state is reflected without leaving the Home Page build
  window.location.hash = `#${targetUrl}`;

  el.loginTargetUrl.textContent = targetUrl;
  el.handoffSummary.innerHTML = `
    <div class="summary-row"><span>Restaurant</span><strong>${escapeHtml(rest.name)}</strong></div>
    <div class="summary-row"><span>Total Capacity</span><strong>${rest.totalSeats} Total Seats</strong></div>
    <div class="summary-row"><span>Selected Seating</span><strong>${escapeHtml(seatingZone ? `${seatingZone.label} (${seatingZone.seats} seats)` : 'Select during Login')}</strong></div>
    <div class="summary-row"><span>Shortlisted Dishes</span><strong>${pickedDishes.length > 0 ? escapeHtml(pickedDishes.join(', ')) : 'None selected'}</strong></div>
  `;

  el.loginHandoffModal.classList.remove('hidden');
}

function closeLoginHandoff() {
  el.loginHandoffModal.classList.add('hidden');
  if (window.location.hash.startsWith('#/login')) {
    history.replaceState(null, '', '#seating-overview');
  }
}

// ---------- Active Restaurant Switcher ----------

function selectRestaurant(restId, shouldScroll = false) {
  state.activeRestaurantId = restId;
  state.activePhotoIndex = 0;
  state.activeMenuCategory = 'All';
  hideUnavailableAlert();

  const rest = getActiveRestaurant();
  renderDirectory();
  renderHeroFeatured(rest);
  renderShowcase(rest);
  renderMenuCard(rest);
  renderSeatingOverview(rest);

  if (shouldScroll) {
    document.getElementById('showcase').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ---------- Event Listeners ----------

function bindEvents() {
  el.categoryFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    state.selectedCategory = btn.dataset.category;
    renderCategoryFilters();
    renderDirectory();
  });

  el.restaurantSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderDirectory();
  });

  el.restaurantGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-rest-id]');
    if (!card) return;
    selectRestaurant(card.dataset.restId, true);
  });

  el.restaurantGrid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('[data-rest-id]');
    if (!card) return;
    e.preventDefault();
    selectRestaurant(card.dataset.restId, true);
  });

  el.galleryThumbs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-photo-idx]');
    if (!btn) return;
    state.activePhotoIndex = Number(btn.dataset.photoIdx);
    renderGallery(getActiveRestaurant());
  });

  el.openLightboxBtn.addEventListener('click', () => {
    const rest = getActiveRestaurant();
    const photo = rest.photos[state.activePhotoIndex];
    el.lightboxImg.src = photo.src;
    el.lightboxImg.alt = photo.caption;
    el.lightboxCaption.textContent = `${rest.name} — ${photo.caption}`;
    el.photoLightbox.classList.remove('hidden');
  });

  el.closeLightboxBtn.addEventListener('click', () => {
    el.photoLightbox.classList.add('hidden');
  });

  el.photoLightbox.addEventListener('click', (e) => {
    if (e.target === el.photoLightbox) {
      el.photoLightbox.classList.add('hidden');
    }
  });

  el.menuCategoryTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-menu-cat]');
    if (!btn) return;
    state.activeMenuCategory = btn.dataset.menuCat;
    renderMenuCard(getActiveRestaurant());
  });

  el.vegOnlyToggle.addEventListener('change', (e) => {
    state.vegOnly = e.target.checked;
    renderMenuCard(getActiveRestaurant());
  });

  el.menuGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-dish-id]');
    if (!card) return;
    handleDishSelection(card.dataset.dishId);
  });

  el.menuGrid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('[data-dish-id]');
    if (!card) return;
    e.preventDefault();
    handleDishSelection(card.dataset.dishId);
  });

  el.dismissAlertBtn.addEventListener('click', hideUnavailableAlert);

  el.suggestAltBtn.addEventListener('click', () => {
    if (!state.suggestedAlternativeName) return;
    const rest = getActiveRestaurant();
    const alt = rest.menu.find((m) => m.name === state.suggestedAlternativeName && m.isAvailable);
    if (alt) {
      state.activeMenuCategory = 'All';
      state.vegOnly = false;
      el.vegOnlyToggle.checked = false;
      handleDishSelection(alt.id);
    }
  });

  el.seatingGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-seating-id]');
    if (!card) return;
    const rest = getActiveRestaurant();
    const zone = rest.seatingTypes.find((z) => z.id === card.dataset.seatingId);
    if (zone) navigateToLogin(rest, zone);
  });

  el.seatingGrid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('[data-seating-id]');
    if (!card) return;
    e.preventDefault();
    const rest = getActiveRestaurant();
    const zone = rest.seatingTypes.find((z) => z.id === card.dataset.seatingId);
    if (zone) navigateToLogin(rest, zone);
  });

  el.headerLoginBtn.addEventListener('click', () => {
    navigateToLogin(getActiveRestaurant(), null);
  });

  el.closeLoginHandoffBtn.addEventListener('click', closeLoginHandoff);
  el.backToHomeBtn.addEventListener('click', closeLoginHandoff);
  el.loginHandoffModal.addEventListener('click', (e) => {
    if (e.target === el.loginHandoffModal) closeLoginHandoff();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      el.photoLightbox.classList.add('hidden');
      closeLoginHandoff();
    }
  });
}

// ---------- Initialize Home Page ----------

function init() {
  renderTownMetrics();
  renderCategoryFilters();
  selectRestaurant(state.activeRestaurantId, false);
  bindEvents();
}

init();
