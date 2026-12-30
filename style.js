//  Masalalar

//1.Boolean
// let A = 12;
// console.log(A > 0);

//2.Boolean
// let A = 10;
//  console.log(A % 2 !== 0);

//3.Boolean
// let A = 6;
// let B = 2;
// console.log(A > 2 && B <= 3);

//4.Boolean
//  let A = 4;
//  let B = 6;
//  let C = 8;
//  console.log(A <= B && B <= C);

//5.Boolean
//  let A = 4;
//  let B = 6;
//  console.log( (A % 2 === 0  && B % 2 === 0) || (A % 2 !== 0  || B % 2 !== 0));

//6.Boolean
//   let A = 4;
//   let B = 6;
//   let C = 8;
//   console.log(A > 0 && B > 0 && C < 0 );

//7.Boolean
// let son = 234;
// let a = son % 10;
// let b = ((son % 100) - (son % 10)) / 10;
// let c = (son -(son % 100)) /100;
// console.log(a, b, c);

// Uyga vazifa
//1.Boolean
// let A =  4;
// console.log(A > 0);

//2.Boolean
// let A =  4;
// let B = 6;
// console.log(A >= 0 || B <- 2);

//3.Boolean
// let A =  4;
// let B = 6;
// let C = 8;
// console.log((A < B && B < C) || (C < B && A < B));

//4.Boolean
// let A = 3;
// let B = 5;
// console.log(A % 2 !== 0 && B % 2 !== 0);

//5.Boolean
// let A = 2;
// let B = 5;
// console.log (A % 2 !== 0 && B % 2 !== 0);

//6.Boolean
// let A = 2;
// let B = 5;
// console.log((A % 2 !== 0 && B % 2 === 0) || (A % 2 === 0 && B % 2 !== 0));

//7.Boolean
//  let A =  4;
//  let B = 6;
//  let C = 4;
//  console.log((A > 0) && (B > 0) && (C > 0));

//8.Boolean
//  let A =  -4;
//  let B = -6;
//  let C = 4;
//  console.log((A > 0) && (B <= 0) && (C <= 0) || (A <= 0) && (B > 0) && (C <= 0) || (A <= 0) && (B <= 0) && (C > 0));

//9.Boolean
//   let A =  -4;
//   let B = 6;
//   let C = 4;
//   console.log((A > 0) && (B > 0) && (C <= 0) || (A > 0) && (B <= 0) && (C > 0) || (A <= 0) && (B > 0) && (C > 0));

//10.Boolean

// let son = 26;
// console.log((son >= 10 && son <= 99) && (son % 2 === 0));

//11.Boolean

//   let son = 263;
// console.log((son >= 100 && son <= 999) && (son % 2 !== 0));

//12.Boolean
//  let A = 6;
//  let B = 4;
//  let C = -6;
//  console.log((A === -B) || (A === -C) || (B === -B) );

//13.Boolean
//  let son = 567 ;
//  let a = (son - (son % 100)) / 100;
//  let b =  ((son % 100) - (son % 10)) /10;
//  let c = son % 10;
//  console.log(a < b && b < c);

//  14.Boolean
//   let son =  789;
//   let a = (son - (son % 100)) / 100;
//   let b =  ((son % 100) - (son % 10)) /10;
//   let c = son % 10;
//   console.log((a < b && b < c)|| (a > b && b > c));

//  15.Boolean
// let son = 232;
// let a = (son - (son % 100)) /100;
// let b = son % 10;
// console.log(a === b);

//Darsdagi masalalar

// 1-masala
// let R = 4;
// const PI = 3.14;
// let L = 2 * PI * R;
// let S = PI * (R * R);
// console.log("Doira uzunligi L :", L);
// console.log("Doira yuzasi S :", S);

// 2-masala
// let a = 4;
// let b = 6;
// let G = Math.sqrt(a * b);
// console.log("O'rta geometrik (G):",G);

// 3-masala
// let x = 6;
// let y = 3 * Math.pow(x, 6) - 6 * Math.pow(x, 2) - 7
// console.log("y ning qiymati:",y);

// 4-masala
// let X = 2;
// let a = 6000;
// let y = 4;
// let natija1 = a / X;
// let natija2 = natija1 *y;
// console.log(natija2);

// 5-masala
// let A = 4;
// let B = 6;
// let a = B;
// let b = A;
// console.log("a ning qiymat :", a);
// console.log("b ning qiymat :", b);

// 6-masala
// let son = 48;
// let a = (son - (son % 10)) / 10;
// let b = son % 10;
// console.log( a + b);

// 7-masala
//  let son = 68;
//  let a = (son - (son % 10)) / 10;
//  let b = son % 10;
//  let pragramma = (b * 10) + a;
//  console.log("In pragramma :", pragramma);

// 8-masala
// let son = 469;
// let a = (son - (son % 100)) / 100;
// console.log("Yuzlar xonasidagi raqam :", a);

// 9-masala
// let son = 1239;
// let b = ((son - (son % 100)) / 100) % 10;

// console.log(b);

// Uyga vazifa

// 1-masala
// let a = 4;
// let b = 8;
// let S = a * b;
// let P = 2 * (a + b);
// console.log("Yuzi S :", S);
// console.log("Pirimetri P :", P);

// 2-masala
// let d = 44;
// const PI = 3.14;
// let L = PI * d;
// let r = d / 2;
// let S = PI * Math.pow(r,2);
// console.log("Uzunligi:", L);
// console.log("Yuzasi:", S);

// 3-masala

// let a = 8;
// let  V = Math.pow(a,3);
// let  S = 6 * Math.pow(a,2);
// console.log("Hajmi", V);
// console.log("To'la sirti", S);

// 4-masala
// let a = 4;
// let b = 6;
// let c = 8;
// let V = a * b * c;
// let S = 2 *(a * b + b * c + a *c);
//  console.log("Hajmi", V);
//  console.log("To'la sirti", S);

// 5-masala
// let a = 4;
// let b = 8;
// let M = (a +b ) / 2;
// console.log("o'rta arfimetik M :", M);

// 6-masala
// let a = 4;
// let b = 8;
// let c = Math.sqrt((Math.pow(a,2) + Math.pow(b,2)));
// let P = a + b + c;
// console.log("Gipotenuzasi c" , c);
// console.log("Pirimetri P :", P);

// 7-masala
// let r1 = 4;
// let r2 = 8;
// const PI = 3.14;
// let S1 = PI * r1;
// let S2 = PI * r2;
// let S = PI * (Math.pow(r1, 2) - Math.pow(r2, 2));
// console.log("Yuzi S1 :", S1);
// console.log("Yuzi S2 :", S2);
// console.log("Ayirmasi S :", S);

// 8-masala
// let L = 25.4;
// const PI = 3.14;
// let R = L / (2 * PI);
// let S = PI * Math.pow(R, 2);
// console.log("Radiusi R:", R);
// console.log("Yuzasi S:", S);

// 9-masala
// let x1 = 2;
// let y1 = 4;
// let x2 = 6;
// let y2 = 8;
// let L = Math.sqrt(Math.pow(x1 -x2, 2) + Math.pow(y1 - y2, 2));
// console.log("Masofa L :", L);

// 10-masala
// let A = 4;
// let B = 6;
// let C = 8;
// let a =   chala tushunmadim

// 11-masala
// let x = 8;
// let y = 4 * Math.pow(x- 3, 6) -7 * Math.pow(x-3, 3) + 2;
// console.log("Funksiyaning qiymat :", y);

// 12-masala
// let A = 4;
// let a = Math.pow(A, 3);
// let b = Math.pow(A, 6);
// let c = Math.pow(A, 9);
// let  d= Math.pow(A, 15);
// console.log("A ning 3-darajasi:", a);
// console.log("A ning 6-darajasi:", b);
// console.log("A ning 9-darajasi:", c);
// console.log("A ning 15-darajasi:", d)

// 13-masala
// let Tf = 82;
// let Tc = (Tf-32) * 5 / 9;
// console.log("Tempuratura qiymati:", Tc);

