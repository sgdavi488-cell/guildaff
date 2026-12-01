import{STORAGE_KEY}from"./config.js";import{DEMO_DATA}from"./data.js";
const clone=x=>JSON.parse(JSON.stringify(x));
export function initializeStore(){if(!localStorage.getItem(STORAGE_KEY))localStorage.setItem(STORAGE_KEY,JSON.stringify(clone(DEMO_DATA)));return getData();}
export function getData(){try{const d=JSON.parse(localStorage.getItem(STORAGE_KEY));if(!d||!Array.isArray(d.members))throw Error("invalid");return d;}catch(e){const d=clone(DEMO_DATA);localStorage.setItem(STORAGE_KEY,JSON.stringify(d));return d;}}
export function saveData(d){localStorage.setItem(STORAGE_KEY,JSON.stringify(d));window.dispatchEvent(new CustomEvent("guildaff:data-updated"));return d;}
export function updateData(fn){const d=getData();fn(d);return saveData(d);}
export function resetData(){return saveData(clone(DEMO_DATA));}
export function exportData(){const blob=new Blob([JSON.stringify(getData(),null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="guildaff-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();URL.revokeObjectURL(url);}
export async function importData(file){if(!file)throw Error("Selecione um arquivo.");const d=JSON.parse(await file.text()),keys=["guild","members","rules","events","applications","announcements","history"];if(!d||keys.some(k=>!(k in d))||!Array.isArray(d.members))throw Error("Estrutura de backup inválida.");saveData(d);return d;}