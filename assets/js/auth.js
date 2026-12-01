import{ADMIN_CONFIG,SESSION_KEY}from"./config.js";
export function login(user,pass){if(user!==ADMIN_CONFIG.username||pass!==ADMIN_CONFIG.password)return false;sessionStorage.setItem(SESSION_KEY,"active");return true;}
export function isAuthenticated(){return sessionStorage.getItem(SESSION_KEY)==="active";}
export function logout(){sessionStorage.removeItem(SESSION_KEY);}