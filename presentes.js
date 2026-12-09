
(()=>{
  const select=document.getElementById('momento-presente'),
        field=document.getElementById('pix-valor'),
        livre=document.getElementById('pix-livre'),
        panel=document.getElementById('pix-pagamento'),
        status=document.querySelector('#presentes .orientacao');
  const brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
  const chavePix='dabivisualdesign@gmail.com';
  const codigoPix='00020126480014BR.GOV.BCB.PIX0126dabivisualdesign@gmail.com5204000053039865802BR5911DABI VISUAL6011LAGOA SANTA62070503***63041945';
  function update(){
    livre.hidden=select.value!=='livre';
    let raw=(select.value==='livre'?field.value:select.value).trim();
    let amount=Number(raw.replace(',','.'));
    let valid=/^\d{1,8}([,.]\d{1,2})?$/.test(raw)&&amount>0;
    panel.hidden=!valid;
    status.textContent='';
    if(valid) document.getElementById('presente-valor').textContent='Presente simbólico de '+brl.format(amount);
  }
  if(select) select.addEventListener('change',update);
  if(field) field.addEventListener('input',update);
  document.getElementById('pix-copiar').addEventListener('click',async()=>{
    try{
      await navigator.clipboard.writeText(codigoPix);
      status.textContent='Pix copia e cola copiado.';
    }catch{
      try{
        await navigator.clipboard.writeText(chavePix);
        status.textContent='Chave Pix copiada.';
      }catch{
        status.textContent='Não foi possível copiar o Pix.';
      }
    }
  });
  update();
})();
