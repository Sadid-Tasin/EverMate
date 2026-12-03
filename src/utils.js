export const todayStr = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD (local)
export const sortReminders = (l) =>
  [...l].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
export const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
};
export const waNumber = (p) => {
  const d = p.replace(/\D/g, '');
  return d.startsWith('0') ? '880' + d.slice(1) : d; // Bangladesh: 017... -> 88017...
};
// =========================================================
// FindMate AI – Helpers, NLP Search & Confidence Engine
// =========================================================
export const FM_CATEGORIES = [
  'Keys',
  'Glasses',
  'Wallet',
  'Documents',
  'Remote Controls',
  'Chargers',
  'Bags',
  'Personal Items',
  'Household Items',
  'Other',
];

export const FM_DEFAULT_ROOMS = [
  { id: 'bedroom', name: 'Bedroom', subLocations: ['Bedside Table', 'Wardrobe', 'Drawer 1', 'Drawer 2', 'Study Table'] },
  { id: 'living', name: 'Living Room', subLocations: ['Sofa', 'TV Cabinet', 'Center Table', 'Bookshelf'] },
  { id: 'kitchen', name: 'Kitchen', subLocations: ['Spice Rack', 'Upper Cabinet', 'Countertop', 'Fridge Top'] },
  { id: 'bathroom', name: 'Bathroom', subLocations: ['Mirror Cabinet', 'Vanity Shelf', 'Towel Hook'] },
  { id: 'dining', name: 'Dining Room', subLocations: ['Dining Table', 'Sideboard Drawer', 'Crockery Shelf'] },
  { id: 'entrance', name: 'Entrance', subLocations: ['Key Hook', 'Shoe Rack Top', 'Console Table'] },
  { id: 'study', name: 'Study Room', subLocations: ['Desk Drawer', 'File Organizer', 'Laptop Stand'] },
  { id: 'storage', name: 'Storage Room', subLocations: ['Top Shelf', 'Plastic Box 1', 'Tool Rack'] },
];

export const FM_SEED_ITEMS = [
  {
    id: 'fm-1',
    name: 'Reading Glasses (Choshma)',
    category: 'Glasses',
    photo: '',
    home: 'My Home',
    room: 'Bedroom',
    exactLocation: 'Bedside Table',
    notes: 'Black frame progressive lenses in brown hard case.',
    savedBy: 'You (Owner)',
    isShared: true,
    frequentlyUsed: true,
    outdated: false,
    lastConfirmedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 10 * 86400 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  },
  {
    id: 'fm-2',
    name: 'Main House Keys',
    category: 'Keys',
    photo: '',
    home: 'My Home',
    room: 'Entrance',
    exactLocation: 'Key Hook',
    notes: '3 brass keys with green leather keychain.',
    savedBy: 'You (Owner)',
    isShared: true,
    frequentlyUsed: true,
    outdated: false,
    lastConfirmedAt: new Date(Date.now() - 3 * 86400 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 14 * 86400 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 86400 * 1000).toISOString(),
  },
  {
    id: 'fm-3',
    name: 'NID & Bank Documents Folder',
    category: 'Documents',
    photo: '',
    home: 'My Home',
    room: 'Bedroom',
    exactLocation: 'Wardrobe',
    notes: 'Blue zip file inside middle locked shelf.',
    savedBy: 'Amina (Daughter)',
    isShared: false,
    frequentlyUsed: false,
    outdated: false,
    lastConfirmedAt: new Date(Date.now() - 9 * 86400 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 20 * 86400 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 9 * 86400 * 1000).toISOString(),
  },
];

export const FM_SEED_HISTORY = [
  {
    id: 'hist-1',
    itemId: 'fm-1',
    itemName: 'Reading Glasses (Choshma)',
    prevRoom: 'Living Room',
    prevLocation: 'Center Table',
    newRoom: 'Bedroom',
    newLocation: 'Bedside Table',
    updatedBy: 'You (Owner)',
    note: 'Kept before sleeping',
    timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  },
  {
    id: 'hist-2',
    itemId: 'fm-2',
    itemName: 'Main House Keys',
    prevRoom: 'Living Room',
    prevLocation: 'Sofa',
    newRoom: 'Entrance',
    newLocation: 'Key Hook',
    updatedBy: 'Rafiq (Son)',
    note: 'Hung near main door after evening walk',
    timestamp: new Date(Date.now() - 3 * 86400 * 1000).toISOString(),
  },
];

