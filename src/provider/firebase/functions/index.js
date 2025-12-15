


// functions/index.js
import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
admin.initializeApp();

const OWNER_UID = "uk0F8LCc3yX6ujVtjbxmME3egmU2";

export const adminCreateUser = functions.https.onCall(async (data, context) => {
    if (!context.auth || context.auth.uid !== OWNER_UID) {
        throw new functions.https.HttpsError("permission-denied", "Owner only.");
    }
    const { email, password, displayName } = data || {};
    if (!email || !password) {
        throw new functions.https.HttpsError("invalid-argument", "email and password are required.");
    }
    const user = await admin.auth().createUser({ email, password, displayName: displayName || undefined });
    return { uid: user.uid, email: user.email, displayName: user.displayName || "" };
});





// import * as functions from "firebase-functions";
// import * as admin from "firebase-admin";

// admin.initializeApp();

// // Replace this with YOUR Firebase Auth UID (get it from Firebase Console -> Authentication)
// // const OWNER_UID = import.meta.env.VITE_FIREBASE_ADMIN_UID
// const OWNER_UID = "uk0F8LCc3yX6ujVtjbxmME3egmU2"

// export const adminCreateUser = functions.https.onCall(async (data, context) => {
//     // Only allow the owner UID to call this (simplest & safest)
//     if (!context.auth || context.auth.uid !== OWNER_UID) {
//         throw new functions.https.HttpsError("permission-denied", "Only the owner can create users.");
//     }

//     const { email, password, displayName } = data || {};
//     if (!email || !password) {
//         throw new functions.https.HttpsError("invalid-argument", "email and password are required.");
//     }

//     const userRecord = await admin.auth().createUser({
//         email,
//         password,              // temporary or final; user can change later via "Forgot password"
//         displayName: displayName || undefined,
//     });

//     return {
//         uid: userRecord.uid,
//         email: userRecord.email,
//         displayName: userRecord.displayName || "",
//     };
// });
