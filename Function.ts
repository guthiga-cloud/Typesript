
// ---------- BASIC FUNCTION ----------
function add(a: number, b: number): number {
  return a + b;
}

// Arrow function
const multiply = (a: number, b: number): number => a * b;

// ---------- OPTIONAL PARAMETERS ----------
// `?` marks a param as optional — must come after required params
function greet(name: string, title?: string): string {
  return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;
}

// ---------- DEFAULT PARAMETERS ----------
function createUser(name: string, role: string = "user") {
  return { name, role };
}

// ---------- REST PARAMETERS ----------
function sum(...nums: number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}

// ---------- RETURN TYPES ----------
// void — function returns nothing
function log(message: string): void {
  console.log(message);
}

// never — function never returns (throws or infinite loop)
function fail(message: string): never {
  throw new Error(message);
}

// ---------- FUNCTION TYPES ----------
// Type alias for a function signature
type MathOp = (a: number, b: number) => number;

const subtract: MathOp = (a, b) => a - b;
const divide: MathOp = (a, b) => a / b;

// Function as parameter (callback)
function apply(a: number, b: number, op: MathOp): number {
  return op(a, b);
}

// ---------- FUNCTION OVERLOADS ----------
// Multiple signatures for the same implementation
function format(value: string): string;
function format(value: number): string;
function format(value: boolean): string;
function format(value: string | number | boolean): string {
  if (typeof value === "string") return value.toUpperCase();
  if (typeof value === "number") return value.toFixed(2);
  return value ? "YES" : "NO";
}

// ---------- THIS PARAMETER ----------
// Explicit `this` typing helps catch mistakes
function double(this: { value: number }): number {
  return this.value * 2;
}

const obj = { value: 5, double };
console.log(obj.double()); // 10

// ---------- GENERIC FUNCTION (preview for Day 6) ----------
function identity<T>(value: T): T {
  return value;
}

// ---------- DEMO ----------
console.log(add(2, 3));                     // 5
console.log(greet("Alice"));                 // Hello, Alice
console.log(greet("Alice", "Dr."));          // Hello, Dr. Alice
console.log(createUser("Bob"));              // { name: 'Bob', role: 'user' }
console.log(createUser("Bob", "admin"));     // { name: 'Bob', role: 'admin' }
console.log(sum(1, 2, 3, 4));                // 10
console.log(apply(10, 4, subtract));         // 6
console.log(apply(10, 4, divide));           // 2.5
console.log(format("hello"));                // HELLO
console.log(format(3.14159));                // 3.14
console.log(format(true));                   // YES
console.log(identity<number>(42));           // 42
console.log(identity("hello"));              // hello