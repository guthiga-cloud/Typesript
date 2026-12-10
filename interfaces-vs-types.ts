

// ---------- TYPE ALIAS ----------
type UserId = string;
type Point = { x: number; y: number };
type Status = "active" | "inactive" | "pending";

// ---------- INTERFACE ----------
interface User {
  id: UserId;
  name: string;
  email: string;
}

interface Product {
  id: string;
  price: number;
  name: string;
}

// ---------- DIFFERENCES ----------

// 1. Interfaces can be extended (reopened)
interface User {
  age?: number;
}

// 2. Interfaces extend via `extends`
interface Admin extends User {
  role: "admin";
  permissions: string[];
}

// 3. Type aliases extend via intersection `&`
type AdminType = User & {
  role: "admin";
  permissions: string[];
};

// 4. Type aliases can represent ANY type
type StringOrNumber = string | number;
type Callback = (x: number) => void;
type Tuple = [string, number];

// 5. Interfaces CANNOT represent unions or primitives
// interface Bad extends string {} // error

// 6. Declaration merging — only interfaces support this
interface Config {
  url: string;
}
interface Config {
  timeout: number;
}
// Config now has both url and timeout

// 7. Type aliases can't be merged — duplicate names error
// type Config = { a: string };
// type Config = { b: number }; // error

// ---------- PRACTICAL EXAMPLES ----------

// Union type (only possible with `type`)
type ApiResponse =
  | { status: "success"; data: User }
  | { status: "error"; message: string };

function handleResponse(res: ApiResponse) {
  if (res.status === "success") {
    console.log(res.data.name);
  } else {
    console.log(res.message);
  }
}

// Interface for extendable public API
interface Repository<T> {
  get(id: string): T | null;
  save(item: T): void;
}

interface UserRepository extends Repository<User> {
  findByEmail(email: string): User | null;
}

// ---------- HYBRID: use both ----------
type Role = "admin" | "user" | "guest"; // union → type

interface Account {
  id: string;
  role: Role; // interface uses the union
  createdAt: Date;
}

// ---------- DEMO ----------
const admin: Admin = {
  id: "u1",
  name: "Alice",
  email: "alice@example.com",
  role: "admin",
  permissions: ["read", "write"],
  age: 30,
};

const point: Point = { x: 10, y: 20 };
const status: Status = "active";

console.log(admin);
console.log(point, status);

handleResponse({ status: "success", data: admin });