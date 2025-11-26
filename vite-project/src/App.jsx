import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from './assets/conponent/NavBar';
import './App.css';
import Footer from './assets/conponent/Footer';
import Movie from './assets/conponent/Movie';
import Container from 'react-bootstrap/';
import  Row  from 'react-bootstrap';
import Col from 'react-bootstrap';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
function App() {
  return (
    <>
      <NavBar />
       <Switch>
        <Route path="/" exact>
          <Home />  {/* Pagina home */}
        </Route>
        <Route path="/tv-shows">
          <TVShows />  {/* Pagina TV Shows */}
        </Route>
      </Switch>
      <Container>
      <Row>
        <Col xs={12} md={6} >
        <Movie />
        </Col>
        </Row>
</Container>
      <Footer />
    </>
  );
}

export default App;
