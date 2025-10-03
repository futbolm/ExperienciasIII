const ContenedorTestimonio=document.getElementById('contenedorTestimonio')

const NexTestimonio=document.getElementById('ArrowRighT');
const PrevTestimonio=document.getElementById('ArrowLefT');  

const DesplazaminetoTestimonio=350; 

NexTestimonio.addEventListener('click',()=>{
    ContenedorTestimonio.scrollBy({left:DesplazaminetoTestimonio,behavior:'smooth'}); 
})

PrevTestimonio.addEventListener('click',()=>{
    ContenedorTestimonio.scrollBy({left:-DesplazaminetoTestimonio,behavior:'smooth'}); 
})