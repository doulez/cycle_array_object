//Задача 1
// function countEvenOdd(nums){
//     let obj = {
//         even: 0,
//         odd: 0,
//     }
//     let even  = 0;
//     let odd = 0;
//     nums.forEach(element => {
//         if(element % 2 === 0){
//             even++;
//         }else{
//             odd++;
//         }
//     });
//     obj.even = even;
//     obj.odd = odd;
//     return obj;
// }
// const nums = [1, 2, 3, 4, 5, 6];
// // Вызов:
// const result = countEvenOdd(nums);
// console.log(result)

//Задача 2
// function minMax(nums) {
//     let rez = {
//         min: 0,
//         max: 0,
//     }
//     if(nums.length === 0){
//         rez.min = null;
//         rez.max = null;
//     }
//     let sort_nums = [...nums].sort((a, b) => a-b)
//     rez.min = sort_nums[0];
//     rez.max = sort_nums[sort_nums.length - 1];
//     return rez;
// }
// const nums = [10, -3, 7, 0];
// // Вызов:
// const result = minMax(nums);
// console.log(result)

//Задача 3
// function wordFreq(words){
//     let new_arr = [];
//     let new_count = [];
//     for(let i = 0; i < words.length; i++){
//         let count = 0;
//         if(!new_arr.includes(words[i])){
//             new_arr.push(words[i]);
//         }else{
//             continue;
//         }
//         for(let j = 0; j < words.length; j++){
//             if(new_arr[i] == (words[j])){
//                 count++;
//             }
//         }
//         new_count.push(count);
//     }
//     let rez = {}
//     for(let i = 0; i < new_arr.length; i++){
//         rez[new_arr[i]] = new_count[i];
//     }
//     return rez;
// }
// const words = ['кот', 'пёс', 'кот', 'кот', 'пёс'];
// // Вызов:
// const result = wordFreq(words);
// // Ожидаемый результат:
// console.log(result);

//Задача 4
// function filterRange(nums, min, max){
//     return nums.filter((item)=>{
//         if(item >= min && item <= max){
//             return item;
//         }
//     })
// }
// const nums = [5, 1, 9, 3, 7];
// const min = 3;
// const max = 7;
// const result = filterRange(nums, min, max);
// console.log(result)

//Задача 5
// function sumByKey(items, key){
//     let sum = 0;
//     for(let i = 0; i < items.length; i++){
//         if(typeof items[i][key] === 'number'){
//             sum+=items[i][key];
//         }
//     }
//     return sum;
// }
// const items = [
//   { price: 100 },
//   { cost: 50 },
//   { price: 70 },
//   { price: 'NaN' }
// ];
// const key = 'price';
// // Вызов:
// const result = sumByKey(items, key);
// // Ожидаемый результат:
// console.log(result)

//Задача 6
// function manualReverse(arr){
//     for(let i = 0; i < arr.length; i++){
//         for(let j = i; j < arr.length; j++){
//             if(arr[i] < arr[j+1]){
//                 let temp = arr[i];
//                 arr[i] = arr[j+1];
//                 arr[j+1] = temp;
//             }
//         }
//     }
//     return arr;
// }
// const arr = [1, 2, 3, 4];
// // Вызов:
// const result = manualReverse(arr);
// // Ожидаемый результат:
// console.log(result)

//Задача 7
// function findByCriteria(arr, criteria){
//     for(let i = 0; i < arr.length; i++){
//         let item = arr[i];
//         let keyCriteria = Object.keys(criteria);
//         let count = 0;
//         for(let j = 0; j < keyCriteria.length; j++){
//             let key = keyCriteria[j];
//             if(item[key] == criteria[key]){
//                     count++;
//                 }
//             }
//             if(count == keyCriteria.length){
//                 return item
//             }
//         }
//         return null;
//     }
// const items = [
//   { name: 'A', type: 'tool', active: true },
//   { name: 'B', type: 'tool', active: false },
//   { name: 'C', type: 'part', active: true }
// ];
// const criteria = { type: 'tool', active: true };

// // Вызов:
// const result = findByCriteria(items, criteria);
// // Ожидаемый результат:
// console.log(result);

//Задача 8
// function groupBy(items, key){
//     const rez = {};
//     for(let item of items){
//         const keyValue = item[key];
//         if(!rez[keyValue]){
//             rez[keyValue] = [];
//         }
//         rez[keyValue].push(item)
//     }
//     return rez;
// }
// // Вход:
// const items = [
//   { city: 'Moscow', name: 'Иван' },
//   { city: 'SPb',    name: 'Оля' },
//   { city: 'Moscow', name: 'Анна' }
// ];
// const key = 'city';
// // Вызов:
// const result = groupBy(items, key);
// // Ожидаемый результат:
// console.log(result);

//Задача 9
// function isPalindrome(chars){
//     let new_arr = [...chars].reverse();
//     for(let i = 0; i < new_arr.length; i++){
//         if(chars[i] != new_arr[i]){
//             return "Не палиндром"
//         }
//     }
//     return "Палиндром"
// }
// const chars = ['т', 'о', 'п', 'о', 'т'];
// // Вызов:
// const result = isPalindrome(chars);
// // Ожидаемый результат:
// console.log(result);

