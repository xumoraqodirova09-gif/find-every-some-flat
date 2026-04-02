// JavaScript Array Methods (some, every, find, flat) -
// Masalalar
// 1. ['inactive', 'inactive', 'active', 'inactive'] -> Kamida bitta 'active' bor-yo‘qligini tekshiring.
// let arr = ["inactive", "inactive", "active", "inactive"];
// let res = arr.some((item) => item === "active");
// console.log(res);
// =====================================================================
// 2. [2, 5, 10, -3, 8] -> Barcha sonlar musbat (>0) ekanligini tekshiring.
// let arr = [2, 5, 10, -3, 8];
// let res = arr.every((item) => item > 0);
// console.log(res);
// =====================================================================
// 3. ['user@gmail.com', 'test@yahoo.com', 'admin@company.com'] -> '@company.com' bilan
// tugaydigan emailni toping.
// let arr=['user@gmail.com', 'test@yahoo.com', 'admin@company.com'];
// let res=arr.find(email => email.endsWith('@company.com'));
// 4. [1, [5, 10], [20, [50]], 3] -> flat qilib eng katta sonni toping.
// let arr=[1, [5, 10], [20, [50]], 3];
// let res=arr.flat(infinity).Math.max(...arr);
// console.log(res);
// =====================================================================
// 5. ['hello', 'worlds', 'javascript'] -> Barcha stringlar uzunligi 5 dan katta ekanligini tekshiring.
// let arr=['hello', 'worlds', 'javascript'];
// let res=arr.every((item) => item.length > 5);
// console.log(res);
// =====================================================================
// 6. [120, 450, 30, 999, 200] -> Narxi 50 dan kichik product bor-yo‘qligini tekshiring.
// let arr=[120, 450, 30, 999, 200];
// let res=arr.some((item) => item < 50);
// console.log(res);
// =======================================================================
// 7. [5, 10, -2, 8, -1] -> Birinchi manfiy sonni toping.
// let arr=[5, 10, -2, 8, -1];
// let res=arr.find((item)=>item<0);
// console.log(res);
// =======================================================
// 8. [2, [4, 6], [8, [10, 3]]] -> flat qilib toq son bor-yo‘qligini tekshiring.
// let arr=[2, [4, 6], [8, [10, 3]]];
// let res=arr.flat(Infinity).some((item)=> item%2===1);
// console.log(res);
// ========================================================
// 9. [2, 4, 6, 8, 10] -> Barcha sonlar juft ekanligini tekshiring.
// let arr=[2, 4, 6, 8, 10];
// let res=arr.every((item)=> item%2===0);
// console.log(res);
// ===========================================================
// 10. [10, 50, 99, 120, 30] -> 100 dan katta birinchi sonni toping.
// let arr=[10, 50, 99, 120, 30];
// let res=arr.find((item)=> item>100);
// console.log(res);
// ==================================================
// Bonus: [1, [2, 3], [4, [5, 6, [7]]]] -> flat qilib barcha sonlar 0 dan katta ekanligini tekshiring va 5 dan
// katta birinchi sonni toping.
// let arr=[1, [2, 3], [4, [5, 6, [7]]]];
// let res=arr.flat(Infinity).every((item)=> item>0).find((item)=> item>5);
// console.log(res);
