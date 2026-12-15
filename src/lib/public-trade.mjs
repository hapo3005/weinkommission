export function calculateTrade({liters,price,unit,fee,freight,capacity}){
 const values=[liters,price,fee,freight,capacity];
 if(!values.every(Number.isFinite)||liters<=0||price<0||fee<0||fee>100||freight<0||capacity<=0||!['l','hl'].includes(unit))throw new RangeError('Ungültige Eingabe');
 const perLiter=unit==='hl'?price/100:price;
 const goods=liters*perLiter;
 const commission=goods*fee/100;
 const total=goods+commission+freight;
 return {hectoliters:liters/100,perLiter,goods,commission,total,totalPerLiter:total/liters,trips:Math.ceil(liters/capacity)};
}
