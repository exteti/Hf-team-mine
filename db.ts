import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from './firebase';
import type { Player, Scrim, Achievement } from '@/types';

// ─── Players ───────────────────────────────────────────────────────────────────

export async function getPlayers(): Promise<Player[]> {
  const q = query(collection(db, 'players'), orderBy('createdAt', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Player));
}

export async function addPlayer(data: Omit<Player, 'id'>): Promise<string> {
  const ref_ = await addDoc(collection(db, 'players'), {
    ...data,
    createdAt: Timestamp.now().toDate().toISOString(),
  });
  return ref_.id;
}

export async function updatePlayer(id: string, data: Partial<Player>): Promise<void> {
  await updateDoc(doc(db, 'players', id), data as Record<string, unknown>);
}

export async function deletePlayer(id: string): Promise<void> {
  await deleteDoc(doc(db, 'players', id));
}

// ─── Scrims ────────────────────────────────────────────────────────────────────

export async function getScrims(): Promise<Scrim[]> {
  const q = query(collection(db, 'scrims'), orderBy('date', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Scrim));
}

export async function addScrim(data: Omit<Scrim, 'id'>): Promise<string> {
  const ref_ = await addDoc(collection(db, 'scrims'), {
    ...data,
    createdAt: Timestamp.now().toDate().toISOString(),
  });
  return ref_.id;
}

export async function updateScrim(id: string, data: Partial<Scrim>): Promise<void> {
  await updateDoc(doc(db, 'scrims', id), data as Record<string, unknown>);
}

export async function deleteScrim(id: string): Promise<void> {
  await deleteDoc(doc(db, 'scrims', id));
}

// ─── Achievements ──────────────────────────────────────────────────────────────

export async function getAchievements(): Promise<Achievement[]> {
  const q = query(collection(db, 'achievements'), orderBy('date', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Achievement));
}

export async function addAchievement(data: Omit<Achievement, 'id'>): Promise<string> {
  const ref_ = await addDoc(collection(db, 'achievements'), data);
  return ref_.id;
}

export async function updateAchievement(id: string, data: Partial<Achievement>): Promise<void> {
  await updateDoc(doc(db, 'achievements', id), data as Record<string, unknown>);
}

export async function deleteAchievement(id: string): Promise<void> {
  await deleteDoc(doc(db, 'achievements', id));
}

// ─── Storage ───────────────────────────────────────────────────────────────────

export async function uploadPlayerImage(file: File, playerId: string): Promise<string> {
  const storageRef = ref(storage, `players/${playerId}/${file.name}`);
  await uploadBytes(storageRef, file);
  return await getDownloadURL(storageRef);
}

export async function deletePlayerImage(url: string): Promise<void> {
  try {
    const storageRef = ref(storage, url);
    await deleteObject(storageRef);
  } catch {
    // ignore if not found
  }
}
