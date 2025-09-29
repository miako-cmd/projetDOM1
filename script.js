//Sélectionne tous les produits
const products=document.querySelectorAll('.card-body');
 const totalPriceEl=document.querySelectorAll('.total');
products.forEach(product=>{
    const plusBtn=product.querySelector('.fa-plus-circle');
    const minusBtn=product.querySelector('.fa-minus-circle');
    const quantityEl=product.querySelector('.quantity');
    const priceEl=product.querySelector('.unit-price');
   
    //mise à jour total
    const update = (qty) =>{
        quantityEl.textContent = qty;
        updateTotal();
    };

    //bouton+
    plusBtn.addEventListener('click',()=>{
        let qty = parseInt(quantityEl.textContent);
        qty++;
        update(qty);
    });


    //-bouton
    minusBtn.addEventListener('click',()=>{
        let qty = parseInt(quantityEl.textContent);
        if(qty>0){
            qty--;
            update(qty);
        }
    });
});

    function updateTotal(){
        let total=0;
        document.querySelectorAll('.card-body').forEach(prod=>{
            const qty=parseInt(prod.querySelector('.quantity').textContent);
            const priceText=prod.querySelector('unit-price').textContent;
            const price=parseFloat(priceText.replace('$',''));
            total +=qty*price;
        });
        totalPriceEl.textContent=total +'$';
    }

    const resetBtn = document.getElementById('reset');

    resetBtn.addEventListener('click',()=>{
        document.querySelectorAll('.card-body').forEach(prod=>{
            prod.querySelectorAll('.quantity').textContent='0';
            });
            updateTotal();
        });
    
        document.querySelectorAll('fa-heart').forEach(heart=>{
            heart.addEventListener('click',()=>{
                heart.classList.toggle('liked');
                heart.computedStyleMap.color=heart.classList.contains('liked')?'red':'black';
            });
        });