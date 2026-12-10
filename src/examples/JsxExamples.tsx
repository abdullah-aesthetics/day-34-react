// Part 3 practice: small JSX examples.
// This component is NOT used by the landing page. To see it, temporarily
// import it in App.tsx and render <JsxExamples /> somewhere in the page.

function JsxExamples() {
  const studentName = "Sara";
  const semester = 7;
  const isLoggedIn = true;
  const topics = ["JSX", "Props", "Components"];

  return (
    // 1. Several elements need ONE parent. A Fragment (<> </>) is a parent
    //    that adds no extra element to the page.
    <>
      {/* 2. {} embeds any JavaScript expression */}
      <h2>
        Hello, {studentName}! Next year you will be in semester {semester + 1}.
      </h2>

      {/* 3. JSX attributes: className (not class) and htmlFor (not for) */}
      <label className="label" htmlFor="email">
        Email
      </label>
      <input id="email" type="email" />

      {/* 4. Conditional rendering with a ternary: one or the other */}
      <p>{isLoggedIn ? "Welcome back!" : "Please log in."}</p>

      {/* 5. Conditional rendering with &&: show something only when true */}
      {semester > 6 && <p>You are in your final year.</p>}

      {/* 6. Styles are objects with camelCase names */}
      <p style={{ color: "teal", fontSize: "18px" }}>Styled with an object.</p>

      {/* 7. Rendering a list with map() needs a unique key */}
      <ul>
        {topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </>
  );
}

export default JsxExamples;
