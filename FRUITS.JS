const fruits = new Map([
   ['apples', 500],
   ['banana',500],
   ['oranges', 500]

]);

console.log(fruits.values());

fruits.set('banana', 600);
fruits.set('orange', 600);
console.log(fruits);


console.log(fruits.get('banana'));
console.log(fruits.get('orange'));