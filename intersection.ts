

// ---------- UNION TYPES ----------
// A value can be ONE of several types (OR)
type ID = string | number;
type Status = "active" | "inactive" | "pending";
type Nullable<T> = T | null;

let userId: ID = "abc123";
userId = 42; // also valid

// Union with objects
type Cat = { meow: () => void };
type Dog = { bark: () => void };
type Pet = Cat | Dog;

// Must narrow before accessing type-specific members
function makeSound(pet: Pet) {
  if ("meow" in pet) {
    pet.meow();
  } else {
    pet.bark();
  }
}

// ---------- INTERSECTION TYPES ----------
// A value must satisfy ALL types (AND)
type Nameable = { name: string };
type Ageable = { age: number };
type Person = Nameable & Ageable;

const person: Person = {
  name: "Alice",
  age: 30,
};

// Combining interfaces via intersection
interface HasId {
  id: string;
}
interface HasTimestamps {
  createdAt: Date;
  updatedAt: Date;
}
type Entity = HasId & HasTimestamps;

const entity: Entity = {
  id: "e1",
  createdAt: new Date(),
  updatedAt: new Date(),
};

// ---------- UNION vs INTERSECTION ----------
// Union:  A | B  → value satisfies A OR B (broader)
// Intersection: A & B → value satisfies A AND B (narrower)

type A = { a: string };
type B = { b: number };

type UnionAB = A | B;   // { a: string } OR { b: number }
type InterAB = A & B;   // { a: string } AND { b: number }

const u1: UnionAB = { a: "hi" };         // valid
const u2: UnionAB = { b: 1 };            // valid
const u3: UnionAB = { a: "hi", b: 1 };   // valid (satisfies both)

const i1: InterAB = { a: "hi", b: 1 };   // valid
// const i2: InterAB = { a: "hi" };      // error — missing b

// ---------- PRACTICAL: DISCRIMINATED UNIONS ----------
// A tagged union — the `type` field tells TS which branch we're in
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rectangle"; width: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.side ** 2;
    case "rectangle":
      return shape.width * shape.height;
  }
}

// ---------- PRACTICAL: API RESPONSE ----------
type Success<T> = { ok: true; data: T };
type Failure = { ok: false; error: string };
type Result<T> = Success<T> | Failure;

function unwrap<T>(result: Result<T>): T {
  if (!result.ok) throw new Error(result.error);
  return result.data;
}

// ---------- COMBINING BOTH ----------
type WithMeta = { id: string; createdAt: Date };
type User = WithMeta & { name: string };
type Post = WithMeta & { title: string; body: string };
type FeedItem = User | Post;

function display(item: FeedItem): string {
  return "name" in item ? item.name : item.title;
}

// ---------- DEMO ----------
console.log(userId);                          // 42
console.log(person);                          // { name: 'Alice', age: 30 }
console.log(area({ kind: "circle", radius: 5 }));
console.log(area({ kind: "square", side: 4 }));
console.log(area({ kind: "rectangle", width: 3, height: 7 }));

const r1: Result<string> = { ok: true, data: "hello" };
const r2: Result<string> = { ok: false, error: "not found" };
console.log(unwrap(r1));                      // hello