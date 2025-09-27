import { useState } from 'react'
import './App.css'
import { AIVoiceInput } from '@/components/ui/ai-voice-input'
import { Boxes } from '@/components/ui/background-boxes'

function App() {
  const handleStart = () => {
    console.log('Recording started');
  };

  const handleStop = (duration: number) => {
    console.log('Recording stopped, duration:', duration);
  };

  return (
    <div className="w-screen h-screen bg-black overflow-hidden">
      {/* Hero Section - Full Screen */}
      <section className="relative w-full h-full flex flex-col items-center justify-center bg-black">
        {/* Background Boxes Pattern */}
        <Boxes />
        <div className="absolute inset-0 w-full h-full bg-black z-15 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        
        {/* Content Container - Responsive Layout */}
        <div className="relative z-30 flex flex-col items-center justify-between h-full w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          
          {/* Top Spacer */}
          <div className="flex-1 flex items-center justify-center">
            {/* Main Heading - Responsive Typography */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white text-center leading-tight tracking-tight max-w-5xl">
              Talk to your customers,{' '}
              <span className="block sm:inline">all from a single number</span>
            </h1>
          </div>
          
          {/* AI Voice Input - Bottom Center */}
          <div className="flex-shrink-0 mb-8 sm:mb-12 lg:mb-16">
            <AIVoiceInput 
              onStart={handleStart}
              onStop={handleStop}
              className="transform scale-100 sm:scale-110 lg:scale-125"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
