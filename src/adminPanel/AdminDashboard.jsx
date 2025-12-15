// src/adminPanel/AdminDashboard.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { httpsCallable } from "firebase/functions";
import { functions } from "../firebase.init";
import useAdmin from "../hooks/useAdmin";

const AdminDashboard = () => {
  const { user,  loading } = useAdmin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // temporary or final
  const [displayName, setDisplayName] = useState("");
  const [creating, setCreating] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!user) {
      setError("You must be signed in to create users.");
      return;
    }
    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    try {
      setCreating(true);

      // IMPORTANT: This must match the export name in your function file:
      // exports.adminCreateUser = functions.https.onCall(...)
      const createFn = httpsCallable(functions, "adminCreateUser");

      const res = await createFn({ email, password, displayName });
      setResult({ ...res.data, tempPassword: password });
      setEmail("");
      setPassword("");
      setDisplayName("");
    } catch (err) {
      console.error("create user failed:", err);

      // Friendly messages for common callable errors
      // (permission-denied, unauthenticated, invalid-argument, etc.)
      const code = err?.code || "";
      const msg =
        code === "functions/permission-denied"
          ? "Only the owner/admin can create users. Check OWNER_UID in the Cloud Function."
          : code === "functions/unauthenticated"
            ? "Please sign in first."
            : code === "functions/invalid-argument"
              ? "Email and password are required (check the form)."
              : err?.message || "Failed to create user.";

      setError(msg);
    } finally {
      setCreating(false);
    }
  };

  const copyCredentials = async () => {
    if (!result) return;
    const text = `Login Credentials
Email: ${result.email}
Password: ${result.tempPassword}`;
    await navigator.clipboard.writeText(text);
    alert("Credentials copied to clipboard");
  };

  if (loading) return null;


  //   if (!isAdmin) {
  //     return (
  //       <div className="min-h-[60vh] grid place-items-center">
  //         <div className="text-center">
  //           <p className="text-error text-lg font-semibold">You don’t have admin access.</p>
  //           <p className="opacity-70 text-sm mt-1">Please contact an administrator if you believe this is a mistake.</p>
  //         </div>
  //       </div>
  //     );
  //   }

  // Sidebar links (kept from your original)
  const links = (
    <>
      <li><NavLink to="/">Dashboard</NavLink></li>
      <li><NavLink to="/manage-users">Buses</NavLink></li>
      <li><NavLink to="/manage-routes">Routes</NavLink></li>
      <li><NavLink to="/reports">Reports</NavLink></li>
    </>
  );

  if (error) {
    console.log("Error:", error);
  }


  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="min-h-full bg-[#19a69f] text-white p-5 w-[240px]">
        <ul className="menu">
          {links}
        </ul>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
          <span className="text-sm opacity-70">
            Signed in as <span className="font-medium">{user?.email}</span>
          </span>
        </header>

        {/* Create User */}
        <section className="card bg-base-100 shadow">
          <div className="card-body">
            <h2 className="card-title">Create New User</h2>

            {error && (
              <div className="alert alert-error my-2">
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleCreate} className="grid gap-4 md:grid-cols-2">
              <div className="form-control">
                <label className="label"><span className="label-text">Email</span></label>
                <br />
                <input
                  type="email"
                  className="input input-bordered"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@example.com"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text">Password</span></label> <br />
                <input
                  type="text"
                  className="input input-bordered"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Temporary or final password"
                  required
                />
                <label className="label">
                  <span className="label-text-alt">
                    Share this with the user. They can change it via “Forgot password”.
                  </span>
                </label>
              </div>

              <div className="form-control md:col-span-2">
                <label className="label"><span className="label-text">Display Name (optional)</span></label> <br />
                <input
                  type="text"
                  className="input input-bordered"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g., John Doe"
                />
              </div>

              <div className="md:col-span-2">
                <button className={`btn btn-primary ${creating ? "btn-disabled" : ""}`} type="submit">
                  {creating ? "Creating..." : "Create User"}
                </button>
              </div>
            </form>

            {result && (
              <div className="alert alert-success mt-4">
                <div>
                  <p className="font-semibold">User Created</p>
                  <p>Email: <span className="font-mono">{result.email}</span></p>
                  <p>Password: <span className="font-mono">{result.tempPassword}</span></p>
                  <button className="btn btn-outline btn-sm mt-2" onClick={copyCredentials}>
                    Copy Credentials
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;








// import React, { useEffect, useState } from "react";
// import { httpsCallable } from "firebase/functions";
// // import { functions, auth } from "../firebase"; // make sure you export initialized `functions` & `auth`
// import { sendPasswordResetEmail } from "firebase/auth";
// import useAdmin from "../hooks/useAdmin";
// import { auth, functions } from "../firebase.init";

// const initialForm = { email: "", password: "", displayName: "", role: "" };

// const AdminDashboard = () => {
//     const { user, isAdmin } = useAdmin();
//     const [form, setForm] = useState(initialForm);
//     const [creating, setCreating] = useState(false);
//     const [createdInfo, setCreatedInfo] = useState(null);
//     const [users, setUsers] = useState([]);
//     const [nextPageToken, setNextPageToken] = useState(null);
//     const [loadingUsers, setLoadingUsers] = useState(false);

//     useEffect(() => {
//         if (isAdmin) loadUsers(); // auto-load
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [isAdmin]);

//     const loadUsers = async (token) => {
//         setLoadingUsers(true);
//         try {
//             const fn = httpsCallable(functions, "adminListUsers");
//             const res = await fn({ nextPageToken: token || null });
//             setUsers(token ? (prev) => [...prev, ...res.data.users] : res.data.users);
//             setNextPageToken(res.data.nextPageToken);
//         } catch (e) {
//             console.error(e);
//             alert("Failed to load users");
//         } finally {
//             setLoadingUsers(false);
//         }
//     };

//     const handleCreate = async (e) => {
//         e.preventDefault();
//         if (!form.email || !form.password) {
//             alert("Email and temporary password are required.");
//             return;
//         }
//         setCreating(true);
//         setCreatedInfo(null);
//         try {
//             const fn = httpsCallable(functions, "adminCreateUser");
//             const res = await fn({
//                 email: form.email,
//                 password: form.password,          // TEMP password
//                 displayName: form.displayName,
//                 role: form.role || null,
//             });

//             const created = res.data; // { uid, email, displayName, role }
//             setCreatedInfo({
//                 ...created,
//                 tempPassword: form.password,
//             });

//             // Reset form but keep email if you'd like
//             setForm(initialForm);
//         } catch (e) {
//             console.error(e);
//             alert(e.message || "Failed to create user");
//         } finally {
//             setCreating(false);
//         }
//     };

//     const copyCredentials = async () => {
//         if (!createdInfo) return;
//         const text = `Login Credentials
// Email: ${createdInfo.email}
// Temporary Password: ${createdInfo.tempPassword}`;
//         await navigator.clipboard.writeText(text);
//         alert("Credentials copied to clipboard");
//     };

//     const sendReset = async (email) => {
//         try {
//             await sendPasswordResetEmail(auth, email);
//             alert(`Password reset email sent to ${email}`);
//         } catch (e) {
//             console.error(e);
//             alert("Failed to send password reset email");
//         }
//     };

//     if (!isAdmin) {
//         return (
//             <div className="min-h-[60vh] grid place-items-center">
//                 <p className="text-error">You don’t have admin access.</p>
//             </div>
//         );
//     }

//     return (
//         <div className="flex min-h-screen">
//             {/* Sidebar */}
//             <aside className="min-h-full bg-[#19a69f] text-white p-5 w-[240px]">
//                 <ul className="menu">
//                     <li><span className="menu-title">Admin</span></li>
//                     <li><span className="opacity-90">Dashboard</span></li>
//                     <li><span className="opacity-90">Users</span></li>
//                     {/* add more… */}
//                 </ul>
//             </aside>

//             {/* Main content */}
//             <main className="flex-1 p-6 space-y-8">
//                 <header className="flex items-center justify-between">
//                     <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
//                     <div className="text-sm opacity-70">
//                         Signed in as <span className="font-medium">{user?.email}</span>
//                     </div>
//                 </header>

//                 {/* Create User Card */}
//                 <section className="card bg-base-100 shadow">
//                     <div className="card-body">
//                         <h2 className="card-title">Create New User</h2>
//                         <form onSubmit={handleCreate} className="grid gap-4 md:grid-cols-2">
//                             <div className="form-control">
//                                 <label className="label"><span className="label-text">Email</span></label>
//                                 <input
//                                     type="email"
//                                     className="input input-bordered"
//                                     value={form.email}
//                                     onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
//                                     required
//                                 />
//                             </div>

//                             <div className="form-control">
//                                 <label className="label"><span className="label-text">Temporary Password</span></label>
//                                 <input
//                                     type="text"
//                                     className="input input-bordered"
//                                     value={form.password}
//                                     onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
//                                     placeholder="e.g., Abc@12345"
//                                     required
//                                 />
//                                 <label className="label">
//                                     <span className="label-text-alt">
//                                         They’ll log in with this, then change it via “Forgot password”.
//                                     </span>
//                                 </label>
//                             </div>

//                             <div className="form-control">
//                                 <label className="label"><span className="label-text">Display Name (optional)</span></label>
//                                 <input
//                                     type="text"
//                                     className="input input-bordered"
//                                     value={form.displayName}
//                                     onChange={(e) => setForm(f => ({ ...f, displayName: e.target.value }))}
//                                 />
//                             </div>

//                             <div className="form-control">
//                                 <label className="label"><span className="label-text">Role (optional)</span></label>
//                                 <input
//                                     type="text"
//                                     className="input input-bordered"
//                                     placeholder="e.g., driver, manager"
//                                     value={form.role}
//                                     onChange={(e) => setForm(f => ({ ...f, role: e.target.value }))}
//                                 />
//                             </div>

//                             <div className="md:col-span-2">
//                                 <button className={`btn btn-primary ${creating ? "btn-disabled" : ""}`} type="submit">
//                                     {creating ? "Creating..." : "Create User"}
//                                 </button>
//                             </div>
//                         </form>

//                         {createdInfo && (
//                             <div className="alert alert-success mt-4">
//                                 <div>
//                                     <h3 className="font-semibold">User Created</h3>
//                                     <p>Email: <span className="font-mono">{createdInfo.email}</span></p>
//                                     <p>Temp Password: <span className="font-mono">{createdInfo.tempPassword}</span></p>
//                                     {createdInfo.role && <p>Role: {createdInfo.role}</p>}
//                                     <div className="mt-2 space-x-2">
//                                         <button className="btn btn-outline btn-sm" onClick={copyCredentials}>Copy Credentials</button>
//                                         <button className="btn btn-outline btn-sm" onClick={() => sendReset(createdInfo.email)}>
//                                             Send Password Reset Email
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>
//                         )}
//                     </div>
//                 </section>

//                 {/* Users Table (optional) */}
//                 <section className="card bg-base-100 shadow">
//                     <div className="card-body">
//                         <div className="flex items-center justify-between">
//                             <h2 className="card-title">Users</h2>
//                             <button
//                                 className="btn btn-sm"
//                                 disabled={loadingUsers || !nextPageToken}
//                                 onClick={() => loadUsers(nextPageToken)}
//                             >
//                                 {loadingUsers ? "Loading..." : nextPageToken ? "Load More" : "No more"}
//                             </button>
//                         </div>

//                         <div className="overflow-x-auto">
//                             <table className="table">
//                                 <thead>
//                                     <tr>
//                                         <th>Email</th>
//                                         <th>Name</th>
//                                         <th>Role</th>
//                                         <th>Actions</th>
//                                     </tr>
//                                 </thead>
//                                 <tbody>
//                                     {users.map(u => (
//                                         <tr key={u.uid}>
//                                             <td className="font-mono">{u.email}</td>
//                                             <td>{u.displayName}</td>
//                                             <td>{u.role}</td>
//                                             <td>
//                                                 <button className="btn btn-ghost btn-xs" onClick={() => sendReset(u.email)}>
//                                                     Send Reset
//                                                 </button>
//                                             </td>
//                                         </tr>
//                                     ))}
//                                     {users.length === 0 && (
//                                         <tr><td colSpan={4} className="opacity-60">No users loaded yet.</td></tr>
//                                     )}
//                                 </tbody>
//                             </table>
//                         </div>
//                     </div>
//                 </section>
//             </main>
//         </div>
//     );
// };

// export default AdminDashboard;