// 14-masala
// let X = 4;
// let A = 4000;
// let Y = 4;
// let B = 2000;
// let shokalod = A / X ;
// let konfet = B / Y;
// let natija = shokalod- konfet;
// console.log("1 kg shokolad 1 kg konfetdan qancha qimmat:", natija);

// 15-masala
//   let X = 4;
//   let A = 4000;
//   let Y = 4;
//   let B = 2000;
//   let olma1 = X * A;
//   let olma2 = Y * B;
//   let natija = olma1 + olma2;
//   console.log("natija :", natija);

//DARSDA ISHLANISHI KERAK BO’LGAN MASALALAR

// if1-masala

// let son = 6;
// if (son > 0) {
//     son  = son + 1;
// }else{
//     son = son - 2;
// }
// console.log(son);

// if2-masala
// let a = 4;
// let b = -6;
// let c = 8;
// let musbatSon = 0;
// let manfiySon = 0;
//  if (a > 0) {
//     musbatSon = musbatSon + 1;
//  } else if(a < 0){
//     manfiySon = manfiySon + 1;
//  }

//  if (b > 0) {
//     musbatSon = musbatSon + 1;
//  } else if(b < 0){
//     manfiySon = manfiySon + 1;
//  }

//  if (c > 0) {
//     musbatSon = musbatSon + 1;
//  } else if(c < 0){
//     manfiySon = manfiySon + 1;
//  }

//  console.log("Musbat sonlar soni:", musbatSon);
// console.log("Manfiy sonlar soni:", manfiySon);

// if3-masala
//  let a = 4;
//  let b = 6;
//  let c = 8;
//  let kattaSon = a;
//  let kichikSon = a;

//  if (b > 0) {
//     kattaSon = b;
//  }
//  if (c > 0) {
//     kattaSon = c;
//  }
//  if (b < 0) {
//     kichikSon = b;
//  }
//  if (c < 0) {
//     kichikSon = c;
//  }

// console.log("Eng katta son:", kattaSon);
// console.log("Eng kichik son:", kichikSon);

// if4-masala
// let a = 4;
// let b = 6;
// let c = 6;
// if (a === b) {
// console.log("Farqli son 3-son (`c`), tartib raqami: 3")

// } else if (a === c) {
//     console.log("Farqli son 2-son (`b`), tartib raqami: 2")

// } else if (b === c) {
//     console.log("Farqli son 1-son (`a`), tartib raqami: 1")
// }

// if5-masala
// let x = 1;
// if (x < -2 || x > 2) {
//     let y = 2 * x;
//     console.log("Natija:", y);
// } else {
//      let y = -3 * x;
//      console.log('Natija:', y);

// }

// if6-masala
// let son = 6;
// if (son === 0) {
//     console.log("Nol:", son);

// }else if(son > 0){
//   if(son % 2 === 0){
//     console.log("Musbat juft:", son);
//   }else{
//      console.log("Musbat toq:", son);
//   }
// }
// else if(son < 0){
//   if(son % 2 === 0){
//     console.log("Manfiy juft:", son);
//   }else{
//      console.log("Manfiy toq:", son);
//   }
// }

//UYGA VAZIFA

// if1-masala
// let son = 6;
// if (son > 0) {
//    son = son + 1;

// }
// console.log("Son :", son);

// if2-masala
// let son = 4;
// if (son === 0) {
//     son = son + 10;
//     console.log("Nolga teng:",son);

// } else if( son > 0 ) {
//     son = son + 1;
//     console.log("MusbatSon:", son);

// }
//  else if( son < 0 ) {
//     son = son  - 2;
//     console.log("ManfiySon:", son);

// }

// if3-masala
// let a = 3;
// let b = -5;
// let c = 4;
// let musbatSoni = 0;
// if (a > 0) {
//     musbatSoni++;

// } if (b > 0){
//     musbatSoni++;
// }
//  if (c > 0){
//    musbatSoni++;
// }
// console.log("Musbat sonlar soni:", musbatSoni);

//if4-masala
//  let a = 43;
//  let b = 43;
//  if (a > b) {
//     console.log("Kattason:", a);

//  }else if(b > a){
//   console.log("Kattason:", b);
//  }else {
//     console.log("Ikkala son teng");
// }

//if5-masala
//   let a = 33;
//   let b = 43;
//   if (a < b) {
//   console.log("Kichik sonning tartib raqami: 1 (birinchi son kichik)");
//   } else if(b < a) {
//     console.log("Kichik sonning tartib raqami: 2 (ikkinchi son kichik)");
//   }else {
//      console.log("Ikkala son teng");
//  }

//if6-masala
//   let a = 38;
//   let b = 43;
//   let kattaSon;
//   let kichikSon;
//   if (a > b) {
//     kattaSon = a;
//     kichikSon = b
//      console.log("Katta son:", kattaSon);
//      console.log("Kichik son:", kichikSon);
//   } else if (b > a) {
//     kattaSon = b;
//     kichikSon = a;
//     console.log("Katta son:", kattaSon);
//     console.log("Kichik son:", kichikSon);
// }
// else {

//     console.log("Ikkala son o'zaro teng:", a, "va", b);
// }

//if7-masala
// let A = 58;
// let B = 43;

// if (A > B) {
//   let temp = A;
//   A = B;
//   B = temp;
// }
// console.log("A teng", A);
// console.log("B teng", B);

//if8-masala
//  let A = 58;
//  let B = 38;
//  if(A !== B){
//     let natija = A + B;
//     A = natija;
//     B = natija;
//  }else {
//      A = 0;
//      B = 0;

//  }
//  console.log("A ning qiymati", A);
//  console.log("B ning qiymati", B);

//if9-masala
//  let A = 78;
//  let B = 98;
//  if(A !== B){
//     let katta = Math.max(A, B);
//     A = katta;
//     B = katta;
//  }else {
//      A = 0;
//      B = 0;

//  }
//  console.log("A ning qiymati", A);
//  console.log("B ning qiymati", B);

//if10-masala
// let a = 2;
// let b = 4;
// let c = 1;
// let kichikSon;
// if (a <= b && a <= c) {
//    kichikSon = a;
// }
// else if (b <= a && b <= c){
//     kichikSon = b;
// }
// else  {
//     kichikSon = c;
// }
// console.log("Eng kicikik son", kichikSon);

//if11-masala
// let a = 4;
// let b = 6;
// let c = 8;
// let ortaSon;
// if (a <= b && b <= c ) {
//   ortaSon = b;
// }
// else if(b <= a && a <= c){
//      ortaSon = a;
// }
// else{
//   ortaSon = c;
// }
// console.log("O'rta Son : ", ortaSon);

//if12-masala
//  let a = 4;
//  let b = 6;
//  let c = 8;
//   if (a <= b && a <= c) {
//     console.log("Eng katta sonlar :", b, "va" , c);

//   } else if(b <= a && b <= c) {
//     console.log("Eng katta sonlar :", a, "va" , c);

//   }else{
//   console.log("Eng katta sonlar :", b, "va" , a);

//   }

//if13-masala
//  let a = 4;
//  let b = 6;
//  let c = 8;
//  if (a < b && b < c) {
//    a = a * 2;
//    b = b * 2;
//    c = c * 2;
//  } else {
//    a = -a;
//    b = -b;
//    c = -c;
//  }
//  console.log("a ning qiymati:", a);
//  console.log("b ning qiymati:", b);
//  console.log("c ning qiymati:", c);

//if14-masala
//  let a = 10;
//  let b = 9;
//  let c = 8;
//  if (a < b && b < c || a > b && b > c) {
//    a = a * 2;
//    b = b * 2;
//    c = c * 2;
//  } else {
//    a = -a;
//    b = -b;
//    c = -c;
//  }
//  console.log("a ning qiymati:", a);
//  console.log("b ning qiymati:", b);
//  console.log("c ning qiymati:", c);

//if15-masala
// let a = 8;
// let b = 4;
// let c = 8;
// let d = 8;
// if (b === c && c === d ) {
//   console.log("Tartib raqami : 1");

