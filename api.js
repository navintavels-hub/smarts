// assets/api.js
// Firestore data-access layer (database only — no Firebase Auth).
// Collections used:
//   users               { fullName, email, phone, address, password, role, createdAt }
//   complaints          { title, category, department, priority, description,
//                          location, status, userId, userName, assignedTo,
//                          createdAt, updatedAt }
//   complaints/{id}/updates   { note, status, author, createdAt }  (status timeline)
//   notifications       { userId, title, message, read, createdAt }
//   categories          { name, description, department, complaintCount }

import {
  db,
  collection,
  doc,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from "./firebase-init.js";

/* ---------------------------- Users ---------------------------- */

export async function createUser(userData) {
  const ref = await addDoc(collection(db, "users"), {
    ...userData,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function findUserByEmail(email) {
  const q = query(collection(db, "users"), where("email", "==", email));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const d = snap.docs[0];
  return { id: d.id, ...d.data() };
}

export async function getUser(userId) {
  const snap = await getDoc(doc(db, "users", userId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function updateUser(userId, data) {
  await updateDoc(doc(db, "users", userId), data);
}

export async function getAllUsers() {
  const snap = await getDocs(collection(db, "users"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/* -------------------------- Complaints -------------------------- */

export async function submitComplaint(complaintData) {
  const ref = await addDoc(collection(db, "complaints"), {
    ...complaintData,
    status: complaintData.status || "Pending",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function getComplaint(complaintId) {
  const snap = await getDoc(doc(db, "complaints", complaintId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function getComplaintsByUser(userId) {
  const q = query(
    collection(db, "complaints"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getAllComplaints(max = 100) {
  const q = query(
    collection(db, "complaints"),
    orderBy("createdAt", "desc"),
    limit(max)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getComplaintsByStatus(status) {
  const q = query(collection(db, "complaints"), where("status", "==", status));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getComplaintsAssignedTo(staffId) {
  const q = query(collection(db, "complaints"), where("assignedTo", "==", staffId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function updateComplaintStatus(complaintId, status, note, author) {
  await updateDoc(doc(db, "complaints", complaintId), {
    status,
    updatedAt: serverTimestamp(),
  });
  await addDoc(collection(db, "complaints", complaintId, "updates"), {
    status,
    note: note || "",
    author: author || "System",
    createdAt: serverTimestamp(),
  });
}

export async function getComplaintUpdates(complaintId) {
  const q = query(
    collection(db, "complaints", complaintId, "updates"),
    orderBy("createdAt", "asc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/* ------------------------- Notifications ------------------------- */

export async function addNotification(userId, title, message) {
  await addDoc(collection(db, "notifications"), {
    userId,
    title,
    message,
    read: false,
    createdAt: serverTimestamp(),
  });
}

export async function getNotifications(userId) {
  const q = query(
    collection(db, "notifications"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function markNotificationRead(notificationId) {
  await updateDoc(doc(db, "notifications", notificationId), { read: true });
}

/* -------------------------- Categories -------------------------- */

export async function getCategories() {
  const snap = await getDocs(collection(db, "categories"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function addCategory(categoryData) {
  const ref = await addDoc(collection(db, "categories"), categoryData);
  return ref.id;
}

export async function updateCategory(categoryId, data) {
  await updateDoc(doc(db, "categories", categoryId), data);
}

export async function deleteCategory(categoryId) {
  await deleteDoc(doc(db, "categories", categoryId));
}
