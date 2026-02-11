import './App.css'
import RouteConfig from './routes/RouteConfig'
import { Provider } from 'react-redux'
import store from './features/store/store.js'
function App() {
  return (
    <>
      <Provider store={store}>
        <RouteConfig />
      </Provider>
    </>
  );
}

export default App;