// } else if(a === c && c === d){
//           console.log("Tartib raqami : 2");

// }
//  else if(a === b && b === d){
//           console.log("Tartib raqami : 3");

// }else{
//   console.log("Tartib raqami : 4");

// }

//if15-masala

//  let x = 1;
//  let natija;
//  if (x <= 0) {
//    natija = -x
//  }
//  else if (x > 0 && x < 2) {
//   natija =  x**2;
//  }
//   else if (x >= 2) {
//     natija = 4;
//  }
//  console.log(`Funksiyani natijasi: ${natija}`);

//  let cards = document.getElementById("cards");

//  for(let i = 1; i <= 15; i++){
//   cards.innerHTML +=`
//   <div class="card">
//     <h1>Salom dunyo</h1>
//     <p>Lorem ipsum dolor sit.</p>
//   </div>
//   `
//  }

//﻿DARSDA KO’RILISHI KERAK BO’LGAN MASALALAR

//For1v

// let n = 12;
// let k = 9;
// for(let i = 1; i <= n; i++){
//   console.log(k);

// }

//For2v

// let narx = 3000;
// for(let i = 1; i <= 10; i++){
//   console.log(i + "." + "kg = "  + (i * narx));

// }

//For3v
//  let n = 3;
//  let S = 0;
//  for(let i = n; i <= 2 * n; i++){
//   S = S + (i ** 2);
//  }
//  console.log("Yig;indi (S) :", S);

//For4v

//  let N = 5;
//  let S = 0
//  for(let i = 1; i <= N; i++){
//    let natija =i ** (N- i + 1);

//   S = S + natija;
//  }
//   console.log("yig'indi S :", S);

//For5v
// let a = 2;
// let b = 10;
// for(let i = a; i <= b ; i++){
//  for(let son = 1 ; son <=i; son++){
//   console.log(i);

//  }
//   }

//For6v
// let n = 125;
// for(let i = 1; i <= n; i++ ){
//   if (n % i === 0) {
//     console.log(i);

//   }
// }
//1while
// let n = 4;
// let k = 3;
// while (let i = 1) {

// }

//﻿DARSDA KO’RILISHI KERAK BO’LGAN MASALALA

//Func1.
// function restange(a, b){
//   let yuza  = a * b;
//   let piremetr = 2 * (a + b);

//   return yuza + " "+ piremetr;

// }
// console.log(restange(6, 9));

//Func2.
// function  triangle(a){
//   let yuza = Math.trunc((a ** 2 * Math.sqrt(3)) / 4);
//   let piremetri = 3 * a;
//   return{ yuza, piremetri};
// }
// console.log(triangle(6));

//Func3.
// function sum(n){
//   let s = 0;
//   for(let i = 1; i <= n; i++){
//     s = s + i;
//   }
//   return s;
// }
// console.log(sum(7));
// console.log(sum(27));

//Func4.
//  function isSquare(k){
//   let a = Math.sqrt(k);
//   if( a % 1 === 0){
//     return true;
//   }else{
//     return false;
//   }

//  }
//  console.log(isSquare(10));
//  function isSquare(k){
//   let a = Math.sqrt(k);
//   return Number.isInteger(a);
//  }
//  console.log(isSquare(10));

//Func5

// function digitCount(k){
//  return String(k).length;
// }
// console.log(  digitCount(8791));
// console.log( typeof digitCount(8791));

//Func6

// function getDigitSum(n){
//   let son = String(n);
//   let sum = 0;
//   for(let i = 0; i < son.length; i++){
//     sum = sum + Number(son[i]);
//   }
//   return sum;
// }
// console.log(getDigitSum (456) );

// function raqamQosh(n){
//   let sum = 0;
//   while (n > 0) {
//     sum += n % 10;
//     n = Math.trunc(n / 10);
//   }
//   return sum;
// }
// console.log(raqamQosh(918));

//Func7  va Func8ni tushunmadimmmmmmmmm

// Uyga vazifa

//Func1.

// function power(a, n){
//  return a ** n;
// }
// console.log(power(3, 5));

//Func2.

//  function  mean(a, b){
//   let c = (a + b) / 2;
//   let d = Math.sqrt(a *b);
//   return{c, d};
//  }
//  console.log(mean(12, 48));

//Func3.
// function sign(n){
// if (n > 0) {
//   return 1;
// }else if(n < 0){
//   return -1;
// }else{
//   return 0;
// }
// }
// console.log(sign(10));
// console.log(sign(-10));
// console.log(sign(0));

//Func4.
//  function numberOfRoots(A, B, C){
//   let d = B ** 2 - 4 * A * C;
//   if (d > 0) {
//     return 2;
//   } else if(d === 0){
//     return 1;
//   }else{
//     return 0;
//   }

//  }
//  console.log(numberOfRoots (1, -6, 9));

//Func5.

//  function areaCircle(R){
//   let PI = 3.14;
//  let S = Math.trunc(PI * R ** 2);
//  return S;
//  }
//  console.log(areaCircle(4));

//Func6.
//  function  sumRange(A, B) {

//   if (A > B) {
//     return 0;
//   }
//   let son = 0;
//   for(let i = A; i <= B; i++ ){
//     son = son + i;
//   }
//   return son;
//  }
//  console.log(sumRange(8, 10));

//Func7
// function  calc(A, B, S){
//   if (S === "-") {
//     return A - B;
//   }else if(S === "+"){
//     return A + B;
//   }else if(S === "*"){
//     return A * B;
//   }
//   else if(S === "/"){
//     return A / B;
//   }else{
//     return 0;
//   }
// }
// console.log(calc(10, 15,"*"));
// console.log(calc(7, 8,"+"));
// console.log(calc(10, 15,"%"));

//Func8
// function  isEven(K){
//  if (K % 2 === 0) {
//    return true;
//  } else {
//   return false
//  }
// }
// console.log(isEven(10));

//  function  isEven(K){
//   return K % 2 === 0;
//  }
//  console.log(isEven(10));
//  console.log(isEven(3));

//Func9

// function sortABC(a, b, c){
//  let min = Math.min(a, b, c);
//  let max = Math.max(a, b, c);
//  let mid = a + b + c - min - max;
//  return [min, mid, max]
// }
// console.log(sortABC(10, 5, 8));

//Func10.
//  function isPowerN(K, N){
//   let son = 1;
//   while (son < K) {
//     son = son * N;
//   }
//    return son === K;
//  }
//  console.log( isPowerN(8, 10));
//  console.log( isPowerN(64, 8));
//  console.log( isPowerN(27, 3));

//Func11.
//  function  isPrime(N){
//   return N % 2 !== 0;
//  }
//  console.log(isPrime(7) );
//  function  isPrime(N){
//   if (N % 2 !== 0) {
//     return true;
//   } else {
//     return false;
//   }
//  }
//  console.log(isPrime(7) );
//  console.log(isPrime(12) );

//Func12.

//  function isPrime(k){
//   if(k <= 1){
//     return false;
//   }
//   for(let i = 2; i < k; i++){
//     if(k % i === 0){
//       return false;
//     }
//   }
//   return true;
//  }
//  console.log(isPrime(5));
//  function numberOfPrime(N){
//   let son = 0;
//    for(let i = 2; i < N; i++){
//     if(isPrime(i) === true){
//       son++;
//     }
//    }
//    return son;
//  }
//  console.log(numberOfPrime(16));

//Func13
//   function digitilcount(K){
//     let son = 0;
//     while (K > 0) {
//       K = Math.floor(K /10);
//       son++;
//     }
//     return son;
//   }
//  function digitNth(K, N) {
//   let uzunlik = digitilcount(K);
//    if (uzunlik < 0 ) {
//     return -1;
//    }
//    let ochir = uzunlik - N;
//    for(let i = 0; i < ochir; i++){
//     K = Math.floor(K / 10);
//    }
//    return K %  10;
//  }
//  console.log( digitNth(105782, 5) );
//  console.log(digitNth(1057, 5) );

// Array masalalari

