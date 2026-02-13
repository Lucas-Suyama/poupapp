
import { Aside } from './components/Aside/aside'
import { Container } from './components/Container'
import { SearchInput } from './components/SearchInput'
import { Main } from './components/Main'
import { Typography } from './components/Typography'

function App() {

  return (
    <Container>
      <Aside />
      <Main>
        <SearchInput placeholder="Procure seu dinheiro..." />
        <div>
          <Typography variant="h1">
            Olá, Lucas!
          </Typography>
          <Typography variant="body">
            Veja como estão suas finanças hoje.
          </Typography>
        </div>
      </Main>
    </Container>
  )
}

export default App