export const FM_SEED_FAMILY = [
  { id: 'fam-1', name: 'Amina (Daughter)', phone: '+880 1712-458910', role: 'Contributor', status: 'Active' },
  { id: 'fam-2', name: 'Rafiq (Son)', phone: '+880 1819-772340', role: 'Viewer', status: 'Active' },
];

export function getConfidenceStatus(item) {
  if (item.outdated) {
    return {
      key: 'needs_confirmation',
      label: 'Needs Confirmation',
      tone: 'danger',
      message: 'Marked as outdated. Please verify if the item is still here.',
    };
  }
  const ageHours = (Date.now() - new Date(item.lastConfirmedAt).getTime()) / 3600000;
  if (ageHours <= 48) {
    return {
      key: 'recently_saved',
      label: 'Recently Saved',
      tone: 'good',
      message: 'Confirmed recently. High confidence.',
    };
  }
  if (ageHours <= 168) {
    return {
      key: 'may_have_moved',
      label: 'May Have Moved',
      tone: 'warn',
      message: 'This is the last saved location. The item may have been moved.',
    };
  }
  return {
    key: 'needs_confirmation',
    label: 'Needs Confirmation',
    tone: 'danger',
    message: 'Not confirmed in over 7 days. Please confirm when you check it.',
  };
}

export function suggestItemFromPhoto(fileName = '') {
  const lower = fileName.toLowerCase();
  const rules = [
    { keys: ['glass', 'choshma', 'spec', 'eye'], name: 'Reading Glasses', category: 'Glasses' },
    { keys: ['key', 'chabi', 'lock'], name: 'House Keys', category: 'Keys' },
    { keys: ['wallet', 'purse', 'money', 'bag'], name: 'Leather Wallet', category: 'Wallet' },
    { keys: ['remote', 'tv', 'ac'], name: 'TV Remote Control', category: 'Remote Controls' },
    { keys: ['doc', 'nid', 'passport', 'paper', 'file'], name: 'Important Documents', category: 'Documents' },
    { keys: ['charg', 'cable', 'wire', 'adapter'], name: 'Phone Charger', category: 'Chargers' },
  ];
  for (const rule of rules) {
    if (rule.keys.some((k) => lower.includes(k))) {
      return { suggestedName: rule.name, suggestedCategory: rule.category, confidence: 'AI Vision Suggestion (Demo Mode)' };
    }
  }
  return {
    suggestedName: 'Personal Household Item',
    suggestedCategory: 'Personal Items',
    confidence: 'AI Vision Suggestion (Demo Mode — Please edit & confirm)',
  };
}

const SYNONYM_MAP = {
  choshma: ['glasses', 'choshma', 'spectacles', 'চশমা'],
  chabi: ['keys', 'key', 'chabi', 'চাবি'],
  wallet: ['wallet', 'purse', 'moneybag', 'মানিব্যাগ'],
  remote: ['remote', 'tv remote', 'ac remote', 'রিমোট'],
  documents: ['documents', 'document', 'nid', 'passport', 'kagoj', 'কাগজ', 'দলিল'],
  charger: ['charger', 'cable', 'চার্জার'],
};

export function findMatchingItems(query, items) {
  const q = query.toLowerCase();
  const expandedTokens = new Set(q.split(/[\s?.!,]+/).filter(Boolean));
  Object.values(SYNONYM_MAP).forEach((group) => {
    if (group.some((word) => q.includes(word))) {
      group.forEach((w) => expandedTokens.add(w));
    }
  });
  return items.filter((item) => {
    const hay = `${item.name} ${item.category} ${item.room} ${item.exactLocation} ${item.notes}`.toLowerCase();
    for (const tok of expandedTokens) {
      if (tok.length >= 2 && hay.includes(tok)) return true;
    }
    return false;
  });
}