//1
//  let users =[
//   {name:"Ali", age: 17},
//   {name:"Vali", age: 22},
//   {name:"Sardor", age: 25}
// ];
// for(let i = 0; i < users.length; i++){
//  if(users[i].age >= 18){
//   console.log(`${users[i].name}:  ${users[i].age} yosh`);

//  }
// }

//2.
//   let prices = [100000, 250000, 5000000, 7500000];
//   let sum = 0;
//   for(let i = 0; i < prices.length; i++){
//     let hisob = prices[i] + prices[i] * 0.15;
//  sum += hisob
//  console.log(hisob);
//   }

//3.
// let numbers = [12, 85, 34, 100, 67, 23, 90, 45];
// numbers.sort((a , b) => a - b);
// for(let i = 0; i < numbers.length; i++){
//   if (numbers[i] >= 50) {
//     console.log(`${numbers[i]}`);

//   }

// }

//4.
// let product =[
//   {name: "Laptop" , price: 800},
//   {name: "Phone" , price: 500},
// ]
// let sum = 0;
// for(let i = 0; i < product.length;i++ ){
//  sum += product[i].price

// }
//  console.log(sum);

//5.

// let users =[
//    { id: 1, name:"Ali", age: 20},
//    { id: 2, name:"Vali", age: 25},

//  ];
//  for(let i = 0; i < users.length; i++){
//   if(users[i].age >= 25){
//    console.log(` id:${ users[i].id} ${users[i].name} ${users[i].age} yosh.`);
//   }
//   }

// let A = 4;
// console.log(`${A > 0}, musbat` ); //true

// console.log( `${A % 2 === 0} juft son`); //true
// let a = 4;
// let b = 6;
// console.log( a > 2 && b <= 3); //false
// let c = 5;
// let d = 3;
// let g = 8;
// console.log(c <= d && d <= g);// false

// 6.
// let numbers = [10, 20, 150, 40, 120, 50, -110];
// for(let i = 0; i < numbers.length; i++){
//   if(numbers[i] >= 100){
//     if (numbers[i] > 0) {
//           console.log(`${numbers[i]}`);
//     }

//   }
// }

//7.
// let skills = ["HTML", "CSS", "JavaScript", "Bootstrap", "Git"];
// skills.splice(2, 2, "React","Next.js");
// console.log(skills);

// 8.
// let users =[
//   {name: "Ali", status:"active"},
//   {name: "Vali", status:"inactive"}
// ]
// let activite = users.filter(users => users.status === "active");
// console.log(activite);

// 9.
// let names = ["ali", "vali", "sardor", "madina"];
// let nameUp = names.map(name => name.toUpperCase());
// console.log(nameUp);

// 10.
// let numbers = [12, 15, 20, 33, 40, 55, 60];
// let sum = 0;
// for(let i = 0; i < numbers.length; i++){

//   if (numbers[i] % 2 === 0) {
//     console.log(`Juft sonlar: ${numbers[i]}`);

//      sum += numbers[i];

//   }

// }
//  console.log(sum);

// 11.
// let students = [
// {name: "Ali", score: 75},
// {name: "Vali", score: 95}
// ]
// students.sort((a, b)=> b.score - a.score);
// for(let i = 0; i < students.length; i++){
//  console.log(students[i].name);
// }

//12.
// let products = [
//   {name: "Mouse", price: 50000},
//   {name: "Keyboard", price: 150000},
//   {name: "Board", price: 120000}
// ]
// let sum = 0;
// for(let i = 0; i < products.length; i++){
//  if (products[i].price >= 100000) {
//   console.log(products[i]);

//   sum += products[i].price
//  }
// }
// console.log(sum);

//13.
// let numbers = [
//   [2, 15, 8],
//   [20, 5, 30],
//   [7, 40, 3]
// ]
// let number = numbers.flat();
// for(let i = 0; i < number.length; i++){
//   if (number[i] >= 10)  {
//   console.log(` 10 dan katta sonlar : ${number[i]}`);
// }
// }

//14.
// let fruits = ['apple', 'orange','banana', 'apple', 'banana', 'apple'];
// let count = {};
// for(let i = 0; i < fruits.length; i++){
//   let fruit = fruits[i];
//   if (count[fruit]) {
//     count[fruit] += 1;
//   }else{
//     count[fruit]= 1
//   }
// }
// console.log(count);

//15.
// let products = [
//   {name: "Laptop", price: 800000, stock:5},
//   {name: "Phone", price: 500000},
//   {name: "Camera", price: 400000 }
// ]
// let natija = [];
// let total = 0;
// for(let i = 0; i < products.length; i++){
//   if (products[i].stock > 0) {
//     let price = products[i].price * 0.9;
//     natija.push({name: products[i].name, price: price});
//     total+= price;
//   }
// }
// natija.sort((a, b)=> a.price - b.price);
// console.log(`natija :${natija}`);
// console.log(`total :${total}`);

// let sayt = "https://abdulazizprogrammer-standard.notion.site/FRONT-END-STANDARD-PLAN-09b90d40ddc14395a505b3c19b9ee766";
// let b = sayt.split("-");
// b[4] = b[4].split("").reverse().join("");
// console.log(b[4]);

//STRING Masalalari

// 1-masala

// let text = "javascript programming";
// console.log(text.toLocaleUpperCase());

// // 2-masala

// let text = "HELLO WORLD";
// console.log(text.toLocaleLowerCase());

// // 3-masala

// let firstName = "Ali";
// let lastname = "Valiyev";
// let user = `${firstName} ${lastname}`;
// console.log(user);

// // 4-masala

// let text = " Frontend Developer ";
// console.log(text.length);
// let joy = text.trim();
// console.log(joy.length);

// 5-masala
// let text = "Javascript";
// let chap = text.at(0);
// let ong = text.at(-1);
// console.log(`${chap}${ong}`);

// 6-masala
// let text ="javascript";
// let name = text.replaceAll("a", "@");
// console.log(name);

// 7-masala
// let text = "Programming";
// let name = text.slice(0, 5);
// console.log(name);

// 8-masala
// let text = "Developer";
// let name = text.slice(-4);
// console.log(name);

// 9-masala
// let text ="I love Javascript programming";
// let name = text.includes("Javascript");
// console.log(name);

// 10-masala
// let text = "  Hello Word  ";
// console.log(text.length);
// console.log(text.trim().length);

// 11-masala
// let text = "I am learning Javascript";
// console.log(text.length);

// 12-masala
// let text = "Hello";
// let name = text.split("").reverse().join("");
// console.log(name);

// 13-masala
// let text = "javascript is very interexting";
// let name =text[0].toLocaleUpperCase() + text.slice(1);
// console.log(name);

// 14-masala
// let email = "student@gmail.com";
// console.log(email.slice(0, 7));

// 15-masala
// let text = "javascript programming";
// let name = text.split("a").length-1;
//   console.log(name);

// 16-masala
// let phone = "+99s901234567";
// let tel = phone.slice(-4);
// console.log(tel);

// 17-masala
// let text = "frontend is good, frontend easy";
// let name = text.replaceAll("frontend", "developer");
// console.log(name);

// 18-masala
// let text = "level";
// let name = text.split("").reverse().join("");
// let plaindrom = text === name;
// console.log(plaindrom);

// 19-masala
// let text = "I am learning JavaScript programming";
// let soz = text.split(" ");
// let uzun = soz[0];
// for(let i = 1; i < soz.length; i++){
//   if (soz[i].length > uzun.length) {
//     uzun = soz[i]
//   }
// }
// console.log(uzun);

// 20-masala
// let ism = "Ali";
// if (ism.length < 3) {
//   console.log(`${ism} : Ism juda qisqa`);

// }else{
//     console.log(`${ism} : Ism qabul qilindi`)
// }

// Objectlar:

// let studentInfo = {
//   firstname: "Maxliyo",
//   lastname: "Mirzaraimova",
//   age: 34,
//   years:function(){
//     return `${2026 - this.age}`
//   },
//   school(){
//     return `${2026 - this.age + 8} - ${2026 - this.age + 17}`
//   }

