import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

admin.initializeApp();

// Replace with YOUR Auth UID
const OWNER_UID = "uk0F8LCc3yX6ujVtjbxmME3egmU2";

// Callable function (no CORS issues)
export const adminCreateUser = functions.https.onCall(async (data, context) => {
    if (!context.auth || context.auth.uid !== OWNER_UID) {
        throw new functions.https.HttpsError("permission-denied", "Only the owner can create users.");
    }

    const { email, password, displayName } = data || {};
    if (!email || !password) {
        throw new functions.https.HttpsError("invalid-argument", "email and password are required.");
    }

    const user = await admin.auth().createUser({
        email,
        password,
        displayName: displayName || undefined,
    });

    return { uid: user.uid, email: user.email, displayName: user.displayName || "" };
});
