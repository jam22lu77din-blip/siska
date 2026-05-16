;(function(){
    function getUser(){
        try{ return JSON.parse(localStorage.getItem('siska_user') || 'null'); }catch(e){ return null; }
    }

    function logout(){
        localStorage.removeItem('siska_user');
        window.location.href = '../index.html';
    }

    function requireRole(role){
        const user = getUser();
        if(!user || user.role !== role){
            // redirect to appropriate login (relative)
            if(role === 'admin') window.location.href = '../admin/login.html';
            else window.location.href = '../warga/login.html';
            return;
        }
        // enhance nav: replace Login/Logout links and show identifier
        const nav = document.querySelector('header nav');
        if(nav){
            const name = user.username || user.identifier || '';
            if(name){
                const el = document.createElement('span');
                el.textContent = ' ' + name;
                el.style.fontWeight = '600';
                el.style.marginLeft = '0.6rem';
                nav.appendChild(el);
            }
            // convert any login/logout links to use logout
            const anchors = nav.querySelectorAll('a');
            anchors.forEach(a=>{
                const txt = (a.textContent||'').toLowerCase();
                if(txt.includes('logout') || txt.includes('login')){
                    a.href = '#';
                    a.onclick = function(e){ e.preventDefault(); logout(); };
                }
            });
        }
    }

    window.siskaAuth = { getUser, logout, requireRole };
})();
