
export const STORAGE_KEY = "dreamhome_properties";

function readFromLocalStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getPropertyList() {
  const fromLs = readFromLocalStorage();
  let fromMem = [];

  try {
    if (
      typeof window !== "undefined" &&
      Array.isArray(window.__dreamhome_properties_memory__)
    ) {
      fromMem = window.__dreamhome_properties_memory__;
    }
  } catch {
    fromMem = [];
  }

  const list = fromMem.length >= fromLs.length ? fromMem : fromLs;

  if (typeof window !== "undefined") {
    window.__dreamhome_properties_memory__ = list;
  }

  return list.slice();
}

export function setPropertyList(list) {
  const next = Array.isArray(list) ? list.slice() : [];

  if (typeof window !== "undefined") {
    window.__dreamhome_properties_memory__ = next;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch (err) {
    console.warn("localStorage write failed (list kept in memory):", err);
    return false;
  }
}

export function notifyPropertiesUpdated() {
  try {
    window.dispatchEvent(new Event("properties-updated"));
  } catch {
    /* ignore */
  }
}

export function addProperty(property) {
  const list = getPropertyList();
  const next = [property, ...list];
  setPropertyList(next);
  notifyPropertiesUpdated();
  return next;
}

export function updateProperty(property) {
  const list = getPropertyList();
  const next = list.map((p) => (p.id === property.id ? property : p));
  setPropertyList(next);
  notifyPropertiesUpdated();
  return next;
}