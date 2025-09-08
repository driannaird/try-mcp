export const todos: string[] = ["Belajar Rust", "Baca dokumentasi MCP"]; 

export function addTodo(task: string) {
  todos.push(task);
}
