import {getCart,saveCart} from "./storage.js";
export function addToCart(product){const cart=getCart();const found=cart.find(item=>item.id===product.id);if(found)found.quantity+=1;else cart.push({id:product.id,title:product.title,price:product.price,image:product.image,quantity:1});saveCart(cart)}
export function updateQuantity(id,change){const cart=getCart().map(item=>item.id===id?{...item,quantity:item.quantity+change}:item).filter(item=>item.quantity>0);saveCart(cart)}
export function removeFromCart(id){saveCart(getCart().filter(item=>item.id!==id))}
export function clearCart(){saveCart([])}
export function cartCount(){return getCart().reduce((sum,item)=>sum+item.quantity,0)}
export function cartTotal(){return getCart().reduce((sum,item)=>sum+item.price*item.quantity,0)}
