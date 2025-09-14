//json string to object
const jsonString='{"name":"John","age":30,"city":"New York"}';
const jasonObject=JSON.parse(jsonString);
console.log(jasonObject.name);
//object to json string
const objectToString={name:"Alice",age:25};
const jasinStringified=JSON.stringify(objectToString);
console.log(jasinStringified);
console.log(typeof jasinStringified);
