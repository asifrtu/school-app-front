import { ReduxProvider } from './app/providers/ReduxProvider'
import { ThemeProvider } from './app/providers/ThemeProvider'
import { AppRouter } from './app/routes/AppRouter'

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="school-ui-theme">
      <ReduxProvider>
        <AppRouter />
      </ReduxProvider>
    </ThemeProvider>
  )
}

export default App
