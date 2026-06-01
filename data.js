// ============================================================
//  StayFinderz Pooling — Shared Data Layer
//  All pages (index.html + admin.html) use this file.
// ============================================================

const SFZ = (() => {

  const KEYS = { config: 'sfz_config', responses: 'sfz_responses' };

  // ── DEFAULT CONFIG ────────────────────────────────────────
  const DEFAULT_CONFIG = {
    pollTitle: 'Women Travel Group Destination Poll',
    pollSubtitle: "Travel Together, Grow Together.",
    pollDesc: "We're creating amazing women-only trips and your choice decides where we go next! Explore the options below and vote for the destination you're most excited about.",
    active: true,
    createdAt: new Date().toISOString(),
    extraFields: [
      { id: 'age_group', label: 'Age Group', type: 'select', required: true, options: ['18-24', '25-30', '31-40', '41-50', '50+'] },
      { id: 'travelling_with', label: 'Are you travelling with?', type: 'select', required: true, options: ['Solo', 'Friends', 'Family', 'Partner', 'Not decided yet'] },
      { id: 'whatsapp', label: 'I want updates on WhatsApp', type: 'checkbox', required: false }
    ],
    destinations: [
      {
        id: 'goa', name: 'Goa', duration: '4N / 5D',
        image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=80',
        budget: '₹18,999 – ₹24,999', weather: '28° – 32°C',
        themes: 'Beach, Cafes, Sunset, Party',
        itinerary: ['Arrival + Beach Walk', 'North Goa Sightseeing', 'Water Activities', 'South Goa', 'Departure']
      },
      {
        id: 'bali', name: 'Bali', duration: '5N / 6D',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80',
        budget: '₹45,999 – ₹59,999', weather: '28° – 30°C',
        themes: 'Luxury, Culture, Nature, Relaxation',
        itinerary: ['Arrival + Ubud', 'Ubud Tour', 'Nusa Penida', 'Beach Club Day', 'Temple Tour', 'Departure']
      },
      {
        id: 'japan', name: 'Japan', duration: '6N / 7D',
        image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&q=80',
        budget: '₹1,25,999 – ₹1,49,999', weather: '10° – 18°C',
        themes: 'Culture, Cities, Cherry Blossom',
        itinerary: ['Arrival + Tokyo', 'Tokyo City Tour', 'Mt. Fuji Day Trip', 'Kyoto', 'Osaka', 'Nara Day Trip', 'Departure']
      },
      {
        id: 'southkorea', name: 'South Korea', duration: '6N / 7D',
        image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=400&q=80',
        budget: '₹89,999 – ₹1,09,999', weather: '8° – 16°C',
        themes: 'K-Pop, Culture, Shopping, Food',
        itinerary: ['Arrival + Seoul', 'Seoul City Tour', 'Nami Island', 'Busan', 'Shopping Day', 'Everland', 'Departure']
      },
      {
        id: 'singapore', name: 'Singapore', duration: '4N / 5D',
        image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400&q=80',
        budget: '₹49,999 – ₹64,999', weather: '26° – 31°C',
        themes: 'City Life, Attractions, Shopping, Food',
        itinerary: ['Arrival + Marina Bay', 'Sentosa Island', 'Universal Studios', 'City Tour + Shopping', 'Departure']
      },
      {
        id: 'thailand', name: 'Thailand', duration: '5N / 6D',
        image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=400&q=80',
        budget: '₹39,999 – ₹54,999', weather: '27° – 32°C',
        themes: 'Beaches, Islands, Nightlife, Culture',
        itinerary: ['Arrival + Pattaya', 'Coral Island', 'Bangkok City Tour', 'Safari World', 'Free Day', 'Departure']
      }
    ]
  };

  // ── GETTERS / SETTERS ─────────────────────────────────────
  function getConfig() {
    try {
      const raw = localStorage.getItem(KEYS.config);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    } catch { return JSON.parse(JSON.stringify(DEFAULT_CONFIG)); }
  }

  function saveConfig(cfg) {
    localStorage.setItem(KEYS.config, JSON.stringify(cfg));
  }

  function getResponses() {
    try { return JSON.parse(localStorage.getItem(KEYS.responses) || '[]'); }
    catch { return []; }
  }

  function saveResponse(resp) {
    const all = getResponses();
    all.push({ ...resp, id: 'r_' + Date.now(), submittedAt: new Date().toISOString() });
    localStorage.setItem(KEYS.responses, JSON.stringify(all));
  }

  function deleteResponse(id) {
    const all = getResponses().filter(r => r.id !== id);
    localStorage.setItem(KEYS.responses, JSON.stringify(all));
  }

  function clearResponses() {
    localStorage.setItem(KEYS.responses, '[]');
  }

  function exportCSV() {
    const cfg = getConfig();
    const resps = getResponses();
    if (!resps.length) return alert('No responses to export.');
    const extraIds = cfg.extraFields.map(f => f.id);
    const headers = ['Name', 'Mobile', 'City', 'Destination', ...cfg.extraFields.map(f => f.label), 'Submitted At'];
    const rows = resps.map(r => [
      r.name, r.mobile, r.city, r.destination,
      ...extraIds.map(id => r.extras?.[id] ?? ''),
      new Date(r.submittedAt).toLocaleString('en-IN')
    ]);
    const csv = [headers, ...rows].map(row =>
      row.map(c => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(',')
    ).join('\n');
    const a = document.createElement('a');
    a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    a.download = 'stayfinderz_responses_' + Date.now() + '.csv';
    a.click();
  }

  function resetAll() {
    localStorage.removeItem(KEYS.config);
    localStorage.removeItem(KEYS.responses);
  }

  return { getConfig, saveConfig, getResponses, saveResponse, deleteResponse, clearResponses, exportCSV, resetAll, DEFAULT_CONFIG };
})();