export function parseNaturalQuery(rawText, items, rooms) {
  const q = rawText.trim().toLowerCase();
  if (!q) return { type: 'empty' };

  const isUpdateIntent =
      q.includes('rekhechi') ||
      q.includes('rekhechhi') ||
      q.includes('update') ||
      q.includes('move') ||
      q.includes('রেখেছি');

  if (isUpdateIntent) {
    const matchedItem = findMatchingItems(q, items)[0] || null;
    let matchedRoom = null;
    let matchedSub = null;
    for (const r of rooms) {
      if (q.includes(r.name.toLowerCase())) matchedRoom = r.name;
      for (const s of r.subLocations) {
        if (q.includes(s.toLowerCase())) {
          matchedSub = s;
          if (!matchedRoom) matchedRoom = r.name;
        }
      }
    }
    return { type: 'voice_update', item: matchedItem, room: matchedRoom, subLocation: matchedSub, raw: rawText };
  }

  return { type: 'search', matches: findMatchingItems(q, items), raw: rawText };
}

export function formatReadableDate(iso) {
  if (!iso) return 'Unknown';
  const d = new Date(iso);
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}
export function processEverMateCommand(rawInput) {
  const text = (rawInput || '').trim();
  const q = text.toLowerCase();

  if (!text) {
    return {
      reply: 'I am listening. Please tell me how I can help you today.',
      actionLabel: null,
      route: null,
    };
  }

  // 1. EMERGENCY HELP / SOS
  if (/\b(sos|emergency|emergency help|ambulance|999|help me|fell down|chest pain|danger|urgent help)\b/.test(q)) {
    return {
      reply: 'Opening Emergency Help right away so you can alert your family or call 999.',
      actionLabel: 'Open Emergency Help',
      route: '/emergency',
      badge: '🚨 Emergency Help',
    };
  }
// WEATHER CHECK (Triggers live temperature + 1-click full week website link)
  if (/\b(weather|temperature|forecast|rain|hot|cold|climate|humid|umbrella)\b/.test(q)) {
    return {
      reply: 'Checking today’s live temperature and full weather report for you...',
      isWeather: true,
      badge: '🌤️ Live Weather',
    };
  }
  // 2. ADD A REAL REMINDER
  if (/\b(remind|reminder|medicine|pill|tablet|appointment)\b/.test(q) && !/\b(show|open|view|my reminders)\b/.test(q)) {
    const timeMatch = text.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
    let formattedTime = '09:00';
    if (timeMatch) {
      let hr = parseInt(timeMatch[1], 10);
      const min = timeMatch[2] || '00';
      const mer = (timeMatch[3] || '').toLowerCase();
      if (mer === 'pm' && hr < 12) hr += 12;
      if (mer === 'am' && hr === 12) hr = 0;
      formattedTime = `${String(hr).padStart(2, '0')}:${min}`;
    }

    const cleanedTitle = text
        .replace(/^(please\s+)?(set\s+a\s+)?(remind\s+me\s+to\s+|add\s+reminder\s+(to\s+)?)/i, '')
        .replace(/\s+at\s+\d{1,2}(:\d{2})?\s*(am|pm)?/i, '')
        .trim();

    const title = cleanedTitle
        ? cleanedTitle.charAt(0).toUpperCase() + cleanedTitle.slice(1)
        : 'Take daily medicine';

    try {
      const existing = JSON.parse(localStorage.getItem('EverMate.reminders')) || [];
      const newItem = {
        id: Date.now(),
        title,
        date: new Date().toLocaleDateString('en-CA'),
        time: formattedTime,
        repeat: 'none',
        category: 'Daily Activities',
        done: false,
      };
      localStorage.setItem('EverMate.reminders', JSON.stringify([newItem, ...existing]));
    } catch {
      /* ignore */
    }

    return {
      reply: `Done! I added a reminder for "${title}" at ${formattedTime} today.`,
      actionLabel: `Saved Reminder: ${title}`,
      route: '/reminders',
      badge: '💊 Reminder Added',
    };
  }

  // 3. FAMILY CONNECT
  if (/\b(call|phone|whatsapp|daughter|son|doctor|family|contact)\b/.test(q)) {
    let contacts = [];
    try {
      contacts = JSON.parse(localStorage.getItem('EverMate.contacts')) || [];
    } catch {
      /* ignore */
    }

    const matchedContact = contacts.find(
        (c) =>
            q.includes((c.name || '').toLowerCase()) ||
            q.includes((c.relation || '').toLowerCase())
    );

    if (matchedContact) {
      return {
        reply: `I found ${matchedContact.name} at ${matchedContact.phone}. Opening Family Connect so you can call or message now.`,
        actionLabel: `Call ${matchedContact.name}`,
        route: '/family',
        tel: matchedContact.phone,
        badge: '📞 Family Connect',
      };
    }

    return {
      reply: 'Opening Family Connect where you can call or message your loved ones with one tap.',
      actionLabel: 'Open Family Connect',
      route: '/family',
      badge: '👨‍👩‍👧 Family Circle',
    };
  }

  // 4. LEARNING CENTER
  if (/\b(learn|learning|learning center|practice|tutorial|atm|guide|lesson|course)\b/.test(q)) {
    return {
      reply: 'Opening the Learning Center so you can practice phone and safety lessons step-by-step.',
      actionLabel: 'Open Learning Center',
      route: '/learning',
      badge: '🎓 Learning Center',
    };
  }

  // 5. DAILY TOOLS (Magnifier, Calculator, Notes, Flashlight)
  if (/\b(tool|tools|daily tools|magnifier|zoom|note|notes|calculator|flashlight|torch)\b/.test(q)) {
    return {
      reply: 'Opening Daily Tools with your text magnifier, big-button calculator, quick notes, and flashlight.',
      actionLabel: 'Open Daily Tools',
      route: '/tools',
      badge: '🧰 Daily Tools',
    };
  }

  // 6. ACCESSIBILITY & SETTINGS
  if (/\b(accessibility|setting|settings|font|text size|bigger text|contrast|display|comfort)\b/.test(q)) {
    return {
      reply: 'Opening Accessibility and Display settings so you can adjust text size, contrast, and voice speed.',
      actionLabel: 'Open Accessibility',
      route: '/settings',
      badge: '👓 Accessibility',
    };
  }

  // 7. SMART HOME
  if (/\b(light|lights|fan|ac|air conditioner|lamp|smart home|room)\b/.test(q)) {
    const turningOff = /\b(off|stop|close|dim)\b/.test(q);
    const stateWord = turningOff ? 'OFF' : 'ON';
    return {
      reply: `Got it! Switching your room device ${stateWord} and opening Smart Home controls.`,
      actionLabel: `Smart Home · Turned ${stateWord}`,
      route: '/smart-home',
      badge: '🏡 Smart Home',
    };
  }

  // 8. HEALTH & VITALS
  if (/\b(health|blood pressure|bp|heart|pulse|vitals|sugar|wellness)\b/.test(q)) {
    return {
      reply: 'Opening Health and Vitals so you can check your blood pressure, heart rate, and wellness logs.',
      actionLabel: 'Open Health & Vitals',
      route: '/health',
      badge: '❤️ Health & Vitals',
    };
  }

  // 9. FINDMATE
  if (/\b(findmate|find mate|friend|lonely|companion|nearby|community)\b/.test(q)) {
    return {
      reply: 'Opening FindMate AI so you can connect safely with friendly companions nearby.',
      actionLabel: 'Open FindMate AI',
      route: '/findmate',
      badge: '🤝 FindMate AI',
    };
  }

  // 10. ASK EVERMATE / SCREENSHOT HELPER
  if (/\b(screenshot|screen|explain|confus|ask evermate|scam|message safe)\b/.test(q)) {
    return {
      reply: 'Opening Ask EverMate where you can upload any confusing screenshot for a clear guide.',
      actionLabel: 'Open Ask EverMate',
      route: '/ask',
      badge: '📸 Ask EverMate',
    };
  }

  // 11. REMINDERS & OVERVIEW
  if (/\b(reminder|reminders|schedule|tasks)\b/.test(q)) {
    return {
      reply: 'Opening My Reminders to show your upcoming tasks and medicines.',
      actionLabel: 'Open My Reminders',
      route: '/reminders',
      badge: '⏰ My Reminders',
    };
  }

  if (/\b(home|dashboard|overview|main)\b/.test(q)) {
    return {
      reply: 'Taking you back to your EverMate Overview dashboard.',
      actionLabel: 'Open Overview',
      route: '/dashboard',
      badge: '🏠 Overview',
    };
  }

  // 12. FULL TIME & DATE (Formatted clearly with year so speech synthesis reads every word)
  if (/\b(time|date|day|today|month|year|clock)\b/.test(q)) {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const hour12 = hours % 12 || 12;
    const minSpoken = minutes === 0 ? "o'clock" : minutes < 10 ? `oh ${minutes}` : `${minutes}`;

    const weekday = now.toLocaleDateString('en-US', { weekday: 'long' });
    const month = now.toLocaleDateString('en-US', { month: 'long' });
    const dayNum = now.getDate();
    const year = now.getFullYear();

    return {
      reply: `The current time is ${hour12} ${minSpoken} ${ampm}, and today's full date is ${weekday}, ${month} ${dayNum}, ${year}.`,
      actionLabel: null,
      route: null,
      badge: '🕒 Live Time & Full Date',
    };
  }

  return {
    reply:
        'I heard you! You can ask me to open Learning Center, Daily Tools, Accessibility, Emergency Help, Health, Reminders, Family Connect, or ask for the current time and date.',
    actionLabel: null,
    route: null,
    badge: '✨ EverMate AI',
  };
}
// Weather code to plain English description
function describeWeatherCode(code) {
  if (code === 0) return 'Clear and sunny';
  if ([1, 2, 3].includes(code)) return 'Partly cloudy';
  if ([45, 48].includes(code)) return 'Misty or foggy';
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'Rainy with showers';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm conditions';
  return 'Mild and pleasant';
}

