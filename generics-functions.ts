
// ---------- WHY GENERICS ----------
// Without generics, you lose type info or duplicate code
function firstAny(arr: any[]): any {
  return arr[0];
}

function firstString(arr: string[]): string {
  return arr[0];
}

function firstNumber(arr: number[]): number {
  return arr[0];
}

// With generics, one function works for all types safely
function first<T>(arr: T[]): T {
  return arr[0];
}

// ---------- BASIC GENERIC FUNCTION ----------
function identity<T>(value: T): T {
  return value;
}

const a = identity("hello");   // type: string
const b = identity(42);        // type: number
const c = identity({ x: 1 });  // type: { x: number }

// ---------- MULTIPLE TYPE PARAMETERS ----------
function pair<A, B>(first: A, second: B): [A, B] {
  return [first, second];
}

const p1 = pair("age", 25);       // [string, number]
const p2 = pair(1, true);         // [number, boolean]

// ---------- GENERIC WITH CONSTRAINTS (preview) ----------
function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}

getLength("hello");      // 5
getLength([1, 2, 3]);    // 3
// getLength(42);        // error — number has no length

// ---------- KEYOF CONSTRAINT (preview of Day 7) ----------
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { name: "Alice", age: 30 };
const name = getProperty(user, "name"); // type: string
const age = getProperty(user, "age");   // type: number
// getProperty(user, "email");          // error

// ---------- GENERIC ARROW FUNCTIONS ----------
// <T> before params
const wrap = <T>(value: T): T[] => [value];

// In .tsx files (React), use a trailing comma to disambiguate from JSX:
// const wrap = <T,>(value: T): T[] => [value];

// ---------- GENERIC WITH DEFAULT TYPE ----------
function makeBox<T = string>(value: T): { value: T } {
  return { value };
}

const box1 = makeBox("hi");    // { value: string }
const box2 = makeBox<number>(5); // { value: number }

// ---------- INFERENCE IN PRACTICE ----------
// TS infers T from arguments — you rarely need to specify it
const nums = [1, 2, 3];
const firstNum = first(nums);   // inferred number, no <number> needed

// ---------- PRACTICAL EXAMPLES ----------
// 1. Filter by predicate
function filterItems<T>(items: T[], predicate: (item: T) => boolean): T[] {
  return items.filter(predicate);
}

const words = ["apple", "banana", "cherry"];
const longWords = filterItems(words, (w) => w.length > 5);

// 2. Map to a new shape
function mapItems<T, U>(items: T[], fn: (item: T) => U): U[] {
  return items.map(fn);
}

const lengths = mapItems(words, (w) => w.length); // number[]

// 3. Pluck a property
function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];
const ids = pluck(users, "id");       // number[]
const names = pluck(users, "name");   // string[]

// 4. Group by key
function groupBy<T, K extends string | number | symbol>(
  items: T[],
  getKey: (item: T) => K
): Record<K, T[]> {
  return items.reduce((acc, item) => {
    const key = getKey(item);
    (acc[key] ??= []).push(item);
    return acc;
  }, {} as Record<K, T[]>);
}

const grouped = groupBy(users, (u) => u.id > 1 ? "late" : "early");

// ---------- DEMO ----------
console.log(first([1, 2, 3]));                    // 1
console.log(first(["a", "b"]));                   // a
console.log(identity("hello"));                    // hello
console.log(pair("age", 25));                      // [ 'age', 25 ]
console.log(getLength("hello"));                   // 5
console.log(getLength([1, 2, 3]));                 // 3
console.log(name, age);                            // Alice 30
console.log(wrap(5));                              // [ 5 ]
console.log(box1);                                 // { value: 'hi' }
console.log(longWords);                            // [ 'banana', 'cherry' ]
console.log(lengths);                              // [ 5, 6, 6 ]
console.log(ids, names);                           // [ 1, 2 ] [ 'Alice', 'Bob' ]
console.log(grouped);                              // { early: [...], late: [...] }