export const getItem = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const setItem = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore quota errors */
  }
};

export const removeItem = (key) => {
  try {
    localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
};
