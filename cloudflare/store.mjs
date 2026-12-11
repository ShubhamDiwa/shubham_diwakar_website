import { AsyncLocalStorage } from 'node:async_hooks';
export const runtime = new AsyncLocalStorage();
export function getStore({name}) {
 const db=runtime.getStore().DB;
 return {
  async getWithMetadata(key) {
   const row=await db.prepare('SELECT value, etag FROM app_store WHERE namespace=? AND key=?').bind(name,key).first();
   return row ? {data:JSON.parse(row.value),etag:row.etag} : null;
  },
  async get(key) {return (await this.getWithMetadata(key))?.data ?? null;},
  async setJSON(key,value,options={}) {
   const etag=crypto.randomUUID(), data=JSON.stringify(value);
   let query;
   if(options.onlyIfNew)query=db.prepare('INSERT OR IGNORE INTO app_store(namespace,key,value,etag) VALUES(?,?,?,?)').bind(name,key,data,etag);
   else if(options.onlyIfMatch)query=db.prepare('UPDATE app_store SET value=?,etag=? WHERE namespace=? AND key=? AND etag=?').bind(data,etag,name,key,options.onlyIfMatch);
   else query=db.prepare('INSERT INTO app_store(namespace,key,value,etag) VALUES(?,?,?,?) ON CONFLICT(namespace,key) DO UPDATE SET value=excluded.value,etag=excluded.etag').bind(name,key,data,etag);
   const result=await query.run();return {modified:result.meta.changes===1,etag};
  }
 };
}
