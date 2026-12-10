// Parts 1-6 practice: state, events, conditional rendering, arrays in state and typed events.
// This file is NOT used by the landing page. To try it, temporarily import
// StateExamples in App.tsx and render <StateExamples /> somewhere in the page.

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

// ----- 1. useState: a counter -----
function Counter() {
  const [count, setCount] = useState(0); // initial value 0

  function addThree() {
    // Three functional updates: each one starts from the previous result, so it adds 3.
    // With setCount(count + 1) three times, React would still add only 1,
    // because "count" has the same value in all three lines.
    setCount((previous) => previous + 1);
    setCount((previous) => previous + 1);
    setCount((previous) => previous + 1);
  }

  return (
    <section>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={addThree}>Add 3</button>
    </section>
  );
}

// ----- 2. Conditional rendering -----
function LoginMessage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  // if statement: choose what to return
  if (!isLoggedIn) {
    return <button onClick={() => setIsLoggedIn(true)}>Log in</button>;
  }

  return (
    <section>
      <p>Welcome back!</p>
      <button onClick={() => setShowDetails(!showDetails)}>
        {/* ternary: choose the label */}
        {showDetails ? "Hide details" : "Show details"}
      </button>
      {/* &&: show only when true */}
      {showDetails && <p>Your plan: Pro</p>}
      <button onClick={() => setIsLoggedIn(false)}>Log out</button>
    </section>
  );
}

// ----- 3. Arrays and objects in state -----
interface Task {
  id: number;
  title: string;
  done: boolean;
}

function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");

  function handleTitleChange(event: ChangeEvent<HTMLInputElement>) {
    setTitle(event.target.value);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (title.trim() === "") {
      return;
    }
    // ADD: a new array with the old tasks (spread) plus the new one
    setTasks((previous) => [...previous, { id: Date.now(), title: title.trim(), done: false }]);
    setTitle("");
  }

  function removeTask(id: number) {
    // REMOVE: filter() keeps every task except the one with this id
    setTasks((previous) => previous.filter((task) => task.id !== id));
  }

  function toggleTask(id: number) {
    // UPDATE: map() builds a new array; the changed task is a NEW object ({ ...task, done: ... })
    setTasks((previous) =>
      previous.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  }

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <input value={title} onChange={handleTitleChange} placeholder="New task" />
        <button type="submit">Add</button>
      </form>

      {tasks.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
              <span style={{ textDecoration: task.done ? "line-through" : "none" }}>
                {task.title}
              </span>
              <button onClick={() => removeTask(task.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// ----- 4. Typed events: ChangeEvent and FormEvent -----
function SearchBox() {
  const [search, setSearch] = useState("");

  // ChangeEvent<HTMLInputElement>: tells TypeScript that event.target is an <input>,
  // so event.target.value exists and is a string.
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  // FormEvent<HTMLFormElement>: the event of a form submission.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the page reload
    console.log("Searching for:", search);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={search} onChange={handleChange} placeholder="Search..." />
      <button type="submit">Search</button>
      {search !== "" && <p>You typed: {search}</p>}
    </form>
  );
}

function StateExamples() {
  return (
    <>
      <Counter />
      <LoginMessage />
      <TaskList />
      <SearchBox />
    </>
  );
}

export default StateExamples;
