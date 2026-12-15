export function quantityInLiters(quantity,unit){
 if(!Number.isFinite(quantity)||quantity<=0||!['l','hl'].includes(unit))throw new RangeError('Ungültige Menge');
 const liters=quantity*(unit==='hl'?100:1);
 if(!Number.isSafeInteger(liters)||liters>1000000000)throw new RangeError('Bitte eine ganze Literzahl bis 1 Mrd. angeben');
 return liters;
}
export function growerRevenue({quantity,unit,price,priceUnit,fee,cost}){
 const liters=quantityInLiters(quantity,unit);
 if(![price,fee,cost].every(Number.isFinite)||price<0||fee<0||fee>100||cost<0||!['l','hl'].includes(priceUnit))throw new RangeError('Ungültige Kalkulation');
 const gross=liters*(priceUnit==='hl'?price/100:price);
 const commission=gross*fee/100;
 return {liters,gross,commission,net:gross-commission-cost,netPerLiter:(gross-commission-cost)/liters};
}
export function validGrape(s){return typeof s==='string'&&/^[\p{L}\p{M}][\p{L}\p{M} .–-]{0,79}$/u.test(s);}
