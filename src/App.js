// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
import './App.css';
import StudentCard from './StudentCard';

function App() {
  return (
    <div>

      <h1>Student Information</h1>

      <StudentCard
        name="Ali"
        rollNo="101"
        department="Software Engineering"
        university="Air University"
      />

      <StudentCard
        name="Ahmed"
        rollNo="102"
        department="Computer Science"
        university="Air University"
      />

      <StudentCard
        name="Sara"
        rollNo="103"
        department="Artificial Intelligence"
        university="Air University"
      />

    </div>
  );
}

export default App;