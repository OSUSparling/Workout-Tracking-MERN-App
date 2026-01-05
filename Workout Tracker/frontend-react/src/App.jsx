import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CreatePage from './pages/CreatePage';
import RetrievePage from './pages/RetrievePage';
import UpdatePage from './pages/UpdatePage';

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="app">
      <header>
        <h1>Exercise Tracker</h1>
        <p>Track your exercise progress with this tracker.</p>
      </header>
        
        <Router>
          <nav>
            <ul>
              <li>
                <Link to='/'>View Exercise</Link>
              </li>
              <li>
                <Link   to='/create'>Create Exercise</Link>
              </li>
            </ul>
          </nav>

          <main>
            <Routes>
              <Route path='/' element={<RetrievePage/>}></Route>
              <Route path='/create' element={<CreatePage/>}></Route>
              <Route path='/edit/:id' element={<UpdatePage/>}></Route>
            </Routes>
          </main>
        </Router>

        <footer>
          <p>&copy; {currentYear} Greyson Sparling</p>
        </footer>
    </div>
  );
}

export default App;