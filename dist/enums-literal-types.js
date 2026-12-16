"use strict";
// ---------- NUMERIC ENUM ----------
// Auto-incremented from 0 unless specified
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
// Custom values
var Status;
(function (Status) {
    Status[Status["Pending"] = 100] = "Pending";
    Status[Status["Active"] = 200] = "Active";
    Status[Status["Closed"] = 300] = "Closed";
})(Status || (Status = {}));
// ---------- STRING ENUM ----------
var Role;
(function (Role) {
    Role["Admin"] = "ADMIN";
    Role["User"] = "USER";
    Role["Guest"] = "GUEST";
})(Role || (Role = {}));
function describeRole(role) {
    switch (role) {
        case Role.Admin:
            return "Full access";
        case Role.User:
            return "Limited access";
        case Role.Guest:
            return "Read only";
    }
}
const c = "RED" /* Color.Red */;
const a = "yes";
function roll(d) {
    return d;
}
function move(dir) {
    console.log(`Moving ${dir}`);
}
const getUsers = "GET /users"; // valid
const btn = {
    size: "md",
    variant: "primary",
    label: "Click me",
};
// ---------- ENUM vs UNION: WHICH TO USE? ----------
// Enum: good when you need a runtime object with reverse mapping
// Literal union: preferred in modern TS — smaller, tree-shakeable, better DX
// Enum example with reverse lookup
console.log(Direction.Up); // 0
console.log(Direction[0]); // "Up"
// Literal union — no runtime overhead
const d = "up";
function render(state) {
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
console.log(describeRole(Role.Admin)); // Full access
console.log(describeRole(Role.Guest)); // Read only
console.log(Direction.Up, Direction[0]); // 0 "Up"
console.log(Status.Active); // 200
console.log(c); // "RED"
console.log(roll(4)); // 4
move("left"); // Moving left
console.log(getUsers); // GET /users
console.log(btn); // { size: 'md', ... }
console.log(render({ status: "loading" })); // Loading...
