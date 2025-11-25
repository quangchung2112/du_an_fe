const FormatPrice = (value) => {
  const formatted = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(value);
  return formatted;
};

export default FormatPrice;
