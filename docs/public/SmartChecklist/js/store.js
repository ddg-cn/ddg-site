// Local storage for audits, findings and photos (IndexedDB). Nothing leaves the device.

const DB_NAME = 'smart-checklist'
const DB_VER = 1
let dbp = null

function db() {
  if (dbp) return dbp
  dbp = new Promise((res, rej) => {
    const r = indexedDB.open(DB_NAME, DB_VER)
    r.onupgradeneeded = () => {
      const d = r.result
      if (!d.objectStoreNames.contains('audits')) d.createObjectStore('audits', { keyPath: 'id' })
      if (!d.objectStoreNames.contains('findings')) {
        const s = d.createObjectStore('findings', { keyPath: 'id' })
        s.createIndex('audit', 'auditId')
      }
      if (!d.objectStoreNames.contains('blobs')) d.createObjectStore('blobs', { keyPath: 'id' })
      if (!d.objectStoreNames.contains('cache')) d.createObjectStore('cache', { keyPath: 'k' })
    }
    r.onsuccess = () => res(r.result)
    r.onerror = () => rej(r.error)
  })
  return dbp
}

async function tx(store, mode, fn) {
  const d = await db()
  return new Promise((res, rej) => {
    const t = d.transaction(store, mode)
    const s = t.objectStore(store)
    let out
    Promise.resolve(fn(s)).then(v => { out = v })
    t.oncomplete = () => res(out)
    t.onerror = () => rej(t.error)
  })
}

const req = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error) })

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

export const put = (store, obj) => tx(store, 'readwrite', s => req(s.put(obj)))
export const get = (store, id) => tx(store, 'readonly', s => req(s.get(id)))
export const del = (store, id) => tx(store, 'readwrite', s => req(s.delete(id)))
export const all = store => tx(store, 'readonly', s => req(s.getAll()))
export const byAudit = auditId => tx('findings', 'readonly', s => req(s.index('audit').getAll(auditId)))

export async function putBlob(blob, kind) {
  const id = uid()
  await put('blobs', { id, kind, type: blob.type, blob })
  return id
}
export async function blobURL(id) {
  const r = await get('blobs', id)
  return r ? URL.createObjectURL(r.blob) : null
}
export async function blobDataURL(id) {
  const r = await get('blobs', id)
  if (!r) return null
  return new Promise(res => { const f = new FileReader(); f.onload = () => res(f.result); f.readAsDataURL(r.blob) })
}

export async function cacheGet(k) { const r = await get('cache', k); return r ? r.v : null }
export async function cacheSet(k, v) { return put('cache', { k, v }) }

export async function deleteAudit(auditId) {
  const fs = await byAudit(auditId)
  for (const f of fs) {
    for (const b of [...(f.photos || []), f.audio].filter(Boolean)) await del('blobs', b)
    await del('findings', f.id)
  }
  await del('audits', auditId)
}
