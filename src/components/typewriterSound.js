
let audioContext = null;

export async function enableTypingSound() {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return;

  if (!audioContext) {
    audioContext = new AudioContextClass();
  }

  if (audioContext.state === "suspended") {
    await audioContext.resume();
  }
}

export function playTypingSound() {
  if (!audioContext || audioContext.state !== "running") return;

  const now = audioContext.currentTime;
  const duration = 0.035;
  const sampleRate = audioContext.sampleRate;
  const length = Math.ceil(sampleRate * duration);

  const buffer = audioContext.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < length; i++) {
    const decay = Math.exp(-i / (sampleRate * 0.008));
    data[i] = (Math.random() * 2 - 1) * decay;
  }

  const source = audioContext.createBufferSource();
  source.buffer = buffer;

  const filter = audioContext.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 1300;
  filter.Q.value = 0.8;

  const gain = audioContext.createGain();
  gain.gain.value = 0.11;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(audioContext.destination);

  source.start(now);
  source.stop(now + duration);
}
