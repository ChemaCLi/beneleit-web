import { firebase } from "../firebase";

export async function signInWithEmailAndPassword(
  email: string | undefined | null,
  password: string | undefined | null,
) {
  try {
    if (!email || !password)
      throw new Error("invalid email or password");

    return await firebase
      .auth()
      .signInWithEmailAndPassword(email, password);
  } catch (error) {
    throw error;
  }
}

export async function signUpWithEmailAndPassword(
  email: string | undefined | null,
  password: string | undefined | null,
) {
  try {
    if (!email || !password)
      throw new Error("Error: invalid email or password");

    return await firebase
      .auth()
      .createUserWithEmailAndPassword(email, password);
  } catch (error) {
    throw error;
  }
}

export async function signOut() {
  try {
    return await firebase.auth().signOut();
  } catch (error) {
    console.error(error);
  }
}

export async function passwordReset(email: string) {
  return await firebase.auth().sendPasswordResetEmail(email);
}
