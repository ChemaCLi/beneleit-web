import { Exercise } from "@/types";
import { firestore, firebase } from "@/services";
import { purgeValues } from "@/utils";

export async function upsert(exercise: Partial<Exercise>) {
  exercise = purgeValues(exercise);

  if (exercise.id) {
    await firestore.collection("exercises").doc(exercise.id).update(exercise);
  } else {
    await firestore.collection("exercises").add(exercise);
  }
}

export async function getAll(filterString?: string) {
  const getAllUsers = firebase.functions().httpsCallable("getAllUsers");
  const results = await getAllUsers()

  return results?.data;
}

export async function resetPassword(email: string) {
  await firebase.auth().sendPasswordResetEmail(email);
}
