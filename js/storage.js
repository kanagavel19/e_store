const KEY = "estore-cart-v1";
export function getCart(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return []}}
export function saveCart(cart){localStorage.setItem(KEY,JSON.stringify(cart))}
