import React, { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring } from "motion/react"
import { TbX, TbLogin, TbSparkles, TbSettings, TbCopy, TbDownload } from "react-icons/tb";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaApple } from "react-icons/fa6";
import { signInWithPopup } from 'firebase/auth'
import { auth, provider } from '../utils/firebase'

const providers = [['Google', FcGoogle], ['GitHub', FaGithub], ['Apple', FaApple]]
const input = 'w-full h-10 rounded-xl border border-white/8 bg-white/[0.035] px-4 hover:border-white/20 text-sm text-white outline-none transition focus:border-[#ff9a66]/70 focus:shadow-[0_0_0_3px_rgba(255,140,80,0.18)]'

function Light({ power, x, pulse }) {
  return (
    <motion.div aria-hidden='true' animate={{ opacity: power }} className='pointer-events-none absolute inset-0'>
      <motion.div style={{ x }} className='absolute inset-x-0 bottom-full h-[60vh]'>
        <div className='absolute left-1/2 -translate-x-1/2 bottom-0 h-full w-24 bg-linear-to-t from-[#6a4dff]/80 to-transparent blur-3xl' />
        <div className='absolute left-1/2 -translate-x-1/2 bottom-0 h-full w-[3px] overflow-hidden [mask-image:linear-gradient(to_top,black_40%,transparent)]'>
          <motion.span
            animate={{ backgroundPositionY: ['0px', '160px'] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            style={{ backgroundImage: 'linear-gradient(to bottom, #8a70ff, #fff, #8a70ff)', backgroundSize: '100% 160px' }}
            className='absolute inset-0' />
        </div>
        {pulse > 0 && (
          <motion.span key={pulse}
            initial={{ top: '55%', opacity: 0 }} animate={{ top: '96%', opacity: [0, 1, 0] }}
            transition={{ duration: 0.5, ease: 'easeIn' }}
            className='absolute left-1/2 -ml-1 h-10 w-2 rounded-full bg-white shadow-[0_0_20px_6px_#b3a6ff]' />
        )}
        <div className='absolute left-1/2 -translate-x-1/2 -bottom-3 h-6 w-28 rounded-full bg-white/80 blur-lg' />
      </motion.div>

      <motion.div
        animate={{ scaleX: [0.85, 1, 0.85] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className='absolute -top-5 inset-x-4 h-10 rounded-[50%] bg-[#a693ff] blur-xl' />
      <div className='absolute -top-px inset-x-6 h-[3px] bg-linear-to-r from-transparent via-white to-transparent' />

      <div className='absolute -left-5 top-0 h-48 w-8 bg-linear-to-b from-[#7b5cff] to-transparent blur-xl' />
      <div className='absolute -right-5 top-0 h-48 w-8 bg-linear-to-b from-[#4f6bff] to-transparent blur-xl' />
    </motion.div>
  )
}

const steps = [
  [TbLogin, 'Login with Google', 'One click and you are in.'],
  [TbSparkles, 'Get 150 AI Credits', 'Use them to generate components.'],
  [TbSettings, 'Customize Props', 'Fine-tune and preview every change live.'],
  [TbCopy, 'Generate Components', 'Create AI-powered UI in seconds.'],
  [TbDownload, 'Copy or Save', 'Take the JSX into your project.'],
]

const stats = [['150', 'AI credits'], ['∞', 'Components'], ['JSX', 'Ready']]

function Logo({ className }) {
  return (
    <img
      src='/pixelforge-logo.png'
      alt='PixelForge logo'
      className={`shrink-0 object-contain ${className}`}
    />
  )
}

function HowItWorks() {
  const [current, setCurrent] = useState(2)

  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}
      className='hidden md:block w-[360px]'>
      <div className='flex items-center gap-3'>
        <Logo className='h-16 w-16' />
        <span className='text-xl font-bold text-white'>PixelForge</span>
      </div>

      <h3 className='mt-8 mb-3 text-sm font-semibold text-[#b3a6ff]'>How it works</h3>

      <ol className='space-y-1'>
        {steps.map(([Icon, title, text], i) => {
          const on = current === i
          return (
            <li key={title}>
              <button type='button' onClick={() => setCurrent(i)} onPointerEnter={() => setCurrent(i)} onFocus={() => setCurrent(i)}
                className='relative flex h-14 w-full items-center gap-4 rounded-xl px-3 text-left cursor-pointer'>
                {on && <motion.span layoutId='step' className='absolute inset-0 rounded-xl border border-[#b3a6ff]/25 bg-[#6a4dff]/10' />}
                <span className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-lg transition-colors ${on ? 'bg-[#5a3df0] text-white' : 'bg-white/5 text-[#b3a6ff]'}`}>
                  <Icon />
                </span>
                <span className='relative'>
                  <span className={`block text-sm font-semibold ${on ? 'text-white' : 'text-white/60'}`}>{title}</span>
                  {on && <span className='block text-xs text-white/50'>{text}</span>}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </motion.div>
  )
}

function FitScreen({ children, scaleRef }) {
  const [scale, setScale] = useState(1)

  const content = useRef(null)

  useLayoutEffect(() => {
    const node = content.current
    const update = () => {
      const next = Math.min(1, (window.innerHeight - 72) / node.offsetHeight, (window.innerWidth - 32) / node.offsetWidth)
      scaleRef.current = next
      setScale(next)
    }
    const observer = new ResizeObserver(update)
    observer.observe(node)
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [scaleRef])

  return (
    <div className='absolute left-1/2 top-1/2 mt-5 w-max' style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
      <div ref={content} className='flex flex-col md:flex-row items-center gap-4 md:gap-8 lg:gap-16'>{children}</div>
    </div>
  )
}

function MobileSteps() {
  const [current, setCurrent] = useState(2)

  return (
    <div className='md:hidden w-[calc(100vw-32px)] max-w-[384px] text-center'>
      <div className='flex justify-between px-4'>
        {steps.map(([Icon, title], i) => (
          <button key={title} type='button' aria-label={title} aria-pressed={current === i} onClick={() => setCurrent(i)}
            className='flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-[#b3a6ff] aria-pressed:bg-[#5a3df0] aria-pressed:text-white cursor-pointer'>
            <Icon />
          </button>
        ))}
      </div>
      <p className='mt-2 text-xs text-white/60'>{steps[current][1]}</p>
    </div>
  )
}

function Auth({ open = true, onClose, onSubmit, onProvider, onForgot }) {
  const [isSignup, setIsSignup] = useState(false)
  const [show, setShow] = useState(false)
  const [active, setActive] = useState(false)
  const [pulse, setPulse] = useState(0)
  const pointer = useMotionValue(0)
  const x = useSpring(pointer, { stiffness: 90, damping: 18 })

  const [error, setError] = useState('')

  const cardRef = useRef(null)
  const scaleRef = useRef(1)

  const follow = (e) => {
    if (!cardRef.current) return
    const box = cardRef.current.getBoundingClientRect()
    const offset = (e.clientX - (box.left + box.width / 2)) / scaleRef.current
    pointer.set(Math.max(-150, Math.min(150, offset)))
  }

  const handleProvider = async (name) => {
    setError('')
    if (name !== 'Google') {
      onProvider?.(name)
      return
    }
    try {
      const response = await signInWithPopup(auth, provider)
      const User = response.user
      const userName = User.displayName
      const email = User.email
      console.log(userName, email)
      onProvider?.(name, User)
      onClose?.()
    } catch (error) {
      console.log(error)
      setError('Google sign-in failed. Please try again.')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit?.(Object.fromEntries(new FormData(e.currentTarget)))
  }

  return (
    <MotionConfig reducedMotion='user'>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onPointerMove={follow} onPointerDown={follow}
            className='fixed inset-0 z-50 h-dvh overflow-hidden bg-[#0a0a10]'>

            <button type='button' onClick={onClose} aria-label='Close' className='fixed top-4 right-4 z-20 w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 text-white/60 hover:text-white cursor-pointer'>
              <TbX />
            </button>

            <div aria-hidden='true' className='pointer-events-none absolute inset-0 bg-[radial-gradient(40%_35%_at_85%_12%,rgba(106,77,255,0.35),transparent),radial-gradient(35%_40%_at_10%_75%,rgba(100,60,180,0.22),transparent)]' />

            <FitScreen scaleRef={scaleRef}>
              <HowItWorks />

              <motion.div
                ref={cardRef}
                initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className='relative w-[calc(100vw-32px)] max-w-[384px] md:w-[384px]'>

                <Light power={active ? 1 : 0.7} x={x} pulse={pulse} />

                <div
                  onFocus={() => setActive(true)}
                  onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setActive(false)}
                  className='relative rounded-3xl bg-linear-to-b from-[#b8c2ff]/70 via-white/10 to-white/5 p-px shadow-[0_30px_80px_-20px_rgba(60,80,255,0.45)]'>
                  <div className='rounded-[23px] bg-[radial-gradient(70%_45%_at_100%_0%,rgba(122,97,255,0.45),transparent),radial-gradient(50%_40%_at_0%_70%,rgba(110,70,200,0.22),transparent)] bg-[#0f0f16] p-5 sm:p-6'>
                  <Logo className='mx-auto mb-2 h-16 w-16' />
                  <h2 className='text-2xl font-semibold tracking-tight text-white text-center'>{isSignup ? 'Create account' : 'Welcome'}</h2>
                  <p className='mt-1.5 text-sm text-white/50 text-center'>{isSignup ? 'Sign up' : 'Sign in'} to generate AI-powered UI components in seconds</p>

                  <dl className='mt-3 grid grid-cols-3 text-center'>
                    {stats.map(([value, label]) => (
                      <div key={label} className='flex flex-col-reverse'>
                        <dt className='text-xs text-white/40'>{label}</dt>
                        <dd className='text-lg font-bold text-[#b3a6ff]'>{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className='mt-4 grid grid-cols-3 gap-3'>
                    {providers.map(([name, Icon]) => (
                      <button key={name} type='button' aria-label={`Continue with ${name}`} onClick={() => handleProvider(name)}
                        className='flex h-10 items-center justify-center rounded-xl border border-white/8 bg-white/[0.035] text-xl text-white transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/8 cursor-pointer'>
                        <Icon />
                      </button>
                    ))}
                  </div>

                  {error && <p role='alert' className='mt-2 text-center text-xs text-red-400'>{error}</p>}

                  <div className='my-3 flex items-center gap-3 text-xs text-white/40'>
                    <span className='h-px flex-1 bg-white/10' />or use email<span className='h-px flex-1 bg-white/10' />
                  </div>

                  <form onSubmit={handleSubmit} onInput={() => setPulse((p) => p + 1)} className='space-y-3 text-sm text-white/80'>
                    <label className='block'>Email
                      <input name='email' type='email' required autoComplete='email' placeholder='you@example.com' className={`${input} mt-1.5 placeholder:text-white/30`} />
                    </label>

                    <div className='relative'>
                      <label className='block'>Password
                        <input name='password' type={show ? 'text' : 'password'} required autoComplete={isSignup ? 'new-password' : 'current-password'} className={`${input} mt-1.5 pr-14`} />
                      </label>
                      <button type='button' onClick={() => setShow(!show)} className='absolute right-3 bottom-3 text-xs text-white/50 hover:text-white cursor-pointer'>
                        {show ? 'Hide' : 'Show'}
                      </button>
                    </div>

                    {!isSignup && (
                      <div className='flex items-center justify-between text-xs'>
                        <label className='flex items-center gap-2 cursor-pointer'>
                          <input type='checkbox' name='remember' className='accent-[#5a3df0]' />Remember me
                        </label>
                        <button type='button' onClick={onForgot} className='text-[#b3a6ff] hover:underline cursor-pointer'>Forgot password?</button>
                      </div>
                    )}

                    <motion.button type='submit' whileTap={{ scale: 0.98 }}
                      className='w-full h-11 rounded-full bg-[radial-gradient(60%_140%_at_85%_50%,#fff_0%,#ffe2a8_35%,#d6d5da_75%)] font-bold uppercase text-[#14131a] shadow-[6px_0_24px_-4px_rgba(255,130,60,0.65)] transition hover:shadow-[8px_0_34px_-2px_rgba(255,130,60,0.9)] cursor-pointer'>
                      {isSignup ? 'Sign up' : 'Sign in'}
                    </motion.button>
                  </form>

                  <p className='mt-3 text-center text-xs text-white/50'>
                    {isSignup ? 'Have an account?' : 'New here?'}{' '}
                    <button type='button' onClick={() => setIsSignup(!isSignup)} className='text-[#b3a6ff] hover:underline cursor-pointer'>
                      {isSignup ? 'Sign in' : 'Sign up'}
                    </button>
                  </p>
                  </div>
                </div>
              </motion.div>
              <MobileSteps />
            </FitScreen>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}

export default Auth