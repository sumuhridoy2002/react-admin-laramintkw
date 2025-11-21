const convertPrice = (price, selectedCurrency) => {
  const currencyValue = Number(selectedCurrency?.currency);
  const priceValue = Number(price);

  if (isNaN(currencyValue) || isNaN(priceValue)) {
    return "Invalid price or currency value";
  }

  const convertedPrice = (priceValue * currencyValue).toFixed(3);
  const currencyCode = selectedCurrency?.currencyCode?.toUpperCase();

  let formattedPrice;
  if (
    currencyCode === "US" ||
    currencyCode === "USD" ||
    currencyCode === "USA"
  ) {
    formattedPrice = `$${convertedPrice} USD`;
  } else {
    formattedPrice = `${convertedPrice} ${currencyCode}`;
  }

  return formattedPrice;
};

export default convertPrice;
