export function sanitizeUser(userDoc) {
if (!userDoc) return null;
const u = userDoc.toObject ? userDoc.toObject() : userDoc;
const { password, __v, ...rest } = u;
return rest;
}