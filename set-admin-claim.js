// Run locally on a trusted computer only. NEVER upload the service account JSON.
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");
admin.initializeApp({credential:admin.credential.cert(serviceAccount)});
const email = "riyajkurehi88@gmail.com";
(async()=>{
  const user = await admin.auth().getUserByEmail(email);
  await admin.auth().setCustomUserClaims(user.uid,{admin:true});
  console.log("Admin claim granted to",email);
  process.exit(0);
})().catch(e=>{console.error(e);process.exit(1)});