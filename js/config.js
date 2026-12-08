const MOB=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||matchMedia('(pointer:coarse)').matches;
let HS=0;const DMAX=300;
const Q={leaves:MOB?13000:32000,k:MOB?.4:1,sh:MOB?1024:2048,pr:MOB?1.25:1.75};
