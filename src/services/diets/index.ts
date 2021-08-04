import { Exercise, Diet } from "@/types";
import { firestore } from "@/services";
import { purgeValues } from "@/utils";

export async function upsert(diet: Partial<Exercise>) {
  diet = purgeValues(diet);

  if (diet.id) {
    await firestore.collection("diets").doc(diet.id).update(diet);
  } else {
    await firestore.collection("diets").add(diet);
  }
}

export async function getAll(filterString?: string) {
  let dietsDocs;

  if (filterString)
    dietsDocs = await firestore
      .collection("diets")
      .where("name", ">=", filterString)
      .where("name", "<", `${filterString}z`)
      .get();
  else 
    dietsDocs = await firestore.collection("diets").get();

  const diets = dietsDocs.docs.map(dietDoc => {
    const diet = dietDoc.data();
    Object.assign(diet, { id: dietDoc?.id });
    return diet;    
  });

  return diets as Diet[];
}

export async function getById(id: string) {
  const exerciseDocRef = firestore.collection("diets").doc(id);

  const dietDoc = await exerciseDocRef.get();
  const diet = dietDoc.data();
  Object.assign(diet, { id: dietDoc?.id });

  return diet as Exercise;
}

export async function remove(id: string) {
  if (!id)
    throw new Error("UID is required");

  await firestore.collection("diets").doc(id).delete();
}
