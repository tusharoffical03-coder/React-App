import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <div style={{ 
      textAlign: 'center', 
      marginTop: '80px',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <h1 style={{ 
        color: '#0066cc', 
        fontSize: '48px',
        marginBottom: '10px'
      }}>
        🚀 Hello React!
      </h1>
      
      <h2 style={{ 
        color: '#333', 
        fontSize: '28px',
        fontWeight: 'normal',
        marginTop: '0'
      }}>
        Welcome to My First React Application
      </h2>
      
      <div style={{
        backgroundColor: '#f0f8ff',
        padding: '25px',
        borderRadius: '12px',
        maxWidth: '600px',
        margin: '30px auto',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        <p style={{ 
          fontSize: '20px', 
          color: '#0066cc',
          fontWeight: 'bold',
          margin: '10px 0'
        }}>
          👨‍💻 Created by: Tushar Tyagi
        </p>
        
        <p style={{ 
          fontSize: '16px', 
          color: '#666',
          margin: '10px 0'
        }}>
          📍 Internship: Technical Consultant at CapiaLabs
        </p>
        
        <p style={{ 
          fontSize: '16px', 
          color: '#666',
          margin: '10px 0'
        }}>
          📅 Date: January 8, 2026
        </p>
      </div>
      
      <div style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: '#fff3cd',
        borderRadius: '8px',
        maxWidth: '500px',
        margin: '30px auto'
      }}>
        <p style={{ 
          fontSize: '18px', 
          color: '#856404',
          margin: '0'
        }}>
          📚 Learning: React Components, JSX Syntax & Modern Web Development
        </p>
      </div>
      
      <button style={{
        marginTop: '20px',
        padding: '12px 30px',
        fontSize: '16px',
        backgroundColor: '#0066cc',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: 'bold',
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
      }}>
        Start Learning React 🎯
      </button>
    </div>
  )
}

export default App

   
