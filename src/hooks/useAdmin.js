import { useEffect, useState } from "react";
import { onAuthStateChanged, getIdTokenResult } from "firebase/auth";
import { auth } from "../firebase.init";

export default function useAdmin() {
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, async (u) => {
            setUser(u);
            if (!u) {
                setIsAdmin(false);
                setLoading(false);
                return;
            }
            const token = await getIdTokenResult(u, true); // force refresh to get latest claims
            console.log("claims:", token.claims); // should contain { admin: true } after step 2

            setIsAdmin(!!token.claims.admin);
            setLoading(false);
        });
        return () => unsub();
    }, []);

    return { user, isAdmin, loading };
}
