export type User = {
    id: number;
    name: string;
    email: string;
    age: number;
    role: string;
};

export const users: User[] = [
    { id: 1, name: "John Doe", email: "john@example.com", age: 28, role: "admin" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", age: 34, role: "user" },
    { id: 3, name: "Alice Johnson", email: "alice@example.com", age: 22, role: "user" },
    { id: 4, name: "Bob Brown", email: "bob@example.com", age: 45, role: "manager" },
    { id: 5, name: "Charlie Wilson", email: "charlie@example.com", age: 30, role: "admin" },
];