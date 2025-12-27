import Header from './components/Header';
import Footer from './components/Footer';

import Home from './screens/Home';
import About from './screens/About';
import ProductView from './screens/ProductView';
import ProductDetail from './screens/ProductDetail';

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Container } from 'react-bootstrap';


function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Header />

        <main className="flex-grow-1 py-3">
          <Container>
            <Routes>
              <Route path='/' element={<Home />} exact />
              <Route path='/about' element={<About />} exact />
              <Route path='/products' element={<ProductView />} exact />
              <Route path='/product/:id' element={<ProductDetail />} />
            </Routes>
          </Container>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
