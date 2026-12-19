let audioContext
let resumePromise
let audioUnavailableWarningShown = false

function getAudioContext() {
  if (typeof window === 'undefined') return null
  if (audioContext) return audioContext

  const AudioContextConstructor =
    window.AudioContext || window.webkitAudioContext

  if (!AudioContextConstructor) {
    if (!audioUnavailableWarningShown) {
      console.warn('Sound effects are unavailable in this browser.')
      audioUnavailableWarningShown = true
    }
    return null
  }

  try {
    audioContext = new AudioContextConstructor()
    return audioContext
  } catch (error) {
    console.warn('The audio context could not be created.', error)
    return null
  }
}

function resumeAudioContext(context) {
  if (context.state === 'running') return Promise.resolve(true)

  if (!resumePromise) {
    try {
      resumePromise = context
        .resume()
        .then(() => context.state === 'running')
        .catch((error) => {
          console.warn('Audio playback could not be enabled.', error)
          return false
        })
        .finally(() => {
          resumePromise = null
        })
    } catch (error) {
      console.warn('Audio playback could not be enabled.', error)
      return Promise.resolve(false)
    }
  }

  return resumePromise
}

function playWhenReady(playSound) {
  const context = getAudioContext()
  if (!context) return

  void resumeAudioContext(context).then((isReady) => {
    if (!isReady) return

    try {
      playSound(context)
    } catch (error) {
      console.warn('A photobooth sound effect could not be played.', error)
    }
  })
}

function addTone(context, { frequency, type, startTime, duration, volume }) {
  const oscillator = context.createOscillator()
  const gain = context.createGain()

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, startTime)
  gain.gain.setValueAtTime(0.0001, startTime)
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.006)
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    startTime + duration,
  )

  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.start(startTime)
  oscillator.stop(startTime + duration)
}

function addNoise(context, { startTime, duration, volume, frequency }) {
  const frameCount = Math.ceil(context.sampleRate * duration)
  const buffer = context.createBuffer(1, frameCount, context.sampleRate)
  const samples = buffer.getChannelData(0)

  for (let index = 0; index < frameCount; index += 1) {
    samples[index] = Math.random() * 2 - 1
  }

  const source = context.createBufferSource()
  const filter = context.createBiquadFilter()
  const gain = context.createGain()

  source.buffer = buffer
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(frequency, startTime)
  filter.Q.setValueAtTime(0.8, startTime)
  gain.gain.setValueAtTime(0.0001, startTime)
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.006)
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    startTime + duration,
  )

  source.connect(filter)
  filter.connect(gain)
  gain.connect(context.destination)
  source.start(startTime)
  source.stop(startTime + duration)
}

export function unlockAudio() {
  const context = getAudioContext()
  if (context) void resumeAudioContext(context)
}

export function playCountdownBeep() {
  playWhenReady((context) => {
    addTone(context, {
      frequency: 880,
      type: 'sine',
      startTime: context.currentTime,
      duration: 0.1,
      volume: 0.07,
    })
  })
}

export function playCameraShutter() {
  playWhenReady((context) => {
    const startTime = context.currentTime

    addTone(context, {
      frequency: 1450,
      type: 'triangle',
      startTime,
      duration: 0.035,
      volume: 0.035,
    })
    addNoise(context, {
      startTime,
      duration: 0.11,
      volume: 0.09,
      frequency: 1900,
    })
  })
}

export function playPrintingSound() {
  playWhenReady((context) => {
    const startTime = context.currentTime
    const duration = 1.25
    const motor = context.createOscillator()
    const motorGain = context.createGain()

    motor.type = 'sawtooth'
    motor.frequency.setValueAtTime(105, startTime)
    motor.frequency.linearRampToValueAtTime(145, startTime + 0.55)
    motor.frequency.linearRampToValueAtTime(118, startTime + duration)
    motorGain.gain.setValueAtTime(0.0001, startTime)
    motorGain.gain.exponentialRampToValueAtTime(0.018, startTime + 0.04)
    motorGain.gain.setValueAtTime(0.014, startTime + 0.8)
    motorGain.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + duration,
    )
    motor.connect(motorGain)
    motorGain.connect(context.destination)
    motor.start(startTime)
    motor.stop(startTime + duration)

    const frameCount = Math.ceil(context.sampleRate * duration)
    const buffer = context.createBuffer(1, frameCount, context.sampleRate)
    const samples = buffer.getChannelData(0)
    for (let index = 0; index < frameCount; index += 1) {
      samples[index] = Math.random() * 2 - 1
    }

    const source = context.createBufferSource()
    const filter = context.createBiquadFilter()
    const noiseGain = context.createGain()

    source.buffer = buffer
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(1100, startTime)
    filter.Q.setValueAtTime(1.1, startTime)
    noiseGain.gain.setValueAtTime(0.0001, startTime)
    for (let pulse = 0.05; pulse < duration; pulse += 0.11) {
      noiseGain.gain.setValueAtTime(0.0001, startTime + pulse)
      noiseGain.gain.exponentialRampToValueAtTime(
        0.055,
        startTime + pulse + 0.01,
      )
      noiseGain.gain.exponentialRampToValueAtTime(
        0.0001,
        startTime + pulse + 0.065,
      )
    }

    source.connect(filter)
    filter.connect(noiseGain)
    noiseGain.connect(context.destination)
    source.start(startTime)
    source.stop(startTime + duration)
  })
}