// }
// let {firstname: a, lastname: b, age:c} =studentInfo;
// console.log(studentInfo.years());
// console.log(studentInfo.school());
// console.log(a);
// console.log(b);
// console.log(c);

// let product = [
//     {
//         name : "olma",
//         price : 12000,
//         discount : 20
//     },
//     {
//         name : "olma",
//         price : 12000,
//         discount : 20
//     },
//     {
//         name : "olma",
//         price : 12000,
//         discount : 20
//     },
//     {
//         name : "olma",
//         price : 12000,
//         discount : 20
//     },
//     {
//         name : "olma",
//         price : 12000,
//         discount : 20
//     }
// ]

// function getAllSum(){
//     let sum = 0
//     for(el of product ){
//         if(el.price){

//             sum += el.price

//         }

//     }
//     return sum
// } console.log(getAllSum());

//  OBJECT MASALALARI

//  1-Masala

// const students = [
//   { name: "Quincy", percent: 96 },
//   { name: "Jason", percent: 84 },
//   { name: "Alexis", percent: 100 },
//   { name: "Sam", percent: 65 },
//   { name: "Katie", percent: 90 },
//   { name: "Anna", percent: 75 },
// ];

// function getNamesByGrade(students, grade) {
//   const gradedStudents = students.map((student) =>{
//     let studentGrade;
//     if (student.percent >= 85 && student.percent <= 100) {
//       studentGrade = 5;
//     }else if(student.percent >= 70 && student.percent < 85){
//      studentGrade = 4;
//     }else if (student.percent >= 60 && student.percent < 70) {
//       studentGrade = 3;
//     }

//   return{...student, grade: studentGrade}
//   })
//   const filteredStudents = gradedStudents.filter((student) => student.grade === grade);
// const names = filteredStudents.map((student) => student.name);
// return names;
// }
// console.log(getNamesByGrade(students, 5))
// console.log(getNamesByGrade(students, 4))
// console.log(getNamesByGrade(students, 3))

//  2-Masala
// const animals = ['dog', 'chicken', 'cat', 'dog', 'chicken', 'chicken', 'rabbit'];
// const animalRed = animals.reduce((a, b)=>{
//   a[b] =(a[b] || 0) + 1;
//   return a
// }, {})
// console.log(animalRed);

//  3-Masala
// const sonlar = [1, 2, 3, 4, 5, 6];
// const result = sonlar.map((son) => son * son);
// console.log(result);

//  4-Masala
// const sonlar =  [ 1, -4, 12, 0, -3, 29, -150];
// const result = sonlar.filter((son)=> son > 0);
// const results = result.reduce((a, b) => a + b, 0);
// console.log(result);
// console.log(results);

//  5-Masala
// const matn = 'George Raymond Richard Martin';
// const ism = matn.split(' ').map((son) => son[0]).join('');

// console.log(ism);

//  6-Masala
//const user =[
// {name: 'John', age: 13},
// {name: 'Mark', age: 56},
// {name: 'Rachel', age: 45},
// {name: 'Nate', age: 67},
// {name: 'Jeniffer', age: 65}
// ]
// const yosh = user.sort((a, b) => a.age - b.age);
// const engYosh = yosh[0].age;
// const engKatta = yosh[yosh.length -1].age;
// const result = engKatta - engYosh;
// console.log(result);

//  7-Masala

// const number = [2, 45, 78, 66, 91, 10, 33, 24, 31, 97, 88];
// const juft = number.filter((son) => son % 2 === 0);
// const toq = number.filter((son) => son % 2 !== 0);
// console.log(` Juft sonlar: ${juft}`);
// console.log(` Toq sonlar: ${toq}`);

//  8-Masala

// const numbers = [2, 4, 7, 5, 3, 4, 2, 5, 8, 12, 2, 3, 5, 12, 7];
// const number = numbers.reduce((a, b) =>{
//   if (!a.includes(b)) {
//     a.push(b)
//   }
//   return a;
// },[])
// console.log(number);

// 9-Masala
/*let products = [
  { id: 6, name: "Smarthpone", price: 12000, rating: 4.5, discount: 20 },
  { id: 2, name: "Acer", price: 10000, rating: 4.3, discount: 10 },
  { id: 1, name: "Mac book", price: 17000, rating: 4.7, discount: 40 },
  { id: 4, name: "HP", price: 21000, rating: 4.1, discount: 30 },
  { id: 5, name: "Dell", price: 35000, rating: 4.9, discount: 30 },
];
const byId = [...products].sort((a, b) => a.id - b.id);
const byWord = [...products].sort((a, b) => a.name.localeCompare(b.name));
const byPrice =[...products].sort((a, b) => a.price - b.price);
const byRating =[...products].sort((a, b) => a.rating - b.rating);
const byDiscount =[...products].sort((a, b) => a.discount - b.discount);
console.log("By ID:", byId);
console.log("By Name:", byWord);
console.log("By Price:", byPrice);
console.log("By Rating:", byRating);
console.log("By Discount:", byDiscount);*/

// 10-Masala
// let products = [
//   { id: 6, name: "Smarthpone", price: 12000, rating: 4.5, discount: 20 },
//   { id: 2, name: "Acer", price: 10000, rating: 4.3, discount: 10 },
//   { id: 1, name: "Mac book", price: 17000, rating: 4.7, discount: 40 },
//   { id: 4, name: "HP", price: 21000, rating: 4.1, discount: 30 },
//   { id: 5, name: "Dell", price: 35000, rating: 4.9, discount: 30 },
// ];

// const byRating =[...products].sort((a, b) => b.rating - a.rating)[0];
// console.log(byRating);

// 11-Masala
/*let products = [
  { id: 6, name: "Smarthpone", price: 12000, rating: 4.5, discount: 20 },
  { id: 2, name: "Acer", price: 10000, rating: 4.3, discount: 10 },
  { id: 1, name: "Mac book", price: 17000, rating: 4.7, discount: 40 },
  { id: 4, name: "HP", price: 21000, rating: 4.1, discount: 30 },
  { id: 5, name: "Dell", price: 35000, rating: 4.9, discount: 30 },
];
const byPrice =[...products].sort((a, b) => a.price - b.price)[0];
console.log(byPrice);*/

// 12-Masala
/*let products = [
  { id: 6, name: "Smarthpone", price: 12000, rating: 4.5, discount: 20 },
  { id: 2, name: "Acer", price: 10000, rating: 4.3, discount: 10 },
  { id: 1, name: "Mac book", price: 17000, rating: 4.7, discount: 40 },
  { id: 4, name: "HP", price: 21000, rating: 4.1, discount: 30 },
  { id: 5, name: "Dell", price: 35000, rating: 4.9, discount: 30 },
];
const byPrice =[...products].reduce((a, b) => a + b.price, 0);
console.log(byPrice);*/

// 13-Masala
/*let products = [
  { id: 6, name: "Smarthpone", price: 12000, rating: 4.5, discount: 20 },
  { id: 2, name: "Acer", price: 10000, rating: 4.3, discount: 10 },
  { id: 1, name: "Mac book", price: 17000, rating: 4.7, discount: 40 },
  { id: 4, name: "HP", price: 21000, rating: 4.1, discount: 30 },
  { id: 5, name: "Dell", price: 35000, rating: 4.9, discount: 30 },
];
const byName = [...products].map((names) => names.name).sort();
console.log(byName);*/
// 13-Masala
// let products = [
//   { id: 6, name: "Smarthpone", price: 12000, rating: 4.5, discount: 20 },
//   { id: 2, name: "Acer", price: 10000, rating: 4.3, discount: 10 },
//   { id: 1, name: "Mac book", price: 17000, rating: 4.7, discount: 40 },
//   { id: 4, name: "HP", price: 21000, rating: 4.1, discount: 30 },
//   { id: 5, name: "Dell", price: 35000, rating: 4.9, discount: 30 },
// ];
// const byId = [...products].find((a) => a.id === 5)?.name;
// console.log(byId);

