function applyDiscount(price, percent){
  return price - (price * percent / 100);
}
console.log(applyDiscount(1000,10));
