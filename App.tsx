import React, {useState, useEffect, useRef} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Dimensions, StatusBar} from 'react-native';

// --- CONFIGURATION & TYPES ---
type Player = 'white' | 'black';
const {height} = Dimensions.get('window');

// --- HELPER FUNCTION ---
const formatTime = (totalSeconds: number): string => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

// --- 1. SETTINGS SCREEN COMPONENT ---
const timeOptions = [
    { label: '1 min', value: 1 },
    { label: '3 min', value: 3 },
    { label: '5 min', value: 5 },
    { label: '10 min', value: 10 },
    { label: '15 min', value: 15 },
    { label: '30 min', value: 30 },
];

interface SettingsProps {
    handleStartGame: (timeInMinutes: number) => void;
}

const SettingsScreen: React.FC<SettingsProps> = ({ handleStartGame }) => {
    return (
        <SafeAreaView style={settingsStyles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#1E1E1E" />
            <Text style={settingsStyles.header}>Choose Time Control</Text>
            <View style={settingsStyles.buttonGrid}>
                {timeOptions.map((option) => (
                    <TouchableOpacity
                        key={option.value}
                        style={settingsStyles.button}
                        onPress={() => handleStartGame(option.value)}
                    >
                        <Text style={settingsStyles.buttonText}>
                            {option.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </SafeAreaView>
    );
};


// --- 2. MAIN CHESS CLOCK COMPONENT ---
export default function ChessClock(){
  // --- STATE ---
  const [initialTimeInSeconds, setInitialTimeInSeconds] = useState(5 * 60);
  const [isSettingsVisible, setIsSettingsVisible] = useState(true);
  
  // Initialize times using the current setting
  const [whiteTime, setWhiteTime] = useState(initialTimeInSeconds);
  const [blackTime, setBlackTime] = useState(initialTimeInSeconds);
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // --- CONTROL FUNCTIONS ---
  
  const handleReset = () =>{
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setCurrentPlayer(null);
    // Reset to the time chosen by the user
    setWhiteTime(initialTimeInSeconds); 
    setBlackTime(initialTimeInSeconds);
    // Show settings if time ran out, otherwise keep the clock visible but paused
    if (whiteTime === 0 || blackTime === 0) {
        setIsSettingsVisible(true);
    }
  };
  
  const handleStartGame = (timeInMinutes: number) => {
    const newTimeInSeconds = timeInMinutes * 60;
    
    setInitialTimeInSeconds(newTimeInSeconds);
    setWhiteTime(newTimeInSeconds); 
    setBlackTime(newTimeInSeconds);
    setIsSettingsVisible(false); // Hide settings
    setCurrentPlayer(null); // Set to null/paused state
  };

  const handleStartPause = () => {
    if (currentPlayer){
      setCurrentPlayer(null); // Pause
    } else {
      // If the game has ended, handleStartPause triggers a reset
      if (whiteTime === 0 || blackTime === 0) {
          handleReset();
          return;
      }
      // Start the game for white if it's the first move or paused
      setCurrentPlayer(currentPlayer === null ? 'white' : currentPlayer);
    }
  };

  const handleMove = (playerWhoMoved: Player) => {
    // Only switch turns if the game is running AND the correct player taps their clock
    if (currentPlayer && playerWhoMoved === currentPlayer){
      setCurrentPlayer(playerWhoMoved === 'white' ? 'black' : 'white');
    } else if (!currentPlayer && playerWhoMoved === 'white'){
      // If the game is paused, the first tap starts White's time
      setCurrentPlayer('white');
    }
  };

  // --- TIMER EFFECT ---
  useEffect(() => {
    if (timerRef.current){
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    
    if(currentPlayer){
      timerRef.current = setInterval(() => {
        const timeUpdater = currentPlayer === 'white' ? setWhiteTime : setBlackTime;
        
        timeUpdater(prevTime => {
          if(prevTime <= 1){
            // Time out! Stop the game
            clearInterval(timerRef.current!);
            setCurrentPlayer(null);
            return 0;
          }
          return prevTime - 1; 
        });
      }, 1000);
    }
    
    return () => {
      if (timerRef.current){
        clearInterval(timerRef.current);
      }
    };
  }, [currentPlayer]);

  // --- CONDITIONAL RENDER ---
  if (isSettingsVisible) {
      return <SettingsScreen handleStartGame={handleStartGame} />;
  }

  // Render the Clock when settings are hidden
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      {/* --- BLACK PLAYER CLOCK --- */}
      <TouchableOpacity
        style={[
          styles.timerArea,
          styles.blackTimer,
          currentPlayer === 'black' && styles.activeTimer,
          { transform: [{ rotate: '180deg'}]}
        ]}
        onPress={() => handleMove('black')}
        disabled={blackTime === 0 || currentPlayer === 'white'} // Can't tap opponent's clock
      >
        <Text style={[styles.timeText, { color: 'white'}]}>
          {formatTime(blackTime)} 
        </Text>
    </TouchableOpacity>
    
    {/* --- control area --- */}
    <View style={styles.controlArea}>
      <TouchableOpacity 
        style={styles.controlButton} 
        onPress={handleStartPause}
        disabled={whiteTime === 0 || blackTime === 0}
      >
        <Text style={styles.controlText}>
          {currentPlayer ? '⏸️ Pause' : '▶️ Start'}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.controlButton} onPress={handleReset}>
        <Text style={styles.controlText}>
          🔄 Reset
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.controlButton} onPress={() => setIsSettingsVisible(true)}>
        <Text style={styles.controlText}>
          ⚙️ Time
        </Text>
      </TouchableOpacity>
    </View>
    
    {/* --- WHITE PLAYER CLOCK --- */}
    <TouchableOpacity
      style={[
        styles.timerArea,
        styles.whiteTimer,
        currentPlayer === 'white' && styles.activeTimer
      ]}
      onPress={() => handleMove('white')}
      disabled={whiteTime === 0 || currentPlayer === 'black'} // Can't tap opponent's clock
      >
        <Text style={[styles.timeText, { color: 'black'}]}>
          {formatTime(whiteTime)}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// --- STYLESHEETS ---

// Styles for the main clock view
const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: '#000',
  },
  timerArea: {
    height : (height/2) -50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blackTimer: {
    backgroundColor: '#444',
  },
  whiteTimer: {
    backgroundColor: '#EEE',
  },
  activeTimer:{
    borderWidth: 8,
    borderColor: 'gold',
  },
  timeText: {
    fontSize: 80,
    fontWeight: 'bold',
  },
  controlArea: {
    height: 100,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems:'center',
    backgroundColor : '#222',
    zIndex: 10,
    paddingHorizontal: 10,
  },
  controlButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#555',
    borderRadius: 8,
  },
  controlText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

// Styles for the settings screen
const settingsStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1E1E1E',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    header: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 40,
        textAlign: 'center',
    },
    buttonGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    button: {
        backgroundColor: '#444',
        paddingVertical: 15,
        paddingHorizontal: 25,
        borderRadius: 10,
        margin: 10,
        width: 130, 
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: '600',
    },
});