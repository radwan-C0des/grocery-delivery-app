"use client"
import { Bike, PackageCheck, ShoppingBasket, ArrowRight, User } from 'lucide-react'
import { motion } from 'motion/react'
import Link from 'next/link'
import React from 'react'

function Welcome() {
  return (
    // Outer container - Centered layout
    <div className='flex flex-col justify-center items-center min-h-screen p-6'>
      
      {/* 
        THE GLASS CARD 
        This is what fixes the "empty" look. It groups your content.
      */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className='bg-linear-to-br from-white/40 to-white/10 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl p-8 md:p-12 max-w-2xl w-full flex flex-col items-center text-center'
      >

        {/* 1. Header & Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='flex items-center gap-3 mb-6'
        >
          <div className='bg-blue-100 p-3 rounded-full'>
            <ShoppingBasket className='w-8 h-8 text-blue-600' />
          </div>
          <h1 className='text-4xl md:text-5xl font-extrabold text-blue-600 tracking-tight'>
            DoorStep
          </h1>
        </motion.div>

        {/* 2. Description Text */}
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }} 
          className='text-gray-700 text-lg md:text-xl font-medium leading-relaxed max-w-lg'
        >
          Experience seamless logistics with a fast and reliable delivery platform that ensures your packages reach their destination on time.
        </motion.h1>

        {/* 3. The Visual Icons (Styled as bubbles) */}
        <div className='flex justify-center gap-8 mt-10 mb-10'>
          <motion.div
            initial={{ opacity: 0, x: -30, rotate: -10 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className='flex flex-col items-center gap-2'
          >
            <div className='bg-blue-500 shadow-lg shadow-blue-500/30 p-5 rounded-2xl'>
               <PackageCheck className='w-12 h-12 text-white' />
            </div>
            <span className='text-sm font-semibold text-blue-700'>Secure</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, rotate: 10 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className='flex flex-col items-center gap-2'
          >
            <div className='bg-cyan-400 shadow-lg shadow-cyan-400/30 p-5 rounded-2xl'>
               <Bike className='w-12 h-12 text-white' />
            </div>
            <span className='text-sm font-semibold text-cyan-700'>Fast</span>
          </motion.div>
        </div>

        {/* 4. Action Buttons (New Addition) */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.6 }}
           className='flex flex-col sm:flex-row gap-4 w-full sm:w-auto'
        >
          <Link href="/register">
          <button className='flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-transform active:scale-95'>
            Get Started <ArrowRight className='w-4 h-4' />
          </button>
          </Link>
          
          <button className='flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-blue-600 border border-blue-100 px-8 py-3 rounded-xl font-bold shadow-sm transition-transform active:scale-95'>
            <User className='w-4 h-4' /> Sign in
          </button>
        </motion.div>

      </motion.div>
      
      {/* Footer text */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className='mt-6 text-sm text-blue-900/60 font-medium'
      >
        © 2026 DoorStep Inc.
      </motion.p>
    </div>
  )
}

export default Welcome 