//Задача 10
// function compactObject(obj){
//     let rez = {}
//     for(let key in obj){
//         if(obj[key]!==null && obj[key]!==undefined && obj[key]!==''){
//             rez[key] = obj[key];
//         }
//     }
//     return rez;
// }
// const obj = { a: 0, b: '', c: null, d: 'ok', e: undefined, f: false };
// // Вызов:
// const result = compactObject(obj);
// // Ожидаемый результат:
// console.log(result)

//Задача 11
// function intersection(arr1,arr2){
//     return arr1.filter((item)=>arr2.includes(item));
// }
// // Вход:
// const arr1 = [1, 2, 3, 4];
// const arr2 = [3, 4, 4, 5, 6];
// // Вызов:
// const result = intersection(arr1, arr2);
// // Ожидаемый результат:
// console.log(result);
//Задача 12
// function letterFrequency(strings){
//     let str_s = '';
//     let str_name = [];
//     let str_count = [];
//     let rez = {}
//     for (let i = 0; i < strings.length; i++) {
//         str_s += strings[i].toLowerCase();
//     }
//     for(let i = 0; i < str_s.length; i++){
//         if(!(str_name.includes(str_s[i]))){
//             str_name.push(str_s[i])
//         }
//     }
//     for(let i = 0; i<str_name.length; i++){
//         let count = 0;
//         for(let j = 0; j<str_s.length; j++){
//             if(str_name[i]==str_s[j]){
//                 count++;
//             }
//         }
//         str_count.push(count);
//     }
//     for(let i = 0; i<str_name.length; i++){
//         rez[str_name[i]] = str_count[i]; 
//     }
//     return rez;
// }
// const strings = ['Hello', 'World'];
// // Вызов:
// const result = letterFrequency(strings);
// // Ожидаемый результат:
// console.log(result)

//Задача 13
// function sumMatchingKeys(obj1, obj2){
//     let keys1 = Object.keys(obj1);
//     let keys2 = Object.keys(obj2);
//     let rez = {};

//     for(let i = 0; i < keys1.length; i++){
//         rez[keys1[i]] = obj1[keys1[i]];
//     }
//     for(let j = 0; j<keys2.length; j++){
//         if(rez[keys2[j]] !== undefined){
//             rez[keys2[j]] += obj2[keys2[j]];
//         }else{
//             rez[keys2[j]] = obj2[keys2[j]]
//         }
//     }
//     return rez;
// }
// // Вход:
// const obj1 = { a: 2, b: 3, c: 4 };
// const obj2 = { b: 5, c: 1, d: 7 };
// // Вызов:
// const result = sumMatchingKeys(obj1, obj2);
// // Ожидаемый результат:
// console.log(result);

//Задача 14
// function removeAll(arr, value){
//     for(let i = 0; i<arr.length; i++){
//         if(arr[i] == value){
//             arr.splice(i,1);
//         }
//     }
//     return arr;
// }
// // Вход:
// const arr = [1, 2, 3, 2, 4, 2];
// const value = 2;
// // Вызов:
// const result = removeAll(arr, value);
// // Ожидаемый результат:
// console.log(result)

//Задача 15
// function chunkArray(arr,size){
//     let arr_item = [];
//     let mas = [];
//     for(let i = 0; i<=arr.length; i++){
//         if(arr_item.length == size){
//             mas.push(arr_item);
//             arr_item = [];
//         }
//         arr_item.push(arr[i]);
//         if(i == arr.length-1 && arr_item.length<size){
//             mas.push(arr_item);
//             break;
//         }
//         }
//     return mas;
// }
// //Вход:
// const arr = [1, 2, 3, 4, 5];
// const size = 2;
// // Вызов:
// const result = chunkArray(arr, size);
// // Ожидаемый результат:
// console.log(result)

//Задача 16
// function invertObject(obj){
//     let key = Object.keys(obj);
//     let value = Object.values(obj);
//     let rez = {};
//     for(let i = 0; i<key.length; i++){
//         rez[value[i]] = key[i];
//     }
//     return rez;
// }
// // Вход:
// const obj = { a: 'x', b: 'y', c: 'z' };
// // Вызов:
// const result = invertObject(obj);
// // Ожидаемый результат:
// console.log(result);

//Задача 17
// function indexPositions(arr){
//     let rez = {}
//     let index = [];
//     for(let i = 0; i<arr.length; i++){
//         if(Object.keys(rez).includes(arr[i])){
//             continue;
//         }else{
//             index.push(i);
//         }
//         for(let j = i+1; j<arr.length; j++){
//             if(arr[i] == arr[j]){
//                 index.push(j);
//             }
//         }
//         rez[arr[i]] = index;
//         index = [];
//     }
//     return rez;
// }
// // Вход:
// const arr = ['a', 'b', 'a', 'c', 'b', 'a'];
// // Вызов
// const result = indexPositions(arr);
// // Ожидаемый результат:
// console.log(result)