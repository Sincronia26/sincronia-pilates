// Conexión con Firebase (plan gratuito Spark: Authentication + Firestore).
// No hace falta tocar este archivo: la configuración va en config.js
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithRedirect, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, memoryLocalCache, collection, doc, onSnapshot, setDoc, deleteDoc, getDoc, getDocs, getDocsFromServer, query, where, writeBatch, serverTimestamp, disableNetwork, enableNetwork } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { firebaseConfig } from './config.js';

export const configurado = !!(firebaseConfig && firebaseConfig.apiKey && !String(firebaseConfig.apiKey).startsWith('PEGAR'));

export function start(persistir = true) {
  if (!configurado) return null;
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  let db;
  try {
    db = initializeFirestore(app, { localCache: persistir ? persistentLocalCache({ tabManager: persistentMultipleTabManager() }) : memoryLocalCache() });
  } catch (e) {
    db = initializeFirestore(app, { localCache: memoryLocalCache() });
  }
  const rows = s => s.docs.map(d => ({ ...d.data(), id: d.id }));
  return {
    onUser: cb => onAuthStateChanged(auth, cb),
    async login() {
      const p = new GoogleAuthProvider();
      p.setCustomParameters({ prompt: 'select_account' });
      try { await signInWithPopup(auth, p); }
      catch (e) {
        if (['auth/popup-blocked', 'auth/operation-not-supported-in-environment', 'auth/cancelled-popup-request'].includes(e.code)) return signInWithRedirect(auth, p);
        throw e;
      }
    },
    logout: () => signOut(auth),
    listen: (col, cb, err) => onSnapshot(collection(db, col), { includeMetadataChanges: true }, s => cb(rows(s), s.metadata), err),
    listenDoc: (col, id, cb, err) => onSnapshot(doc(db, col, id), s => cb(s.exists() ? s.data() : null), err),
    put: (col, id, data) => setDoc(doc(db, col, id), data),
    del: (col, id) => deleteDoc(doc(db, col, id)),
    async get(col, id) { const s = await getDoc(doc(db, col, id)); return s.exists() ? { ...s.data(), id: s.id } : null; },
    async where(col, campo, valor) { return rows(await getDocs(query(collection(db, col), where(campo, '==', valor)))); },
    async batch(ops) {
      for (let i = 0; i < ops.length; i += 400) {
        const b = writeBatch(db);
        ops.slice(i, i + 400).forEach(o => o[0] === 'set' ? b.set(doc(db, o[1], o[2]), o[3]) : b.delete(doc(db, o[1], o[2])));
        await b.commit();
      }
    },
    // Al volver a la app (desde WhatsApp u otra app) reconecta enseguida y trae las fichas nuevas
    async refrescar() {
      try { await disableNetwork(db); } finally { await enableNetwork(db); }
      return rows(await getDocsFromServer(collection(db, 'respuestas')));
    },
    ahora: serverTimestamp
  };
}
