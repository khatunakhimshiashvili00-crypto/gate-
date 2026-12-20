const age = 17;
const isMember = true;
const itemCount = 7;
const baseFee = 3;
const entryFee = 10;
const bundleSize = 4;
const coinsText = "25";



const isAdult = age >= 18;
// i think coming false is correct because age is 17 which is less than 18
console.log(isAdult); //false 

const hasDiscaunt = isMember && itemCount >= bundleSize;

// i think coming true is correct because isMember is true and itemCount is 7 which is greater than bundleSize which is 4
console.log(itemCount); //true

const frwwEntry = isAdult || itemCount;
// i think coming true is correct because hasDiscaount is true and isAdult is false but we are using OR operator so it will return true
console.log(frwwEntry); //true

const itemsFee = itemCount * baseFee;
// i think coming 21 is correct because itemCount is 7 and baseFee is 3 so 7*3 = 21
console.log(itemsFee); //21

const leftover = coinsText - itemsFee;
// i think coming 4 is correct because coinsText is 25 and itemsFee is 21 so 25-21 = 4
console.log(leftover); //4

const fullBundles = Math.floor(itemCount / bundleSize);
// i think coming 1 is correct because itemCount is 7 and bundleSize is 4 so 7/4 = 1.75 and Math.floor will round it down to 1
console.log(fullBundles); //1

const totalFee = (fullBundles * entryFee) + itemsFee;
// i think coming 31 is correct because fullBundles is 1 and entryFee is 10 so 1*10 = 10 and itemsFee is 21 so 10+21 = 31
console.log(totalFee); //31

const isEvenVount = itemCount % 2 === 0;
// i think coming false is correct because itemCount is 7 and 7%2 = 1 which is not equal to 0 so it will return false
console.log(isEvenVount); //false



console.log(Number(age));


console.log(String(baseFee));

console.log(parseInt ("12.9"));







console.log(coinsText + 5); //255

const coinsNumber = Number(coinsText);
console.log(coinsNumber + 5); //30



console.log(String(itemCount)); // "7"


console.log(parseInt(coinsText)); // 25



console.log(age === baseFee);
// true

console.log(isMember === entryFee);
//true

