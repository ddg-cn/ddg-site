// Runs the on-device models off the main thread.
// Models are downloaded once from the Hugging Face hub and then served from the browser cache;
// audio and finding text are processed here and never sent anywhere.
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.6'

env.allowLocalModels = false
env.useBrowserCache = true

const EMBED_MODEL = 'Xenova/multilingual-e5-small'
const ASR_MODELS = { base: 'onnx-community/whisper-base', small: 'onnx-community/whisper-small', turbo: 'onnx-community/whisper-large-v3-turbo' }

let embedder = null, asr = null, asrName = null
const device = ('gpu' in navigator) ? 'webgpu' : 'wasm'

function progress(task) {
  return p => { if (p.status === 'progress') postMessage({ type: 'progress', task, file: p.file, pct: p.progress }) }
}

async function getEmbedder() {
  // Same backend and precision as tests/build_index.mjs, so query vectors match the prebuilt index.
  if (!embedder) embedder = await pipeline('feature-extraction', EMBED_MODEL, { device: 'wasm', dtype: 'q8', progress_callback: progress('embed') })
  return embedder
}

async function getASR(size) {
  if (!asr || asrName !== size) {
    const id = ASR_MODELS[size] || ASR_MODELS.base
    const opts = { progress_callback: progress('asr') }
    if (asr && asr.dispose) { try { await asr.dispose() } catch {} }
    asr = null
    if (size === 'turbo') {
      // large-v3-turbo is much better at Mandarin and mixed Chinese/English, but needs a GPU (WebGPU)
      const adapter = device === 'webgpu' ? await navigator.gpu.requestAdapter().catch(() => null) : null
      if (!adapter) throw new Error('The Large model needs WebGPU (recent Chrome or Edge on a computer with a graphics card). Choose Small instead.')
      asr = await pipeline('automatic-speech-recognition', id, { ...opts, device: 'webgpu', dtype: { encoder_model: 'fp16', decoder_model_merged: 'q4' } })
      asrName = size
      return asr
    }
    try {
      asr = await pipeline('automatic-speech-recognition', id, { ...opts, device, dtype: device === 'webgpu' ? { encoder_model: 'fp32', decoder_model_merged: 'q4' } : 'q8' })
    } catch (e) {
      asr = await pipeline('automatic-speech-recognition', id, { ...opts, device: 'wasm', dtype: 'q8' })
    }
    asrName = size
  }
  return asr
}

onmessage = async ({ data }) => {
  const { id, type } = data
  try {
    if (type === 'embed') {
      const m = await getEmbedder()
      const prefix = data.kind === 'query' ? 'query: ' : 'passage: '
      const out = await m(data.texts.map(t => prefix + t), { pooling: 'mean', normalize: true })
      const dim = out.dims[1], flat = out.data
      const vecs = data.texts.map((_, i) => flat.slice(i * dim, (i + 1) * dim))
      postMessage({ id, ok: true, result: vecs })
    } else if (type === 'asr') {
      const m = await getASR(data.size)
      const opts = { chunk_length_s: 30, stride_length_s: 5, task: 'transcribe' }
      if (data.language && data.language !== 'auto') opts.language = data.language
      const out = await m(data.audio, opts)
      postMessage({ id, ok: true, result: (out.text || '').trim() })
    } else if (type === 'warm') {
      await getEmbedder()
      if (data.asr) await getASR(data.size)
      postMessage({ id, ok: true, result: device })
    }
  } catch (e) {
    postMessage({ id, ok: false, error: String(e && e.message || e) })
  }
}
