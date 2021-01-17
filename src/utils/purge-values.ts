/**
 * Allows to remove undefined values
 * @param values The object to clear
 */
export const purgeValues = (values: any = {}) => {
  Object.keys(values).forEach(key => {
    if (values[key] === undefined) {
      delete values[key];
    }
  });

  return values;
};
