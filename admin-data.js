;(function(){
    const KEY_PREFIX = 'siska_';
    function storageKey(name){ return KEY_PREFIX + name; }
    function getList(name){
        try{ return JSON.parse(localStorage.getItem(storageKey(name)) || '[]'); }
        catch(e){ return []; }
    }
    function saveList(name, list){
        localStorage.setItem(storageKey(name), JSON.stringify(list));
    }
    function generateId(){
        return Date.now().toString(36) + Math.random().toString(36).slice(2,8);
    }

    function add(name, item){
        const list = getList(name);
        item.id = generateId();
        list.unshift(item);
        saveList(name, list);
        return item;
    }
    function update(name, id, patch){
        const list = getList(name);
        const idx = list.findIndex(x=>x.id === id);
        if(idx === -1) return false;
        list[idx] = Object.assign({}, list[idx], patch);
        saveList(name, list);
        return true;
    }
    function remove(name, id){
        const list = getList(name);
        const next = list.filter(x=>x.id !== id);
        saveList(name, next);
        return true;
    }
    
    // Account management for warga
    function addAccount(nik, password, nama){
        const accounts = getList('warga_akun');
        accounts.push({nik, password, nama, createdAt: new Date().toISOString()});
        saveList('warga_akun', accounts);
    }
    function verifyAccount(nik, password){
        const accounts = getList('warga_akun');
        return accounts.find(a=>a.nik===nik && a.password===password);
    }
    function getAccountByNik(nik){
        const accounts = getList('warga_akun');
        return accounts.find(a=>a.nik===nik);
    }

    window.adminData = { getList, saveList, add, update, remove, addAccount, verifyAccount, getAccountByNik };
})();