// 14-Masala
// let products = [
//   {
//     id: 6,
//     name: "Smarthpone",
//     price: 12000,
//     rating: 4.5,
//     discount: 20,
//   },
//   {
//     id: 2,
//     name: "Acer",
//     price: 10000,
//     rating: 4.3,
//     discount: 10,
//   },
//   {
//     id: 1,
//     name: "Mac book",
//     price: 17000,
//     rating: 4.7,
//     discount: 40,
//   },
//   {
//     id: 4,
//     name: "HP",
//     price: 21000,
//     rating: 4.1,
//     discount: 30,
//   },
//   {
//     id: 5,
//     name: "Dell",
//     price: 35000,
//     rating: 4.9,
//     discount: 30,
//   },
// ];
// const byId = [...products].filter((son) => son.id !== 4);
// console.log(byId);

// 16-masala
//  const names = 'SalomDunyo';
//  const soz = names.split('').every((a)=> /[a-zA-Z]/.test(a));
//  console.log(soz);

// 17-masala

/*const names = [false, 1, 10, "", null, "abdulaziz", 1.13, 0];

function getTruthyFalsy(){
  const truthy = names.filter((item) => Boolean(item));
  const falsy = names.filter((item) => !item)
  return{
    truthy: truthy,
    falsy: falsy
  }
}
console.log(getTruthyFalsy());*/

// 18-masala
// const names = "Men Abdulaziz Programmerman";
// const ism = names.split(' ').map((a) => a.length);
// console.log(ism);

// 19-masala
// const names = "Men Abdulaziz Programmerman";
// const ism = names.split('').some((a) => a === " ");
// console.log(ism);

//20-masala

/* const number ={
  a: 2, 
  b: 5, 
  c: 7
  
}
const son = Object.entries(number).map((a) => a.join(""))
console.log(son);*/

// 21-masala
// function digitSum(n) {
//   if (n === 0) {
//     return 0
//   }
//   const oxiri = n % 10;
//   const qolgan = Math.floor(n / 10)
//   return oxiri + digitSum(qolgan)
// }
// console.log(digitSum(1234));

// 22-masala

/*const pupils = [
  { name: "Elbek", protcent: 95 },
  { name: "Zafar", protcent: 78 },
  { name: "Aziz", protcent: 83 },
  { name: "Jasur", protcent: 88 },
  { name: "Bobur", protcent: 66 },
  { name: "Kamron", protcent: 75 },
];
const byProtcent = pupils.reduce((a, b) => a + b.protcent, 0);
const orta = byProtcent / pupils.length;
console.log(orta);

const byPuplis = pupils.map((item) =>{
  return{
    ...item,
    isPassade: item.protcent >= 80
  }
})
console.log(byPuplis);*/

// 23-masala

// const pupils = [
//   { name: "Elbek", protcent: 95 },
//   { name: "Zafar", protcent: 78 },
//   { name: "Aziz", protcent: 83 },
//   { name: "Jasur", protcent: 88 },
//   { name: "Bobur", protcent: 66 },
//   { name: "Kamron", protcent: 75 },
// ];
// const byGrade = pupils.map((item)=>{
//   const grade = item.protcent >= 90 ? 5 : item.protcent >= 80 ? 4 : item.protcent >= 70 ? 3 : 2;
//   return{
//     ...item,
//     grade,
//   }
// })
// console.log(byGrade);

// 24-masala
/*const pupils = [
  { name: "Elbek", protcent: 95 },
  { name: "Zafar", protcent: 78 },
  { name: "Aziz", protcent: 83 },
  { name: "Jasur", protcent: 88 },
  { name: "Bobur", protcent: 66 },
  { name: "Kamron", protcent: 75 },
];

const  byPuplis = pupils.map((item) =>({
  ...item,
  isPassaed: item.protcent >= 70,
}));
console.log(byPuplis);*/

/*const pupils = [
  { name: "Elbek", protcent: 95 },
  { name: "Zafar", protcent: 78 },
  { name: "Aziz", protcent: 83 },
  { name: "Jasur", protcent: 58 },
  { name: "Bobur", protcent: 66 },
  { name: "Kamron", protcent: 55 },
];

const byPuplis = pupils.reduce((a, item) =>{
  if (item.protcent >= 70) {
     a.passed++;
  } else {
    a.failed++;
  }
  return a;
},
{passed: 0, failed: 0}
);
console.log(byPuplis);*/

// ﻿DARSDA KO’RILISHI KERAK BO’LGAN MASALALAR
//For1-masala
/*let k = 2;
let n = 8;
for(let i = 1; i <= n; i++){
 
  console.log(k);
  
}*/
//For2-masala

// let konfet = 1000;
// for(let i = 1; i <= 10; i++){
//  let kg = i / 10;
//   console.log(`${kg} kg = ${kg * konfet}so'm `);
// }

//For3-masala
// let n = 6;
// let S = 0
// for(let i = n; i <= 2 * n; i++){
// S += i * i;

// }
// console.log(S);

// //For4-masala
//  let n = 5;
//  let S = 0
//  for(let i = n; i <= 2* n; i++){
//  S += i;
//  }
//  console.log(S);

// function show(get){
//   console.log(get);

//   if(get === 5){
//     return ;
//   }
//   show(get -= 1)
// }
// show(15);

// function get(){
//   let name = 'Mahliyo';
//   function inner(){
//     console.log(name);

//   }inner();
// }get()

// let user = {
//   firstName: "Mahliyo",
//   lastName: "Mirzaraimova",
//   get fulname(){
//     return this.firstName + " " + this.lastName
//   },
//   set users(name){
//     this.firstName = name;
//   }

// }
// user.firstName = "Sitora";
// console.log(user.fulname);

/// For masalalari

// 1masala
// let k = 4;
// let n = 6;
// for(let i = 1 ; i <= n; i++){
//   console.log(k);

// }

// 2masala
// let konfet = 1000;
// for(let i = 1; i<= 10; i++){
//   let kg = i / konfet;
//   console.log(`${kg} kg =  ${kg * konfet} so'm`);

// }

// 3masala
// let n = 8;
// let S = 0
// for(let i = n; i <= 2 * n; i++){
//  S += i * i;
//  console.log(S);

// }

// 4masala
// let N = 5;
// let son = 0;
// for(let i = 1; i <=  N; i++){
//   let son1 = i;
//   let daraja = N - i + 1;
//   son += son1 ** daraja;

// }
// console.log(son);

// 5masala
// let a = 2;
// let b = 6;
// if (a < b) {

// for(let i = a; i <= b; i++){
//   for(let j = 1; j <= i; i++){
//    console.log(i);

//   }
// }
// }else{
//   console.log("Xato: A soni B dan kichik bo'lishi kerak!");
//}

// let sum = 0
// for(let i = 0; i <= 6; i++)
//   if (i % 2 !== 0) {
//       sum += i

//   console.log(sum);
// }

// let count = 1;

// while (count < 10) {
//     console.log(count);
//     count +=2;
// }

// for(let i = 0; i <= 10; i++){
//   console.log(i);

// }

// let son = 2;
// while (son <= 10) {

//   son+= 1;
// }
//   console.log(son);

//   let count = 2;

// do {
//   console.log(count);
//   count++;
// } while (count < 5)

// For va while masalalar to'plmi:

// 1-masala
// let n = 2;
// let k = 8;
// for(let i = 1; i <= n; i++){
//   console.log(k);
// }

// 2-masala
//  let konfet = 1000;
//  for(let i = 1; i <= 10; i++){
//   let kg = ((i / 10).toFixed(1));
//    console.log(`${kg} kg = ${kg * konfet} so'm turadi`);
//  }

// 3-masala
//  let n = 2;
//  let sum = 0;
//  for(let i = n; i <= 2 * n; i++){
//    sum += i * i;
//  }
//  console.log(sum);

//  // 4-masala
//  let N = 5;
//  let sum = 0;
//  for(let i = 1; i <= N; i++){
//   sum +=  i **(N - i + 1)
//  }
//  console.log(sum);

