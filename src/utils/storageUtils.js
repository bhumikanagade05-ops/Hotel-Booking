export const saveToStorage = (key, data) => {
  localStorage.setItem(
    key,
    JSON.stringify(data)
  );
};

export const getFromStorage = (
  key,
  defaultValue = []
) => {
  try {
    const data = localStorage.getItem(key);

    return data
      ? JSON.parse(data)
      : defaultValue;
  } catch {
    return defaultValue;
  }
};

export const removeFromStorage = (key) => {
  localStorage.removeItem(key);
};