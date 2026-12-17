// Guests keep their own notes and prints on this browser, scoped by site path.
// In private browsing or when storage is full, the current visit still works.
(function () {
  const folder = new URL('.', location.href).pathname;
  const prefix = 'birthday-cafe-template:' + folder + ':';
  const limits = { notes: 80, photos: 6 };
  let cached = {};
  function read(key) {
    if (cached[key]) return cached[key];
    try {
      const list = JSON.parse(localStorage.getItem(prefix + key) || '[]');
      cached[key] = Array.isArray(list)
        ? list
            .filter(
              (value) => typeof value === 'string' && (key !== 'photos' || /^data:image\/jpeg;base64,/.test(value)),
            )
            .slice(0, limits[key])
        : [];
    } catch {
      cached[key] = [];
    }
    return cached[key];
  }
  function write(key, values) {
    cached[key] = values;
    try {
      localStorage.setItem(prefix + key, JSON.stringify(values));
      return true;
    } catch {
      return false;
    }
  }
  window.addEventListener('storage', (event) => {
    if (!event.key) cached = {};
    else if (event.key.startsWith(prefix)) delete cached[event.key.slice(prefix.length)];
  });
  window.CafeGuestData = {
    ready: Promise.resolve(),
    getNotes: () => read('notes').slice(),
    addNote: (text) => write('notes', [...read('notes'), text].slice(-limits.notes)),
    getPhotos: () => read('photos').slice(),
    setPhotos: (photos) => write('photos', photos.slice(0, limits.photos)),
  };
})();
