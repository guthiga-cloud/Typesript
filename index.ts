// Day 01: TypeScript Types Basics
// Primitives, Arrays, Tuples, Objects

// ---------- PRIMITIVES ----------
let username: string = "alice";
let age: number = 25;
let isActive: boolean = true;
let nothing: null = null;
let notDefined: undefined = undefined;
let bigNum: bigint = 9007199254740991n;
let sym: symbol = Symbol("id");

// Type inference
let inferredString = "hello"; // type: string

// ---------- ARRAYS ----------
const numbers: number[] = [1, 2, 3];
const names: Array<string> = ["a", "b"];
const mixed: (string | number)[] = ["a", 1, "b", 2];

// Readonly array
const fixed: readonly number[] = [1, 2, 3];

// ---------- TUPLES ----------
const user: [string, number] = ["alice", 25];

// Named tuples
const point: [x: number, y: number] = [10, 20];

// Optional tuple elements
const response: [number, string?] = [200];
const response2: [number, string?] = [200, "OK"];

// ---------- OBJECTS ----------
const person: { name: string; age: number } = {
  name: "Bob",
  age: 30,
};

// Optional property
const config: { url: string; timeout?: number } = {
  url: "https://api.example.com",
};

// Readonly properties
const constant: { readonly id: number } = { id: 1 };

// ---------- ANY vs UNKNOWN ----------
let anything: any = 42;
anything = "now a string";

let safe: unknown = 42;
if (typeof safe === "number") {
  safe.toFixed(2);
}

// ---------- ANNOTATION vs INFERENCE ----------
const count = 5;

function greet(name: string, age: number): string {
  return `Hello ${name}, you are ${age}`;
}

console.log(greet("Alice", 25));
console.log(user, point, person);