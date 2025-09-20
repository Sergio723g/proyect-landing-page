import { Card } from './components/Card.jsx'
import { Footer } from './components/Footer.jsx'
import { Jumbotron } from './components/Jumbotron.jsx'
import { Navbar } from './components/Navbar.jsx'

function App() {
  // Codigo de Javascript
  return (
    <> 
      <Navbar/> 
      <Jumbotron/>

<div className="container p-2">
  <div className="row container-fluid d-flex justify-content-around">
    <Card title={'Card Title'} stylee={{maxWidth: '18rem'}} src={'https://placehold.co/50x50'} />
    <Card title={'Card Title'} stylee={{maxWidth: '18rem'}} src={'https://placehold.co/50x50'}/>
    <Card title={'Card Title'} stylee={{maxWidth: '18rem'}} src={'https://placehold.co/50x50'}/>
    <Card title={'Card Title'} stylee={{maxWidth: '18rem'}} src={'https://placehold.co/50x50'}/>
  </div>
</div>
      <Footer/>
    </>
  )
}

export default App


