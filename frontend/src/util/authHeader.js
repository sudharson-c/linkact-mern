// client/src/util/authHeader.js
export default function authHeader(getState) {
    const t = getState().auth.accessToken;
    return t ? { Authorization: `Bearer ${t}` } : {};
}
