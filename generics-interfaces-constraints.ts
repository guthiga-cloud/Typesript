// Day 07: Generics - Interfaces & Constraints

// ---------- GENERIC INTERFACES ----------
interface Box<T> {
  value: T;
}

const stringBox: Box<string> = { value: "hello" };
const numberBox: Box<number> = { value: 42 };

// ---------- GENERIC WITH MULTIPLE PARAMS ----------
interface Pair<A, B> {
  first: A;
  second: B;
}

const p: Pair<string, number> = { first: "age", second: 25 };

// ---------- GENERIC REPOSITORY PATTERN ----------
interface Repository<T> {
  get(id: string): T | null;
  getAll(): T[];
  save(item: T): void;
  delete(id: string): boolean;
}

interface User {
  id: string;
  name: string;
  email: string;
}

// In-memory implementation
class InMemoryUserRepo implements Repository<User> {
  private users = new Map<string, User>();

  get(id: string): User | null {
    return this.users.get(id) ?? null;
  }

  getAll(): User[] {
    return [...this.users.values()];
  }

  save(user: User): void {
    this.users.set(user.id, user);
  }

  delete(id: string): boolean {
    return this.users.delete(id);
  }
}

// ---------- CONSTRAINTS: T extends X ----------
// Only allow types that have a `length` property
function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}

// Constraint: must have an `id` field
function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

// ---------- KEYOF CONSTRAINT ----------
// K must be a key of T — result type is T[K]
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

function setProperty<T, K extends keyof T>(obj: T, key: K, value: T[K]): void {
  obj[key] = value;
}

// ---------- CONDITIONAL CONSTRAINT (advanced preview) ----------
// T must be a type whose elements are numbers
function sumArray<T extends number[]>(arr: T): number {
  return arr.reduce((acc, n) => acc + n, 0);
}

// ---------- DEFAULT TYPE PARAMETERS ----------
interface ApiResponse<T = unknown> {
  data: T;
  status: number;
  error?: string;
}

const res1: ApiResponse = { data: null, status: 200 };       // T = unknown
const res2: ApiResponse<User> = { data: user, status: 200 };

// ---------- GENERIC CLASSES ----------
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  get size(): number {
    return this.items.length;
  }
}

const stringStack = new Stack<string>();
stringStack.push("a");
stringStack.push("b");
console.log(stringStack.pop());   // b

const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
console.log(numberStack.peek());  // 2

// ---------- CONSTRAINTS WITH INTERFACES ----------
interface Identifiable {
  id: string;
}

interface Timestamped {
  createdAt: Date;
}

// T must satisfy BOTH via intersection in constraint
function logEntity<T extends Identifiable & Timestamped>(entity: T): void {
  console.log(`[${entity.id}] created at ${entity.createdAt.toISOString()}`);
}

// ---------- PRACTICAL: TYPED EVENT EMITTER ----------
type EventMap = {
  userCreated: { id: string; name: string };
  userDeleted: { id: string };
  orderPlaced: { orderId: string; total: number };
};

class EventEmitter<E extends Record<string, unknown>> {
  private handlers: { [K in keyof E]?: Array<(payload: E[K]) => void> } = {};

  on<K extends keyof E>(event: K, handler: (payload: E[K]) => void): void {
    (this.handlers[event] ??= []).push(handler);
  }

  emit<K extends keyof E>(event: K, payload: E[K]): void {
    this.handlers[event]?.forEach((fn) => fn(payload));
  }
}

const emitter = new EventEmitter<EventMap>();
emitter.on("userCreated", (payload) => console.log("created:", payload.name));
emitter.emit("userCreated", { id: "u1", name: "Alice" });
// emitter.emit("userCreated", { id: "u1" }); // error — missing name

// ---------- DEMO ----------
const user: User = { id: "u1", name: "Alice", email: "a@x.com" };

const repo = new InMemoryUserRepo();
repo.save(user);
console.log(repo.get("u1"));
console.log(repo.getAll());

console.log(getLength("hello"));
console.log(getLength([1, 2, 3]));

console.log(findById([user], "u1"));
console.log(getProperty(user, "name"));
console.log(setProperty(user, "name", "Alicia"));
console.log(sumArray([1, 2, 3, 4]));

console.log(res1, res2);