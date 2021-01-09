import { Exercise } from "@/types";
import { firestore } from "@/services";

const purgeValues = (values: any = {}) => {
  Object.keys(values).forEach(key => {
    if (values[key] === undefined) {
      delete values[key];
    }
  })
  return values;
};

export async function upsert(exercise: Partial<Exercise>) {
  console.log({ exercise });
  console.log({
    values: purgeValues(exercise)
  });
  if (exercise.id) {
    await firestore.collection("exercises").doc(exercise.id).update(exercise);
  } else {
    await firestore.collection("exercises").add(exercise);
  }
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
