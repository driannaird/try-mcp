# Project Title: Try MCP

This project is a simple Express server that manages a list of todos. It provides two endpoints for interacting with the todo list.

## Files

- **server.ts**: Sets up an Express server with endpoints for listing and adding todos.
- **tsconfig.json**: TypeScript configuration file specifying compiler options.
- **package.json**: npm configuration file listing dependencies and scripts.
- **README.md**: Documentation for the project.

## Endpoints

- **POST /listTodos**: Returns the current list of todos.
- **POST /addTodo**: Adds a new todo to the list. The request body should contain a JSON object with a `task` property.

## Getting Started

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd try-mcp
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Start the server:
   ```
   npm start
   ```

5. The server will be running on `http://localhost:3000`. You can use tools like Postman or curl to interact with the endpoints.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.