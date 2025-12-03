import React, {useState} from 'react';
function App (){
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  return (
    <div style={styles.container}>
    <h1>{isLoggedIn ? 'Welcome back!' : 'Please log in'}</h1>
    <button 
    onClick={() => setIsLoggedIn(! isLoggedIn)}
    style= {styles.button}>
      {isLoggedIn ? 'Log Out' : "Log In"}
    </button>
    </div>
  );
}
const styles = {
  container: {
    textAlign: 'center',
    padding: '50px',
    fontFamily: 'Arial'
  },
  button: {
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '20px'
  }
};

export default App;