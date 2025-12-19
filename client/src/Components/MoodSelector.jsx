import React from 'react';
import '../styles/MoodSelector.css';

function MoodSelector({ onMoodSelect }) {
  const moods = [
    { 
      name: 'happy', 
      image: '/images/happy.jpg',
      color: '#FFD700' ,
    },
    { 
      name: 'sad', 
      image:'/images/sad.jpg',
      color: '#87CEEB' 
    },
    { 
      name: 'excited', 
      image:'/images/excited.jpg',
      color: '#FF6347' 
    },
    { 
      name: 'romantic', 
      image: '/images/romantic.jpg',
      color: '#FF69B4' 
    },
    { 
      name: 'scared', 
      image: '/images/scared.jpg',
      color: '#8B0000' 
    },
    { 
      name: 'adventurous', 
      image: '/images/adventurous.jpg',
      color: '#32CD32' 
    }
  ];

  return (
    <div className="mood-selector">
      {moods.map((mood) => (
        <button
          key={mood.name}
          className="mood-button"
          onClick={() => onMoodSelect(mood.name)}
          style={{ 
            backgroundImage: `url(${mood.image})`,
            borderColor: mood.color 
          }}
        >
          <span className="mood-name">{mood.name}</span>
        </button>
      ))}
    </div>
  );
}

export default MoodSelector;
