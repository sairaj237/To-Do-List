import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/AuthContext';
import Todo from './Todo';
import Auth from './components/Auth';
 
function AppContent() {
  const { user } = useAuth();

  return (
    <>
      {user ? <Todo /> : <Auth />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
