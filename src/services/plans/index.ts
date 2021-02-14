import { Plan } from "@/types";
import { firestore, firebase } from "@/services";
import { purgeValues } from "@/utils";

export async function upsert(plan: Partial<Plan>) {
  plan = purgeValues(plan);

  if (plan.id) {
    await firestore.collection("plans").doc(plan.id).update(plan);
    return plan;
  } else {
    const planDocRef = await firestore.collection("plans").add(plan);
    const planSnapshot = await planDocRef.get();
    const planData = planSnapshot.data() || {};

    Object.assign(planData, { id: planSnapshot.id });

    return planData as Plan;
  }
}

export async function getAll(filterString?: string) {
  let plansDocs;

  if (filterString)
    plansDocs = await firestore
      .collection("plans")
      .where("name", ">=", filterString)
      .where("name", "<", `${filterString}z`)
      .get();
  else 
    plansDocs = await firestore.collection("plans").get();

  const plans = plansDocs.docs.map(planDoc => {
    const plan = planDoc.data();
    Object.assign(plan, { id: planDoc?.id });
    return plan;
  });

  return plans as Plan[];
}

export async function getById(id: string) {
  const exerciseDocRef = firestore.collection("plans").doc(id);

  const planDoc = await exerciseDocRef.get();
  const plan = planDoc.data();
  Object.assign(plan, { id: planDoc?.id });

  return plan as Plan;
}

export async function getPlanData(id?: string) {
  if (!id)
    throw new Error("UID is required");

  const getPlanData = firebase.functions().httpsCallable("getPlanData");

  return (await getPlanData({ id: id }))?.data?.plan as Plan | undefined;
}

export async function deletePlan(id: string) {
  if (!id)
    throw new Error("UID is required");

  await firestore.collection("plans").doc(id).delete();
  return id;
}
