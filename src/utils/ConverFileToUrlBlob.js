const converFileToUrlBlob = (file) => {
  const convert = URL.createObjectURL(file);
  return convert;
};

export default converFileToUrlBlob;
