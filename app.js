// Домашняя работа 11. Асинхронность и Promise
console.log('Старт! Файл подключён');

// Ваш код — ниже.
const _delay=1500;
const successButton=document.querySelector('#success');
const failureButton=document.querySelector('#failure');
const retryButton=document.querySelector('#retry');
const result=document.querySelector('#result');
const loading=document.querySelector('#loading');

let lastSuccess=true;
retryButton.disabled=true;
function showResult(message, isError=false){
    result.textContent=message;
    result.classList.toggle('error', isError);
}

function orderFood(isSuccess){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if(isSuccess){
                resolve('Заказ готов');
            }else{
                reject(new Error('на кухне закончились продукты'));
            }
        }, _delay);
    });
}
function setBusy(isBusy){
    loading.textContent=isBusy?'Заказ готовится':'Ожидание';
    successButton.disabled=isBusy;
    failureButton.disabled=isBusy;
    retryButton.disabled=isBusy;
}

function makeOrder(isSuccess){
    lastSuccess=isSuccess;
    setBusy(true);
    showResult('Заказ отправлен');
    orderFood(isSuccess)
        .then((message)=>{
            showResult(message);
        })
        .catch((error)=>{
            showResult(`Ошибка заказа: ${error.message}`, true);
        })
        .finally(()=>{
            setBusy(false);
        });
}

successButton.addEventListener('click',()=>{makeOrder(true);});
failureButton.addEventListener('click',()=>{makeOrder(false);});
retryButton.addEventListener('click',()=>{makeOrder(lastSuccess);});