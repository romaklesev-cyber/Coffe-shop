(function(){
  var tabs=[].slice.call(document.querySelectorAll('.tab'));
  function pick(i){tabs.forEach(function(t,k){
    var on=k===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;
    document.getElementById(t.getAttribute('aria-controls')).hidden=!on});tabs[i].focus()}
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){pick(i)});
    t.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight')pick((i+1)%tabs.length);
      if(e.key==='ArrowLeft')pick((i+tabs.length-1)%tabs.length)});
  });

  var now=new Date(),day=now.getDay(),h=now.getHours()+now.getMinutes()/60;
  var wk=day>0&&day<6,open=wk?8:9,close=wk?21:22,isOpen=h>=open&&h<close;
  var st=document.getElementById('status');
  st.className='status'+(isOpen?' open':'');
  document.getElementById('stext').textContent=isOpen?'Открыто сейчас до '+close+':00':'Сейчас закрыто, откроемся в '+(h<open?open:(day===5?9:(day===6?8:8)))+':00';
  [].forEach.call(document.querySelectorAll('#hours li'),function(li){
    if(li.dataset.d.split(',').indexOf(String(day))>-1)li.className='today'});
  document.getElementById('y').textContent=now.getFullYear();

  var f=document.getElementById('book'),m=document.getElementById('msg');
  var di=f.elements.d;di.min=now.toISOString().slice(0,10);
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var d=f.elements;
    if(!d.n.value.trim()||!d.d.value||!d.t.value){m.textContent='Укажите имя, дату и время.';return}
    var body='Бронь: '+d.n.value.trim()+', '+d.d.value+' в '+d.t.value+', гостей: '+d.g.value;
    location.href='mailto:hello@example.com?subject='+encodeURIComponent('Бронь стола')+'&body='+encodeURIComponent(body);
    m.textContent='Открываем письмо с вашей заявкой.';
  });
})();
