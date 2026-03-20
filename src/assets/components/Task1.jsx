import React from "react";

function Task1() {
  return (
    <div style={{padding:"20px"}}>

      {/* JSX Elements */}
      <h1>React JSX Elements</h1>
      <p>This is a paragraph written using JSX.</p>

      {/* Block vs Inline */}
      <h2>Block vs Inline Elements</h2>

      <h3>Block Elements</h3>
      <p>This is a paragraph</p>
      <div>This is a div element</div>
      <h4>This is heading</h4>

      <h3>Inline Elements</h3>
      <span>This is span </span>
      <a href="https://google.com">Google Link</a>

      <hr />

      {/* Semantic Tags */}
      <h2>Semantic Tags</h2>

      <header>
        <h3>Website Header</h3>
      </header>

      <nav>
        <a href="#">Home</a> | 
        <a href="#">About</a> | 
        <a href="#">Contact</a>
      </nav>

      <main>
        <section>
          <article>
            <h4>Article Title</h4>
            <p>This is an article section.</p>
          </article>
        </section>

        <aside>
          <p>This is sidebar content.</p>
        </aside>
      </main>

      <footer>
        <p>Footer Section</p>
      </footer>

      <hr />

      {/* Formatting Tags */}
      <h2>Formatting Tags</h2>

      <p><b>Bold Text</b></p>
      <p><i>Italic Text</i></p>
      <p><u>Underline Text</u></p>
      <p><strong>Strong Text</strong></p>
      <p><mark>Highlighted Text</mark></p>
      <p><small>Small Text</small></p>

      <hr />

      {/* Interactive Elements */}
      <h2>Interactive Elements</h2>

      <a href="https://google.com">Visit Google</a>

      <br /><br />

      <button onClick={()=>alert("Button Clicked")}>
        Click Me
      </button>

      <br /><br />

      <input type="text" placeholder="Enter your name"/>

      <br /><br />

      <textarea placeholder="Enter message"></textarea>

      <hr />

      {/* Forms */}
      <h2>Form Example</h2>

      <form>
        <label>Name:</label>
        <br />
        <input type="text" placeholder="Enter name" required />

        <br /><br />

        <label>Email:</label>
        <br />
        <input type="email" placeholder="Enter email" required />

        <br /><br />

        <label>Password:</label>
        <br />
        <input type="password" required />

        <br /><br />

        <button type="submit">Submit</button>
      </form>

      <hr />

      {/* Lists */}
      <h2>Lists</h2>

      <h3>Unordered List</h3>
      <ul>
        <li>React</li>
        <li>JavaScript</li>
        <li>HTML</li>
      </ul>

      <h3>Ordered List</h3>
      <ol>
        <li>Install Node</li>
        <li>Create React App</li>
        <li>Run Project</li>
      </ol>

      <hr />

      {/* Table */}
      <h2>Table</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Joel</td>
            <td>21</td>
          </tr>

          <tr>
            <td>Godson</td>
            <td>20</td>
          </tr>
          <tr>
            <td>Darvin</td>
            <td>21</td>
          </tr>
        </tbody>
      </table>

      <hr />

      {/* Iframe */}
      <h2>Iframe Example</h2>

      <iframe width="560" height="315" src="https://www.youtube.com/embed/tkql_yvuSK0?si=vrAhKkgluNBJ2nhH" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
      </iframe>

    </div>
  );
}

export default Task1;