import { Exercise } from "@/types";
import { firestore } from "@/services";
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
  let exercisesDocs;

  if (filterString)
    exercisesDocs = await firestore
      .collection("exercises")
      .where("name", ">=", filterString)
      .where("name", "<", `${filterString}z`)
      .get();
  else 
    exercisesDocs = await firestore.collection("exercises").get();

  const exercises = exercisesDocs.docs.map(exerciseDoc => {
    const exercise = exerciseDoc.data();
    Object.assign(exercise, { id: exerciseDoc?.id });
    return exercise;    
  });

  return exercises as Exercise[];
}

export async function getById(id: string) {
  const exerciseDocRef = firestore.collection("exercises").doc(id);

  const exerciseDoc = await exerciseDocRef.get();
  const exercise = exerciseDoc.data();
  Object.assign(exercise, { id: exerciseDoc?.id });

  return exercise as Exercise;
}

export async function remove(id: string) {
  if (!id)
    throw new Error("UID is required");

  await firestore.collection("exercises").doc(id).delete();
}
