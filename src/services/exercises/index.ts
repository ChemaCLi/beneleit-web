import { Exercise } from "@/types";
import { firestore } from "@/services";

export async function upsert(exercise: Partial<Exercise>) {
  console.log({exercise})
}

export async function getAll() {
  const exercisesDocs = await firestore.collection("exercises").get();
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
