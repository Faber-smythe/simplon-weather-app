export const configIsValid = (config) => {
  let isValid = true;

  if (typeof config.city != "string") {
    console.error("Configuration.city should be a string");
    valid = false;
  }
  if (!(-90 < config.latitude && config.latitude < 90)) {
    console.error("Configuration.latitude is not a valid value");
    valid = false;
  }
  if (!(-180 < config.longitude && config.longitude < 180)) {
    console.error("Configuration.longitude is not a valid value");
    valid = false;
  }

  return isValid;
};
