import './App.css';
import Dashboard from './pages/dashboard';

function App() {
  return (
    <div className="App">
      <video
        className="bg-video"
        autoPlay
        loop
        muted
        playsInline
        preload="none"
      >
        <source src="/images/background.mp4" type="video/mp4" />
      </video>
      <div className="bg-overlay" />
      <div className="content-wrapper">
        <Dashboard />
      </div>
    </div>
  );
}

export default App;
