const textarea= document.getElementById('textBox');
const Copybtn = document.getElementById('copyBtn');
const PasteBtn= document.getElementById('pasteBtn');
const StatusMsg = document.getElementById('statusMsg');
// the copy feature:-
 Copybtn.addEventListener('click',()=>{
    const TextCopy= textarea.value;
    navigator.clipboard.writeText(TextCopy).then(()=>{
        StatusMsg.innerText=TextCopy+'  copied to clipboard';
        history.push(TextCopy);
    }).catch((err)=>{
        StatusMsg.innerText='failed to Copy';
    })
 });
 //the paste feature:-
 PasteBtn.addEventListener('click',()=>{
   navigator.clipboard.readText().then((textPasted)=>{
    textarea.value=textPasted;
StatusMsg.innerText='pasted from clipboard';
history.push(textPasted);
   }).catch((err)=>{
    StatusMsg.innerText='failed to paste';
   })

 });
 // history feature:-
 const historylist= document.getElementById('historylist');
 const history=[];
 