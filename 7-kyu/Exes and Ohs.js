function XO(str) {
  const lower = str.toLowerCase();
  return lower.split('x').length === lower.split('o').length;
}
