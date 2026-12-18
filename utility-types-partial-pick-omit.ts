// Day 08: Utility Types - Partial, Required, Pick, Omit

// ---------- BASE TYPE ----------
interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  bio?: string;
}

// ---------- PARTIAL<T> ----------
// All properties optional
type PartialUser = Partial<User>;

const update1: PartialUser = { name: "Alice" };
const update2: PartialUser = { email: "a@x.com", age: 30 };

// Real-world: update function
function updateUser(id: string, changes: Partial<User>): User {
  const existing: User = {
    id,
    name: "Old",
    email: "old@x.com",
    age: 0,
  };
  return { ...existing, ...changes, id }; // id can't be overridden
}

// ---------- REQUIRED<T> ----------
// All properties required (removes optionality)
type FullUser = Required<User>;

const full: FullUser = {
  id: "u1",
  name: "Alice",
  email: "a@x.com",
  age: 30,
  bio: "dev", // now required because bio was optional
};

// Real-world: config with defaults filled in
interface Options {
  retries?: number;
  timeout?: number;
  verbose?: boolean;
}

type RequiredOptions = Required<Options>;

const opts: RequiredOptions = {
  retries: 3,
  timeout: 5000,
  verbose: false,
};

// ---------- PICK<T, K> ----------
// Subset of properties
type UserPreview = Pick<User, "id" | "name">;

const preview: UserPreview = { id: "u1", name: "Alice" };

// Real-world: API payloads
type CreateUserInput = Pick<User, "name" | "email">;
const newUser: CreateUserInput = { name: "Bob", email: "b@x.com" };

// ---------- OMIT<T, K> ----------
// Everything EXCEPT specified properties
type PublicUser = Omit<User, "email">;

const pub: PublicUser = {
  id: "u1",
  name: "Alice",
  age: 30,
};

// Real-world: server response (omit sensitive fields)
type UserWithoutPassword<T> = Omit<T, "password">;

interface DbUser {
  id: string;
  name: string;
  email: string;
  password: string;
}

type SafeUser = UserWithoutPassword<DbUser>;

const safe: SafeUser = { id: "u1", name: "Alice", email: "a@x.com" };
// safe.password // error — can't access

// ---------- COMBINING UTILITY TYPES ----------
// Pick + Partial → patch payloads
type UserPatch = Partial<Pick<User, "name" | "email" | "bio">>;

const patch: UserPatch = { name: "Alicia" };

// Omit + Required → strict update
type StrictUpdate = Required<Omit<User, "id">>;

const strict: StrictUpdate = {
  name: "Alice",
  email: "a@x.com",
  age: 30,
  bio: "dev",
};

// Pick + Partial + generic wrapper
function patch<T, K extends keyof T>(
  obj: T,
  changes: Partial<Pick<T, K>>
): T {
  return { ...obj, ...changes };
}

// ---------- PRACTICAL PATTERNS ----------

// 1. API create/update types from one model
interface Post {
  id: string;
  title: string;
  body: string;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}

type CreatePost = Omit<Post, "id" | "createdAt" | "updatedAt">;
type UpdatePost = Partial<Omit<Post, "id" | "authorId" | "createdAt">>;
type PostSummary = Pick<Post, "id" | "title">;

const create: CreatePost = {
  title: "Hello",
  body: "World",
  authorId: "u1",
};

const update: UpdatePost = { title: "Updated" };

// 2. DTO pattern
interface Order {
  id: string;
  items: Array<{ sku: string; qty: number }>;
  total: number;
  status: "pending" | "paid" | "shipped";
}

type OrderListItem = Pick<Order, "id" | "total" | "status">;
type OrderInput = Omit<Order, "id" | "status">;

// ---------- DEMO ----------
const u: User = {
  id: "u1",
  name: "Alice",
  email: "a@x.com",
  age: 30,
};

console.log(update1, update2);
console.log(updateUser("u1", { name: "Alicia" }));
console.log(full);
console.log(opts);
console.log(preview);
console.log(newUser);
console.log(pub);
console.log(safe);
console.log(patch);
console.log(strict);
console.log(patch(u, { name: "Alicia", email: "alicia@x.com" }));
console.log(create, update);