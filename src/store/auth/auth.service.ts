import { inject, Injectable } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from '@angular/fire/auth';
import { doc, Firestore, setDoc } from '@angular/fire/firestore';
import { from } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthServices {
  private auth: Auth = inject(Auth);
  private firestore: Firestore = inject(Firestore);

  // login
  login(email: any, password: any) {
    return from(signInWithEmailAndPassword(this.auth, email, password));
  }

  // register
  register(email: any, password: any) {
    return from(createUserWithEmailAndPassword(this.auth, email, password));
  }
  // logout
  logout() {
    return from(signOut(this.auth));
  }

  //   creating user document in firebase
  createUserDocument(uid: string, name: string, email: string) {
    const userDocRef = doc(this.firestore, `users/${uid}`);
    const userData = { uid, name, email };
    return from(setDoc(userDocRef, userData));
  }
}
