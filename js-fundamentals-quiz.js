// 1. ARRAY OF GAMBIAN REGIONS
const regions = ["REGION 1", "REGION 2", "REGION 3", "REGION 4", "REGION 5"];

console.log("REGIONS:", regions);

// 2. OBJECT REPRESENTING TAXI FARE
const taxiFare = {
  id: 1,
  from: "REGION 1",
  to: "REGION 2",
  vehicle: "Taxi",
  price: 15
};

console.log("Taxi Fare:", taxiFare);

// 3. ARRAY OF FARE OBJECTS
const fares = [
  { id: 1, from: "REGION 1", to: "REGION 2", vehicle: "Taxi", price: 15 },
  { id: 2, from: "REGION 2", to: "REGION 1", vehicle: "Bus", price: 12 },
  { id: 3, from: "Bakau", to: "Serekunda", vehicle: "Gelegele", price: 8 }
];

// 4. ARRAY METHODS

// .map() -> get all prices
const prices = fares.map(f => f.price);
console.log("Prices:", prices);

// .filter() -> fares under D20
const cheapFares = fares.filter(f => f.price < 20);
console.log("Fares under D20:", cheapFares);

// .find() -> specific fare
const specificFare = fares.find(f => f.vehicle === "Taxi");
console.log("Taxi Fare Found:", specificFare);

// 5. TEMPLATE LITERALS
const message = `Fare from ${taxiFare.from} to ${taxiFare.to} by ${taxiFare.vehicle} costs D${taxiFare.price}`;

console.log(message);