//  // 5-masala
// let A = 2;
// let B = 6;
// for(let i = A; i <= B; i++){
//   for(let j = 0; j < i; j++){
//     console.log(i);

//   }
// }

// 6-masala
// let n = 12;
// for(let i = 1; i <= n; i++){
//   if (n % i === 0) {
//     console.log(i);

//   }
// }

// while masalalari

// 1-masala
// let N = 17;
// let K = 5;
// let count = 0;
// while (N >= K) {
//   N = N - K;
//   count++;
// }

// 2-masala
//  let n = 128;
//  let k = 0
//  while (n > 1) {
//   n = n / 2;
//   k++;
//  }
//  console.log(k);

// Uyga vazifa

//1-masala

// let a = 4;
// let b = 6;
// let count = 0;
// for(let i = a; i <= b; i++){
//   console.log(i);

//   count++;
// }
// console.log(`Soni: ${count}`);

//2-masala

// let a = 4;
// let b = 6;
// let count = 0;
// for(let i = b; i >= a; i--){
//   console.log(i);

//   count++;
// }
// console.log(`Soni: ${count}`);

//3-masala
//  let konfet = 1000;
//  for(let i = 1; i <= 10; i++){
//   console.log(`${i} kg = ${i * konfet}`);

//  }

//4-masala
// let konfet = 1000;
// for (let i = 1.2; i <= 2.01; i += 0.2) {
//   let kg = Number(i.toFixed(1));
//   console.log(`${kg} kg = ${kg * konfet}`);
// }


//5-masala
// let a = 4;
// let b = 8;
// let sum = 0;
// for(let i = a; i <= b; i++){
//  sum += i;

// }
// console.log(sum);


//6-masala
// let a = 4;
//  let b = 8;
//  let sum = 1;
//  for(let i = a; i <= b; i++){
//     sum *= i;

//  }
//  console.log(sum)

//7-masala
//  let a = 4;
//   let b = 8;
//   let sum = 0;
//   for(let i = a; i <= b; i++){
//      sum += i * i; 
//   }
//   console.log(sum)

//8-masala
// let n = 4;
// let sum = 0
// for(let i = 1; i <= n; i++){
//  sum += 1 / i;
// }
// console.log(sum);


//9-masala
//  let n = 4;
//  let product = 1;
//  for(let i = 1; i <= n; i++){
//   let kopaytma = (10 + i )/ 10;
//   product *= kopaytma;
//  }
//  console.log(product.toFixed(4));


//10-masala
  // let n = 4;
  // let sum = 0;
  // for(let i = 1; i <= 
 
//12-masala
  /*let n = 2;
  let a = 6;
  let daraja = 1;
  for(let i = 1; i <= n; i++){
  daraja *= a;2 * n - 1; i++){
  // sum += i;
  //  console.log(sum);
  // }
 
//11-masala
  // let n = 2;
  // let a = 6;
  // let sum = 1;
  // for(let i = 1; i <= n; i++){
  // sum *= a;
  //  console.log(sum);
  // }
   console.log(`${a}**${i} = ${daraja}`);
  }
  console.log(daraja);*/


//13-masala
//   let n = 2;
//   let a = 6;
//   let daraja = 1;
//   let yigindi = 1;
//   for(let i = 1; i <= n; i++){
//   daraja *= a;
//   yigindi += daraja;
//    console.log(`${a}**${i} = ${daraja}`);
  
//   }
// console.log("Yig'indi S =", yigindi);


//14-masala
// let n = 4;
// let factarial = 1;
// let sum = 0;
// for(let i = 1; i <= n; i++){
// factarial *= i;
// sum += factarial;
// }
// console.log("Yig'indi S =", sum);
 
 
//15-masala
// let N = 2;
// let K = 8;
// let sum = 0;
// for(let i = 1; i <= N; i++){
// let terma = 1;
// for(let j = 1; j <= K; j++){
//   terma += i
// }
// sum += terma
// }
// console.log("Yig'indi S =", sum);

//16-masala
// let N = 4;
// let sum = 0;
// for(let i = 1; i <= N; i++){
//  let  daraja = 1;
//   for(let j = 1; j <= i; j++){
//     daraja *= i;
//   }
//   sum += daraja;
// }
// console.log("Yig'indi S =", sum);


//17-masala
// let a = 2;
// let b = 6;
// let natija = "";
// let son = 1;
// for(let i = a; i <= b; i++){
//  for(let j = 1; j <= son; j++){
//   natija += i + "";
//  }
//   son++;
// }
// console.log(natija);


//18-masala
// let n = 6;
// let son = 0;
// let yigindi = 0;
// for(let i = 1; i <= n; i++){
//   if (n % i === 0) {
//     console.log(i);
//     son ++;
//     yigindi += i;
    
//   }
// }
// console.log("Bo'luvchilar soni:", son);
// console.log("Bo'luvchilar yig'indisi:", yigindi);


//19-masala
// let n = 7;
// let boluvchi = 0;
// for(let i = 1; i <= n; i++){
// if (n % i === 0) {
//   boluvchi++;
//   console.log(i);
// }
// }
// if (boluvchi === 2) {
//   console.log(n + " - tub son");
// } else {
//   console.log(n + " - tub son emas");
// }

//20-masala
// let N = 5;

// for (let i = 1; i <= N; i++) {
//   let qator = "";
//   for (let j = 1; j <= i; j++) {
//     qator += j + " "; 
//   }
//   console.log(qator.trim());
// }

//  while masalalari
//1-masala
// let a = 17;
// let b = 5;
// while (a >= b) {
//   a -= b;
// }
// console.log("Bo'sh qismi:", a);


//2-masala
//  let a = 17;
//  let b = 5;
//  let sum = 0
//  while (a >= b) {
//    a -= b;
//    sum ++;
//  }
//  console.log("Joylashtirilgan kesmalar soni:", sum); 
// console.log("Bo'sh qismi:", a);


//3-masala
//  let n = 27;
//  let sum = 1
//  while (sum < n) {
//    sum *= 3;

//  }
// if (sum === n) {
//   console.log("3 - ning darajasi");
// } else {
//   console.log("3 - ning darajasi emas");
// }


// let sum = 0;
// for(let i = 0; i <= 10; i++){
//   sum += i;
//   console.log(sum);
// }
 
// let son = 4;
// while(son <= 10) {
//   console.log(son);
  
//   son += 1;
// }
// console.log(son);

// let a = 2;
// do{
//   console.log(a);
//   a++;
// }while (a <= 10) {
//   console.log(a);
  
// }

// While masalalar
// 1-masala
// let A = 19;
// let B = 2;
// while (A >= B) {
//   A -= B;
// }
// console.log(`Bo'sh qisim = ${A}`);


// 2-masala
//  let A = 19;
//  let B = 2;
//  let count = 0
//  while (A >= B) {
//    A -= B;
//    count++;
//  }
//  console.log(`Joylashtirish mumkin bo'lgan kesmalar soni = ${count}`);

// 3-masala
// let n = 9;
// let daraja = 1;
// while (daraja < n) {
//   daraja *= 3;
// }
// if (daraja === n) {
//   console.log("3 - ning darajasi");
// } else {
//   console.log("3 - ning darajasi emas");
// }

// 4-masala
// let n = 26;
// let m = 4;
// let butun = 0;
// while (n >= m) {
//   n -= m;
//   butun++;
// }
// console.log(`Butun qism = ${butun}, Qoldiq = ${n}`);


// 5-masala
// 4-masala
// let n = 26;
// let m = 4;
// let butun = 0;
// while (n >= m) {
//   n -= m;
//   butun++;
// }
// console.log(`Butun qism = ${butun}, Qoldiq = ${n}`);


// 5-masala

 /*let n = 1359;
 let natija = "";
 while (n > 0) {
   let oxiriRaqam = n % 10
   natija += oxiriRaqam;
   n = Math.floor(n / 10)
 }
 console.log(`natija = ${natija}`);*/

// 6-masala

