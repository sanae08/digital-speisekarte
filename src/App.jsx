import React, { useState, useRef, useEffect } from 'react';
import { QrCode, Globe, Search, Filter, ArrowLeft, X } from 'lucide-react';

const CompleteGuestFlow = () => {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [language, setLanguage] = useState('de');
  const [searchTerm, setSearchTerm] = useState('');
  const [dietType, setDietType] = useState('all');
  const [glutenFreeOnly, setGlutenFreeOnly] = useState(false);
  const [lactoseFreeOnly, setLactoseFreeOnly] = useState(false);
  const [nutFreeOnly, setNutFreeOnly] = useState(false);
  const [shellfishFreeOnly, setShellfishFreeOnly] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(20);
  
  // Active filters for results
  const [activeSearch, setActiveSearch] = useState('');
  const [activeDietType, setActiveDietType] = useState('all');
  const [activeGlutenFree, setActiveGlutenFree] = useState(false);
  const [activeLactoseFree, setActiveLactoseFree] = useState(false);
  const [activeNutFree, setActiveNutFree] = useState(false);
  const [activeShellfishFree, setActiveShellfishFree] = useState(false);
  const [activeMinPrice, setActiveMinPrice] = useState(0);
  const [activeMaxPrice, setActiveMaxPrice] = useState(20);

  // Ref for search input to maintain focus
  const searchInputRef = useRef(null);

  const dishes = [
    {
      id: 1,
      name: 'Margherita Pizza',
      nameEn: 'Margherita Pizza',
      price: 8.50,
      priceStr: '8,50 €',
      description: 'Klassische Pizza mit Tomaten und Mozzarella.',
      descriptionEn: 'Classic pizza with tomato and mozzarella.',
      emoji: '🍕',
      vegetarian: true,
      vegan: false,
      glutenFree: false,
      lactoseFree: false,
      nutFree: true,
      shellfishFree: true,
      searchTerms: ['pizza', 'margherita']
    },
    {
      id: 2,
      name: 'Caesar Salat',
      nameEn: 'Caesar Salad',
      price: 9.90,
      priceStr: '9,90 €',
      description: 'Frischer Salat mit Hähnchen und Caesar-Dressing.',
      descriptionEn: 'Fresh salad with chicken and Caesar dressing.',
      emoji: '🥗',
      vegetarian: false,
      vegan: false,
      glutenFree: true,
      lactoseFree: false,
      nutFree: true,
      shellfishFree: true,
      searchTerms: ['salat', 'salad', 'caesar']
    },
    {
      id: 3,
      name: 'Vegane Bowl',
      nameEn: 'Vegan Bowl',
      price: 11.50,
      priceStr: '11,50 €',
      description: 'Gemüse-Bowl mit Reis und Avocado.',
      descriptionEn: 'Vegetable bowl with rice and avocado.',
      emoji: '🥙',
      vegetarian: true,
      vegan: true,
      glutenFree: true,
      lactoseFree: true,
      nutFree: true,
      shellfishFree: true,
      searchTerms: ['bowl', 'vegan', 'gemüse']
    },
    {
      id: 4,
      name: 'Spaghetti Bolognese',
      nameEn: 'Spaghetti Bolognese',
      price: 10.90,
      priceStr: '10,90 €',
      description: 'Hausgemachte Bolognese-Sauce.',
      descriptionEn: 'Homemade Bolognese sauce.',
      emoji: '🍝',
      vegetarian: false,
      vegan: false,
      glutenFree: false,
      lactoseFree: false,
      nutFree: true,
      shellfishFree: true,
      searchTerms: ['spaghetti', 'bolognese', 'pasta']
    },
    {
      id: 5,
      name: 'Chicken Burger',
      nameEn: 'Chicken Burger',
      price: 12.00,
      priceStr: '12,00 €',
      description: 'Knuspriges Hähnchen, Salat und Mayo.',
      descriptionEn: 'Crispy chicken, lettuce and mayo.',
      emoji: '🍔',
      vegetarian: false,
      vegan: false,
      glutenFree: false,
      lactoseFree: true,
      nutFree: false,
      shellfishFree: true,
      searchTerms: ['burger', 'chicken', 'hähnchen']
    },
    {
      id: 6,
      name: 'Garnelen-Pasta',
      nameEn: 'Shrimp Pasta',
      price: 14.50,
      priceStr: '14,50 €',
      description: 'Pasta mit Garnelen in Knoblauch-Butter.',
      descriptionEn: 'Pasta with shrips in garlic butter.',
      emoji: '🍤',
      vegetarian: false,
      vegan: false,
      glutenFree: false,
      lactoseFree: false,
      nutFree: true,
      shellfishFree: false,
      searchTerms: ['pasta', 'garnelen', 'shrimp', 'seafood']
    },
    {
      id: 7,
      name: 'Tomatensuppe',
      nameEn: 'Tomato Soup',
      price: 7.00,
      priceStr: '7,00 €',
      description: 'Hausgemachte Tomatensuppe.',
      descriptionEn: 'Homemade tomato soup.',
      emoji: '🍲',
      vegetarian: true,
      vegan: true,
      glutenFree: true,
      lactoseFree: true,
      nutFree: true,
      shellfishFree: true,
      searchTerms: ['suppe', 'soup', 'tomate', 'tomato']
    },
    {
      id: 8,
      name: 'Steak',
      nameEn: 'Steak',
      price: 25.00,
      priceStr: '25,00 €',
      description: 'Argentinisches Rindersteak mit Pommes.',
      descriptionEn: 'Argentinian beef steak with fries.',
      emoji: '🥩',
      vegetarian: false,
      vegan: false,
      glutenFree: true,
      lactoseFree: true,
      nutFree: true,
      shellfishFree: true,
      searchTerms: ['steak', 'rind', 'beef', 'fleisch', 'meat']
    },
    {
      id: 9,
      name: 'Tiramisu',
      nameEn: 'Tiramisu',
      price: 6.50,
      priceStr: '6,50 €',
      description: 'Italienisches Dessert mit Mascarpone.',
      descriptionEn: 'Italian dessert with mascarpone.',
      emoji: '🍰',
      vegetarian: true,
      vegan: false,
      glutenFree: false,
      lactoseFree: false,
      nutFree: true,
      shellfishFree: true,
      searchTerms: ['tiramisu', 'dessert', 'kuchen', 'cake']
    },
    {
      id: 10,
      name: 'Pasta Carbonara',
      nameEn: 'Pasta Carbonara',
      price: 11.00,
      priceStr: '11,00 €',
      description: 'Cremige Pasta mit Speck und Ei.',
      descriptionEn: 'Creamy pasta with bacon and egg.',
      emoji: '🍝',
      vegetarian: false,
      vegan: false,
      glutenFree: false,
      lactoseFree: false,
      nutFree: true,
      shellfishFree: true,
      searchTerms: ['pasta', 'carbonara', 'speck', 'bacon']
    },
    {
      id: 11,
      name: 'Lasagne',
      nameEn: 'Lasagne',
      price: 12.50,
      priceStr: '12,50 €',
      description: 'Hausgemachte Lasagne mit Hackfleisch.',
      descriptionEn: 'Homemade lasagne with ground beef.',
      emoji: '🍝',
      vegetarian: false,
      vegan: false,
      glutenFree: false,
      lactoseFree: false,
      nutFree: true,
      shellfishFree: true,
      searchTerms: ['lasagne', 'pasta', 'hackfleisch']
    }
  ];

  const t = {
    de: {
      digitalMenu: 'Digital Menu',
      scanCode: 'Scan code to open the digital menu.',
      viewMenu: 'Speisekarte ansehen',
      chooseLanguage: 'Sprache wählen',
      german: 'Deutsch',
      english: 'English',
      changeLanguageHint: 'Sie können die Sprache später ändern.',
      menu: 'Speisekarte',
      searchPlaceholder: 'Gericht suchen…',
      filterSearch: 'Gerichte filtern & suchen',
      dietType: 'Ernährungsweise',
      all: 'Alle',
      vegetarian: 'Vegetarisch',
      vegan: 'Vegan',
      allergens: 'Allergene',
      glutenFreeOnly: 'Nur glutenfreie Gerichte anzeigen',
      lactoseFreeOnly: 'Nur laktosefreie Gerichte anzeigen',
      nutFreeOnly: 'Nur nussfreie Gerichte anzeigen',
      shellfishFreeOnly: 'Nur schalentierfreie Gerichte anzeigen',
      priceRange: 'Preisbereich',
      priceFilter: 'Preis filtern',
      minPrice: 'Min (€)',
      maxPrice: 'Max (€)',
      showResults: 'Ergebnisse anzeigen',
      filteredDishes: 'Gefilterte Gerichte',
      activeFilters: 'Aktive Filter',
      searchTerm: 'Suchbegriff',
      containsGluten: 'Enthält Gluten.',
      glutenFree: 'Glutenfrei'
    },
    en: {
      digitalMenu: 'Digital Menu',
      scanCode: 'Scan code to open the digital menu.',
      viewMenu: 'View Menu',
      chooseLanguage: 'Choose Language',
      german: 'Deutsch',
      english: 'English',
      changeLanguageHint: 'You can change the language later.',
      menu: 'Menu',
      searchPlaceholder: 'Search dish…',
      filterSearch: 'Filter & Search Dishes',
      dietType: 'Diet Type',
      all: 'All',
      vegetarian: 'Vegetarian',
      vegan: 'Vegan',
      allergens: 'Allergens',
      glutenFreeOnly: 'Show gluten-free dishes only',
      lactoseFreeOnly: 'Show lactose-free dishes only',
      nutFreeOnly: 'Show nut-free dishes only',
      shellfishFreeOnly: 'Show shellfish-free dishes only',
      priceRange: 'Price Range',
      priceFilter: 'Filter by Price',
      minPrice: 'Min (€)',
      maxPrice: 'Max (€)',
      showResults: 'Show Results',
      filteredDishes: 'Filtered Dishes',
      activeFilters: 'Active Filters',
      searchTerm: 'Search Term',
      containsGluten: 'Contains gluten.',
      glutenFree: 'Gluten-free'
    }
  };

  const getText = (key) => t[language][key];
  const getDishName = (dish) => language === 'de' ? dish.name : dish.nameEn;
  const getDishDesc = (dish) => language === 'de' ? dish.description : dish.descriptionEn;

  const getFilteredDishes = () => {
    let filtered = [...dishes];

    // Apply diet type filter
    if (activeDietType === 'vegan') {
      filtered = filtered.filter(dish => dish.vegan);
    } else if (activeDietType === 'vegetarian') {
      filtered = filtered.filter(dish => dish.vegetarian);
    }

    // Apply gluten-free filter
    if (activeGlutenFree) {
      filtered = filtered.filter(dish => dish.glutenFree);
    }

    // Apply lactose-free filter
    if (activeLactoseFree) {
      filtered = filtered.filter(dish => dish.lactoseFree);
    }

    // Apply nut-free filter
    if (activeNutFree) {
      filtered = filtered.filter(dish => dish.nutFree);
    }

    // Apply shellfish-free filter
    if (activeShellfishFree) {
      filtered = filtered.filter(dish => dish.shellfishFree);
    }

    // Apply price filter
    filtered = filtered.filter(dish => 
      dish.price >= activeMinPrice && dish.price <= activeMaxPrice
    );

    // Apply search
    if (activeSearch) {
      const searchLower = activeSearch.toLowerCase();
      filtered = filtered.filter(dish =>
        dish.searchTerms.some(term => term.includes(searchLower)) ||
        dish.name.toLowerCase().includes(searchLower) ||
        dish.nameEn.toLowerCase().includes(searchLower)
      );
    }

    return filtered;
  };

  const getActiveFilterText = () => {
    const filters = [];
    if (activeGlutenFree) filters.push('glutenfrei');
    if (activeLactoseFree) filters.push('laktosefrei');
    if (activeNutFree) filters.push('nussfrei');
    if (activeShellfishFree) filters.push('schalentierfrei');
    if (activeDietType === 'vegan') filters.push('vegan');
    if (activeDietType === 'vegetarian') filters.push('vegetarisch');
    if (activeMinPrice > 0 || activeMaxPrice < 20) {
      filters.push(`${activeMinPrice} € – ${activeMaxPrice} €`);
    }
    return filters.join(', ');
  };

  // SCREEN 1: QR Code / Entry
  const Screen1 = () => (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6">
      <h1 className="text-yellow-400 text-3xl font-bold mb-12">{getText('digitalMenu')}</h1>
      
      <div className="bg-white p-8 rounded-3xl shadow-2xl mb-12">
        <QrCode className="w-48 h-48 text-black" strokeWidth={1} />
      </div>
      
      <button
        onClick={() => setCurrentScreen(2)}
        className="bg-yellow-400 text-black font-bold py-4 px-12 rounded-full text-lg shadow-lg hover:bg-yellow-300 transition"
      >
        {getText('viewMenu')}
      </button>
    </div>
  );

  // SCREEN 2: Language Selection
  const Screen2 = () => (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Back Button Header */}
      <div className="p-6 pb-0">
        <button
          onClick={() => setCurrentScreen(1)}
          className="text-yellow-400 hover:text-yellow-300 transition flex items-center gap-2"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>
      
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full px-6">
        <Globe className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
        <h1 className="text-yellow-400 text-3xl font-bold text-center mb-12">
          {getText('chooseLanguage')}
        </h1>
        
        <div className="space-y-4 mb-8">
          <button
            onClick={() => {
              setLanguage('de');
              setCurrentScreen(3);
            }}
            className="w-full bg-yellow-400 text-black font-bold py-6 rounded-2xl text-xl hover:bg-yellow-300 transition"
          >
            {getText('german')}
          </button>
          
          <button
            onClick={() => {
              setLanguage('en');
              setCurrentScreen(3);
            }}
            className="w-full bg-black text-yellow-400 font-bold py-6 rounded-2xl text-xl border-2 border-yellow-400 hover:bg-gray-900 transition"
          >
            {getText('english')}
          </button>
        </div>
      </div>
    </div>
  );

  // SCREEN 3: Full Menu
  const Screen3 = () => (
    <div className="min-h-screen bg-black">
      <div className="sticky top-0 bg-black border-b border-gray-800 p-6 z-10">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => setCurrentScreen(2)}
            className="text-yellow-400 hover:text-yellow-300 transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-yellow-400 text-2xl font-bold flex-1">{getText('menu')}</h1>
          <button
            onClick={() => setCurrentScreen(4)}
            className="text-yellow-400 hover:text-yellow-300 transition"
          >
            <Filter className="w-6 h-6" />
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder={getText('searchPlaceholder')}
            className="w-full bg-gray-900 text-white pl-12 pr-4 py-3 rounded-xl border border-gray-800 focus:border-yellow-400 focus:outline-none placeholder-gray-500"
          />
        </div>
      </div>

      <div className="p-4 space-y-4 pb-24">
        {dishes.map((dish) => (
          <div
            key={dish.id}
            className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800"
          >
            <div className="flex gap-4 p-4">
              <div className="bg-gray-800 rounded-xl w-24 h-24 flex items-center justify-center flex-shrink-0">
                <span className="text-5xl">{dish.emoji}</span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-white font-bold text-lg">{getDishName(dish)}</h3>
                  <span className="text-yellow-400 font-bold text-lg whitespace-nowrap">
                    {dish.priceStr}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-3">
                  {getDishDesc(dish)}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {dish.vegan && (
                    <span className="text-xs bg-green-900 text-green-400 px-3 py-1 rounded-full font-semibold">
                      {getText('vegan')}
                    </span>
                  )}
                  {dish.vegetarian && !dish.vegan && (
                    <span className="text-xs bg-green-900 text-green-400 px-3 py-1 rounded-full font-semibold">
                      {getText('vegetarian')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // SCREEN 4: Filter & Search Input
  const Screen4 = () => {
    // Prevent re-render issues with uncontrolled input
    useEffect(() => {
      if (searchInputRef.current && document.activeElement !== searchInputRef.current) {
        // Don't auto-focus, let user focus manually
      }
    }, []);

    const handleSearchChange = (e) => {
      e.preventDefault();
      e.stopPropagation();
      setSearchTerm(e.target.value);
    };

    return (
      <div className="min-h-screen bg-black pb-32">
        <div className="sticky top-0 bg-black border-b border-gray-800 p-6 flex items-center gap-4 z-10">
          <button
            onClick={() => setCurrentScreen(3)}
            className="text-yellow-400 hover:text-yellow-300 transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-yellow-400 text-xl font-bold flex-1">{getText('filterSearch')}</h1>
        </div>

        <div className="p-6 space-y-8">
          {/* Search Field */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-yellow-400 pointer-events-none z-10" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder={getText('searchPlaceholder')}
              value={searchTerm}
              onChange={handleSearchChange}
              onBlur={(e) => e.target.focus()}
              className="w-full bg-gray-900 text-white pl-12 pr-4 py-4 rounded-2xl border border-gray-800 focus:border-yellow-400 focus:outline-none placeholder-gray-500 text-lg"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
            />
          </div>

        {/* Diet Type */}
        <div className="space-y-3">
          <h3 className="text-white font-bold text-lg mb-4">{getText('dietType')}</h3>

          <label className="flex items-center gap-4 bg-gray-900 p-4 rounded-2xl border border-gray-800 cursor-pointer hover:border-yellow-400 transition">
            <input
              type="radio"
              name="dietType"
              value="all"
              checked={dietType === 'all'}
              onChange={(e) => setDietType(e.target.value)}
              className="w-5 h-5 accent-yellow-400"
            />
            <span className="text-white font-medium">{getText('all')}</span>
          </label>

          <label className="flex items-center gap-4 bg-gray-900 p-4 rounded-2xl border border-gray-800 cursor-pointer hover:border-yellow-400 transition">
            <input
              type="radio"
              name="dietType"
              value="vegetarian"
              checked={dietType === 'vegetarian'}
              onChange={(e) => setDietType(e.target.value)}
              className="w-5 h-5 accent-yellow-400"
            />
            <span className="text-white font-medium">{getText('vegetarian')}</span>
          </label>

          <label className="flex items-center gap-4 bg-gray-900 p-4 rounded-2xl border border-gray-800 cursor-pointer hover:border-yellow-400 transition">
            <input
              type="radio"
              name="dietType"
              value="vegan"
              checked={dietType === 'vegan'}
              onChange={(e) => setDietType(e.target.value)}
              className="w-5 h-5 accent-yellow-400"
            />
            <span className="text-white font-medium">{getText('vegan')}</span>
          </label>
        </div>

        {/* Allergens */}
        <div className="space-y-3">
          <h3 className="text-white font-bold text-lg mb-4">{getText('allergens')}</h3>

          <div className="flex items-center gap-4 bg-gray-900 p-4 rounded-2xl border border-gray-800">
            <input
              type="checkbox"
              id="glutenFree"
              checked={glutenFreeOnly}
              onChange={(e) => setGlutenFreeOnly(e.target.checked)}
              className="w-6 h-6 accent-yellow-400"
            />
            <label htmlFor="glutenFree" className="text-white font-medium flex-1">
              {getText('glutenFreeOnly')}
            </label>
          </div>

          <div className="flex items-center gap-4 bg-gray-900 p-4 rounded-2xl border border-gray-800">
            <input
              type="checkbox"
              id="lactoseFree"
              checked={lactoseFreeOnly}
              onChange={(e) => setLactoseFreeOnly(e.target.checked)}
              className="w-6 h-6 accent-yellow-400"
            />
            <label htmlFor="lactoseFree" className="text-white font-medium flex-1">
              {getText('lactoseFreeOnly')}
            </label>
          </div>

          <div className="flex items-center gap-4 bg-gray-900 p-4 rounded-2xl border border-gray-800">
            <input
              type="checkbox"
              id="nutFree"
              checked={nutFreeOnly}
              onChange={(e) => setNutFreeOnly(e.target.checked)}
              className="w-6 h-6 accent-yellow-400"
            />
            <label htmlFor="nutFree" className="text-white font-medium flex-1">
              {getText('nutFreeOnly')}
            </label>
          </div>

          <div className="flex items-center gap-4 bg-gray-900 p-4 rounded-2xl border border-gray-800">
            <input
              type="checkbox"
              id="shellfishFree"
              checked={shellfishFreeOnly}
              onChange={(e) => setShellfishFreeOnly(e.target.checked)}
              className="w-6 h-6 accent-yellow-400"
            />
            <label htmlFor="shellfishFree" className="text-white font-medium flex-1">
              {getText('shellfishFreeOnly')}
            </label>
          </div>
        </div>

        {/* Price Filter */}
        <div className="space-y-4">
          <h3 className="text-white font-bold text-lg">{getText('priceFilter')}</h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-sm mb-2 block">{getText('minPrice')}</label>
              <input
                type="number"
                min="0"
                max="20"
                step="0.5"
                value={minPrice}
                onChange={(e) => {
                  const val = parseFloat(e.target.value) || 0;
                  if (val < maxPrice) setMinPrice(val);
                }}
                className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-800 focus:border-yellow-400 focus:outline-none text-center font-bold text-lg"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm mb-2 block">{getText('maxPrice')}</label>
              <input
                type="number"
                min="0"
                max="20"
                step="0.5"
                value={maxPrice}
                onChange={(e) => {
                  const val = parseFloat(e.target.value) || 20;
                  if (val > minPrice) setMaxPrice(val);
                }}
                className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-800 focus:border-yellow-400 focus:outline-none text-center font-bold text-lg"
              />
            </div>
          </div>
        </div>
      </div>

        {/* Fixed Bottom Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 p-6">
          <button
            onClick={() => {
              setActiveSearch(searchTerm);
              setActiveDietType(dietType);
              setActiveGlutenFree(glutenFreeOnly);
              setActiveLactoseFree(lactoseFreeOnly);
              setActiveNutFree(nutFreeOnly);
              setActiveShellfishFree(shellfishFreeOnly);
              setActiveMinPrice(minPrice);
              setActiveMaxPrice(maxPrice);
              setCurrentScreen(5);
            }}
            className="w-full max-w-md mx-auto block bg-yellow-400 text-black font-bold py-4 rounded-2xl text-lg hover:bg-yellow-300 transition shadow-lg"
          >
            {getText('showResults')}
          </button>
        </div>
      </div>
    );
  };

  // SCREEN 5: Filtered Results
  const Screen5 = () => {
    const filteredDishes = getFilteredDishes();

    return (
      <div className="min-h-screen bg-black">
        <div className="sticky top-0 bg-black border-b border-gray-800 p-6 z-10">
          <div className="flex items-center gap-4 mb-3">
            <button
              onClick={() => setCurrentScreen(4)}
              className="text-yellow-400 hover:text-yellow-300 transition"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-yellow-400 text-2xl font-bold">{getText('filteredDishes')}</h1>
          </div>

          {(activeSearch || activeGlutenFree || activeLactoseFree || activeNutFree || activeShellfishFree || activeDietType !== 'all' || activeMinPrice > 0 || activeMaxPrice < 20) && (
            <div className="bg-yellow-400 text-black px-4 py-2 rounded-lg text-sm font-semibold">
              {activeSearch ? (
                <span>{getText('searchTerm')}: {activeSearch}</span>
              ) : (
                <span>{getText('activeFilters')}: {getActiveFilterText()}</span>
              )}
            </div>
          )}
        </div>

        <div className="p-4 space-y-4 pb-24">
          {filteredDishes.length > 0 ? (
            filteredDishes.map((dish) => (
              <div
                key={dish.id}
                className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800"
              >
                <div className="flex gap-4 p-4">
                  <div className="bg-gray-800 rounded-xl w-24 h-24 flex items-center justify-center flex-shrink-0">
                    <span className="text-5xl">{dish.emoji}</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-white font-bold text-lg">{getDishName(dish)}</h3>
                      <span className="text-yellow-400 font-bold text-lg whitespace-nowrap">
                        {dish.priceStr}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm mb-2">
                      {getDishDesc(dish)}
                    </p>
                    {!dish.glutenFree && activeSearch && (
                      <p className="text-red-400 text-xs font-semibold mb-2">
                        {getText('containsGluten')}
                      </p>
                    )}
                    <div className="flex gap-2 flex-wrap">
                      {dish.vegan && (
                        <span className="text-xs bg-green-900 text-green-400 px-3 py-1 rounded-full font-semibold">
                          {getText('vegan')}
                        </span>
                      )}
                      {dish.vegetarian && !dish.vegan && (
                        <span className="text-xs bg-green-900 text-green-400 px-3 py-1 rounded-full font-semibold">
                          {getText('vegetarian')}
                        </span>
                      )}
                      {dish.glutenFree && (
                        <span className="text-xs bg-blue-900 text-blue-400 px-3 py-1 rounded-full font-semibold">
                          {getText('glutenFree')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">Keine Gerichte gefunden.</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const screens = {
    1: <Screen1 />,
    2: <Screen2 />,
    3: <Screen3 />,
    4: <Screen4 />,
    5: <Screen5 />
  };

  return (
    <div className="max-w-md mx-auto bg-black min-h-screen">
      {screens[currentScreen]}

      {/* Screen Indicator */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-2 bg-gray-900 px-4 py-2 rounded-full border border-gray-800 z-50">
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            onClick={() => setCurrentScreen(num)}
            className={`w-2 h-2 rounded-full transition ${
              currentScreen === num ? 'bg-yellow-400 w-6' : 'bg-gray-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default CompleteGuestFlow;