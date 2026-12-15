
// ---------- NUMERIC ENUM ----------
// Auto-incremented from 0 unless specified
enum Direction {
  Up,      // 0
  Down,    // 1
  Left,    // 2
  Right,   // 3
}

// Custom values
enum Status {
  Pending = 100,
  Active = 200,
  Closed = 300,
}

// ---------- STRING ENUM ----------
enum Role {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST",
}

function describeRole(role: Role): string {
  switch (role) {
    case Role.Admin:
      return "Full access";
    case Role.User:
      return "Limited access";
    case Role.Guest:
      return "Read only";
  }
}

// ---------- CONST ENUM ----------
// Inlined at compile time — better for performance
const enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE",
}

const c: Color = Color.Red;

// ---------- LITERAL TYPES ----------
// A specific value as a type
type Yes = "yes";
type No = "no";
type Answer = Yes | No;

const a: Answer = "yes";

// Numeric literals
type Dice = 1 | 2 | 3 | 4 | 5 | 6;

function roll(d: Dice): Dice {
  return d;
}

// Boolean literals
type AlwaysTrue = true;

// ---------- STRING LITERAL UNIONS (preferred over enums) ----------
type Direction2 = "up" | "down" | "left" | "right";

function move(dir: Direction2): void {
  console.log(`Moving ${dir}`);
}

// ---------- TEMPLATE LITERAL TYPES ----------
type EventName = `on${Capitalize<string>}`;
type HttpGet = `GET /${string}`;

const getUsers: HttpGet = "GET /users"; // valid
// const bad: HttpGet = "POST /users";  // error

// ---------- COMBINING LITERALS ----------
type Size = "sm" | "md" | "lg";
type ButtonVariant = "primary" | "secondary" | "danger";

interface ButtonProps {
  size: Size;
  variant: ButtonVariant;
  label: string;
}

const btn: ButtonProps = {
  size: "md",
  variant: "primary",
  label: "Click me",
};

// ---------- ENUM vs UNION: WHICH TO USE? ----------
// Enum: good when you need a runtime object with reverse mapping
// Literal union: preferred in modern TS — smaller, tree-shakeable, better DX

// Enum example with reverse lookup
console.log(Direction.Up);       // 0
console.log(Direction[0]);       // "Up"

// Literal union — no runtime overhead
const d: Direction2 = "up";

// ---------- PRACTICAL: STATE MACHINE ----------
type LoadingState = "idle" | "loading" | "success" | "error";

interface AppState {
  status: LoadingState;
  data?: unknown;
  error?: string;
}

function render(state: AppState): string {
  switch (state.status) {
    case "idle":
      return "Waiting...";
    case "loading":
      return "Loading...";
    case "success":
      return "Done";
    case "error":
      return `Failed: ${state.error}`;
  }
}

// ---------- DEMO ----------
console.log(describeRole(Role.Admin));           // Full access
console.log(describeRole(Role.Guest));           // Read only
console.log(Direction.Up, Direction[0]);         // 0 "Up"
console.log(Status.Active);                      // 200
console.log(c);                                  // "RED"
console.log(roll(4));                            // 4
move("left");                                    // Moving left
console.log(getUsers);                           // GET /users
console.log(btn);                                // { size: 'md', ... }
console.log(render({ status: "loading" }));      // Loading...