//  let n = 28;
// let yigindi = 0;
// let son = 0;
//  while (n > 0) {
//   let qoldiq = n % 10
//   yigindi += qoldiq
//   son++
//   n = Math.floor(n / 10);
//  }
// console.log(`Raqamlar yig'indisi: ${yigindi}, Raqamlar soni: ${son}`);



// 7-masala

//   let n = 28;
//  let son = false;
//   while (n > 0) {
//    let qoldiq = n % 10
//   if (qoldiq === 2) {
//     son = true;
//     break;
//   } 
//   n = Math.floor(n / 10);
//   }
//   if (son) {
//   console.log("2 raqami bor");
// } else {
//   console.log("2 raqami yo'q");
// }
 
// 8-masala

//   let n = 287;
//  let toq = false;
//   while (n > 0) {
//    let qoldiq = n % 10
//   if (qoldiq % 2 !== 0) {
//      toq = true;
//     break;
//   } 
//   n = Math.floor(n / 10);
//   }
//   if (toq) {
//   console.log("Toq raqam bor");
// } else {
//   console.log("Toq raqam yo'q");
// }
 

// 9-masala
// let n = 1345431;
// let aslSon = n;      
// let teskari = 0;

// while (n > 0) {
//   let qoldiq = n % 10;                  // oxirgi raqam
//   teskari = teskari * 10 + qoldiq;      // teskari songa qo'shish
//   n = Math.floor(n / 10);               // oxirgi raqamni olib tashlash
// }

// let palindrommi = aslSon === teskari;
// console.log(palindrommi); // true yoki false

// 10 masala
/*let n = 13;
let tubmi = true; 
let i = 2;       

while (i < n) {
  if (n % i === 0) { 
    tubmi = false;  
    break;           
  }
  i++;              
}

if (tubmi) {
  console.log("Tub son");
} else {
  console.log("Tub son emas");
}*/

// 1- usul
// let mevalar = ["banan", "olma", "shaftoli", "o'rik", "nok"];
// mevalar[2] ="qulpnoy";
// delete mevalar[2];
// console.log(mevalar);


// let ism =[];
// ism[8] = "Sultonali"
// console.log(ism);

// let rang = Array("OQ", "QIZIL", "YASHIL");
// let[a, b, c ] = rang;

// console.log(a , b, c);

// let a = [2, 3, 4, 5,];
// let b = [10, 40, 50, 60,];
// let c = a + b;
// //let natija = [...a, ...b];
// let natija = a.concat(b)
// console.log(natija);


// let sonlar = [2, 3, 4, 5, 6, 9, 7, 8];
// console.log(sonlar.at(2)); indexni chiqarish
// console.log(sonlar.toString());  stringga aylantirish
// console.log(sonlar.join());  stringga aylantirish
// sonlar.push(12) oxiriga qo'shish
// sonlar.pop()  oxiridan olish
// sonlar.unshift("Sultonali"); boshiga qoshish
// sonlar.shift() boshidan ayiradi
// console.log(sonlar);


//  QY - qiymat qaytaruvchi
//QYM - qiymat qaytarmaydigan

//﻿DARSDA KO’RILISHI KERAK BO’LGAN MASALALAR

// Func1
// function rectangle(a, b){
//   let S = a * b;
//   let P = 2 * (a + b);
//   console.log(`Yuzasi = ${S} \n Perimetri = ${P}`);
// }
// rectangle(6, 9);

// Func2
// function triangle(a) {
//   let S = ((Math.sqrt(3)/ 4) * (a ** 2)).toFixed(2);
//   let P = 3 * a;
//   console.log(`Yuzasi = ${S} \n Perimetri = ${P}`);
// }
//  triangle(6)

// Func3
// function  sum(n) {
//   let a = 0
//   for(let i = 1; i <= n; i++){
//   a += i;
//   console.log(i);
  
//   }
//   return a;
// }
// console.log(sum(10));

// Func4
// function  isSquare (k) {
//  if (k > 0) {
//   let ildiz = Math.sqrt(k);
//   return ildiz % 1 === 0
//  } else {
//   return false
//  }
// }
// console.log(isSquare(10)); 
// console.log(isSquare(25));


// // Func5
// function digitCount(k){
//   let count = 0;
//   while(k > 0) {
//     k = Math.floor(k / 10); 
//     count++;
//   } 
//   return count;
// }
// console.log(`Raqamlar soni = ${digitCount(8791)}`);

// // Func6
// function getDigitSum(n){
// let sum = 0;
// while ( n > 0) {
//   let  last = n % 10;
//   sum += last;
//   n = Math.floor(n / 10)
// }
// return sum
// }
// console.log(`Rqamlar yig'indisi ${getDigitSum(456)}`);

//Func7
// function  timeToHMS(T){
//  let H = Math.floor(T / 3600);
//  let M = Math.floor((T % 3600) / 60);
//  let S = T % 60;
//  let HH = String(H).padStart(2, "0");
//  let MM = String(M).padStart(2, "0");
//  let TT = String(S).padStart(2, "0");
//  return`${HH}:${MM}:${TT}`
// }
// console.log(timeToHMS(400));

//Func8
 /*function  timeToHMS(T){
  let H = Math.floor(T / 3600);
  let M = Math.floor((T % 3600) / 60);
  let S = T % 60;
  let HH = String(H).padStart(2, "0");
  let MM = String(M).padStart(2, "0");
  let TT = String(S).padStart(2, "0");
  return`${HH}:${MM}:${TT}`
 }
 function incTime(H, M, S){
  let  totals = H * 3600 + M *60 + S;
  totals = (totals + 1) % 86400;
  return timeToHMS(totals);
 }
console.log(incTime(0, 6, 40));
console.log(incTime(0, 6, 59));
console.log(incTime(1, 59, 59));
console.log(incTime(23, 59, 59));*/


// let ranglar = ["oq", "qizil", "yashil", "ko'k"];
// let [a, b, c, d] =ranglar;
// console.log(c, a, b, d);

// // spread operatori 2 ga bolinadi
// let a = [5, 6, 7, 8, 9];
// let b = [1, 2, 3, 4,];
// // let natija = [...b, ...a];// 3 ta nuqtali
// let natija = b.concat(a); // concat
// console.log(natija);


// let son = [1, 2, 3, 4, 5];
// let natija = son.reverse();// teskari
// let result = son.toReversed()// o'rniga qaytarish
// // console.log(natija);
// console.log(result);


// let sonlar   = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// // sonlar.fill("ali", "vali" , 2, 8)  fill qo'shadi va qirqadi
//  let arr = sonlar.splice(3, 6,  "sultonali", "ali"); slice ham qirqadi ham qoshadi

//  console.log(arr);
// console.log(sonlar);


// let sonlar   = [1, 2, 3,"ali", "ava" ,4, 5, 6, 7, 8, 9];
// let arr = sonlar.slice(5, 9);// qirqib berish
// console.log(arr);

// let sonlar   = [1, 2, 3,"ali", "ava" ,4, 5, 6, 7, 8, 9];
// let arr = sonlar.includes("alic");// bormi yo'mi chiqarib beradi natija true va false
// console.log(arr);


// let sonlar   = [1, 2, 3,"ali", 2 ,4, 5, 2, 1, 8, 9];
// let newArrs = sonlar.indexOf(2);  // boshidan hisoblaydi
// let newArr = sonlar.lastIndexOf(2); // oxiridan hisoblaydi
// console.log(newArrs);
// console.log(newArr);

// let a = [1, 2, 3, 4, 5];
// let b = [ "Ali", true, 8, false, 9];
// let newArr = a.concat(b, 5 , [6], "KALI"); // qo'shib beradi bir nechtasini
// console.log(newArr);

// 1-masala
// function rectangle(a, b){
//   let S = a * b;
//   let P = 2 * (a + b);
//    console.log(` Yuzasi = ${S} \n Primetri = ${P}`);
   
// }
//  rectangle (6, 9);

// 2-masala
function triangle(a){
  let S = ((Math.sqrt(3) /4) * (a ** 2)).toFixed(2);
  let P = 3 * a;
  console.log(`Yuzasi = ${S} \n Premetri = ${P}`);
  
}
triangle(6)