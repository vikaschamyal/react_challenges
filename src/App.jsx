import React from 'react';
import Counter from './components/Counter';
import Todolist from './components/Todolist';
import Darkmode from './components/Darkmode';
import Search from './components/Search';
import Loginform from './components/Loginform';
import TimerStopwatch from './components/TimerStopwatch';
import Fetchdata from './components/Fetchdata';

const App = () => {
  return (

    <div>
      <center>
        <Counter/>
        <hr />
        <Todolist/>
        <hr />
        <Darkmode/>
        <hr />
        <Search/>
        <hr />
        <Loginform/>
        <hr />
        <TimerStopwatch/>
        <hr />
        <Fetchdata/>
        <hr />

      </center>      
    </div>
  );
}

export default App;
