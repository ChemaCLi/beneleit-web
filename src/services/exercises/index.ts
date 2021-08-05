import { Exercise } from "@/types";
import { firestore } from "@/services";
import { purgeValues } from "@/utils";
import algoliasearch from "algoliasearch";

const APPLICATION_ID = 'VTQ337YGRY'
const SEARCH_API_KEY = '5325b44397b7168904ca6398fd79d0f0'
const ALGOLIA_INDEX = 'beneleit_training_web'

const client = algoliasearch(APPLICATION_ID, SEARCH_API_KEY)
const index = client.initIndex(ALGOLIA_INDEX)

export async function reindexSearch() {
  const exercises = await getAll();
  const indexableExercises = exercises
    .map(e => ({ objectID: e.id, ...e }))

  await index.saveObjects(indexableExercises);
}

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
  let algoliaResults = null;

  if (filterString) {
    const { hits } = await index.search(filterString, {
      hitsPerPage: 1000
    })

    algoliaResults = hits.map(hit => {
      const {
        objectID: id,
        type,
        gender,
        thumbnailUrl,
        _highlightResult
      } = hit as any

      const { name: { value: name } } = _highlightResult as any

      return { id, name, type, gender, thumbnailUrl };
    })
  } else {
    exercisesDocs = await firestore.collection("exercises").get();
  }

  const exercises = algoliaResults || exercisesDocs?.docs.map(exerciseDoc => {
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
