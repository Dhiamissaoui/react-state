import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "John Doe",
        bio: "A passionate software developer with 5 years of experience in web development. Loves creating innovative solutions and learning new technologies.",
        imgSrc: "https://via.placeholder.com/200x200/4CAF50/white?text=JD",
        profession: "Software Developer"
      },
      shows: false,
      profileStartTime: null,
      profileTimeElapsed: 0
    };
  }

  componentWillUnmount() {
    // Clean up the interval when component unmounts
    if (this.profileInterval) {
      clearInterval(this.profileInterval);
    }
  }

  startProfileTimer = () => {
    this.setState({
      profileStartTime: Date.now(),
      profileTimeElapsed: 0
    });

    this.profileInterval = setInterval(() => {
      if (this.state.shows && this.state.profileStartTime) {
        this.setState({
          profileTimeElapsed: Math.floor((Date.now() - this.state.profileStartTime) / 1000)
        });
      }
    }, 1000);
  }

  stopProfileTimer = () => {
    if (this.profileInterval) {
      clearInterval(this.profileInterval);
      this.profileInterval = null;
    }
    this.setState({
      profileStartTime: null,
      profileTimeElapsed: 0
    });
  }

  toggleShow = () => {
    this.setState(prevState => {
      const newShowsState = !prevState.shows;

      if (newShowsState) {
        // Profile is being shown, start the timer
        setTimeout(() => this.startProfileTimer(), 0);
      } else {
        // Profile is being hidden, stop the timer
        this.stopProfileTimer();
      }

      return { shows: newShowsState };
    });
  }

  formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  }

  render() {
    const { Person, shows, profileTimeElapsed } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Class-Based Component Demo</h1>

          <button
            onClick={this.toggleShow}
            className="toggle-button"
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              backgroundColor: shows ? '#f44336' : '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              margin: '20px'
            }}
          >
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {shows && (
            <div className="person-profile" style={{
              backgroundColor: 'white',
              color: '#333',
              padding: '20px',
              borderRadius: '10px',
              maxWidth: '400px',
              margin: '20px auto',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
              <div className="profile-timer" style={{
                backgroundColor: '#f0f0f0',
                padding: '10px',
                borderRadius: '5px',
                marginBottom: '15px',
                textAlign: 'center'
              }}>
                <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>
                  Profile viewed for: <strong style={{ color: '#4CAF50' }}>{this.formatTime(profileTimeElapsed)}</strong>
                </p>
              </div>

              <img
                src={Person.imgSrc}
                alt={Person.fullName}
                style={{
                  width: '150px',
                  height: '150px',
                  borderRadius: '50%',
                  marginBottom: '15px'
                }}
              />
              <h2>{Person.fullName}</h2>
              <h3 style={{ color: '#666', marginBottom: '15px' }}>{Person.profession}</h3>
              <p style={{ lineHeight: '1.6', textAlign: 'left' }}>{Person.bio}</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;