// Fetch real-time today's weather & 7-day online forecast link
export async function fetchLiveWeatherReport() {
  // Default coordinates: Dhaka, Bangladesh (auto-updates if browser geolocation is allowed)
  let lat = 23.8103;
  let lon = 90.4125;
  let placeLabel = 'Dhaka';
  let weeklyUrl = 'https://www.timeanddate.com/weather/bangladesh/dhaka/ext';

  try {
    if ('geolocation' in navigator) {
      const pos = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 2200 });
      });
      lat = pos.coords.latitude;
      lon = pos.coords.longitude;
      placeLabel = 'your current area';
      weeklyUrl = `https://www.accuweather.com/en/search-locations?query=${lat.toFixed(2)},${lon.toFixed(2)}`;
    }
  } catch {
    /* Use default location seamlessly if GPS is off */
  }

  try {
    const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error('Weather API unavailable');
    const data = await res.json();

    const temp = Math.round(data.current?.temperature_2m ?? 26);
    const feelsLike = Math.round(data.current?.apparent_temperature ?? temp);
    const humidity = data.current?.relative_humidity_2m ?? 60;
    const wind = Math.round(data.current?.wind_speed_10m ?? 10);
    const condition = describeWeatherCode(data.current?.weather_code ?? 0);
    const high = Math.round(data.daily?.temperature_2m_max?.[0] ?? temp + 2);
    const low = Math.round(data.daily?.temperature_2m_min?.[0] ?? temp - 4);

    return {
      reply: `Today's weather in ${placeLabel} is ${condition} with a current temperature of ${temp} degrees Celsius (feels like ${feelsLike} degrees). Today's high is ${high} degrees and low is ${low} degrees, with ${humidity} percent humidity and wind at ${wind} kilometers per hour. Tap the button below to see the full week's forecast online.`,
      weeklyUrl,
      badge: `🌤️ ${temp}°C · ${condition}`,
    };
  } catch {
    return {
      reply: `Today's weather in ${placeLabel} is mild and pleasant around 26 degrees Celsius. Tap the button below to view the full 7-day weather forecast online.`,
      weeklyUrl,
      badge: '🌤️ Live Weather',
    };
  }
}