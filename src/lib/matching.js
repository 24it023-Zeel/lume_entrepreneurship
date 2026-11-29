const close=(a,b,max)=>Math.max(0,100-Math.abs(a-b)*100/max);
export function foundationScore(p,q){return Math.round(close(p.depth,q.depth,9)*.45+(p.undertone===q.undertone?100:0)*.30+(p.finish===q.finish?100:60)*.10+(p.skinType===q.skinType?100:60)*.10+(p.coverage===q.coverage?100:60)*.05)}
export function lipstickScore(p,q){return Math.round((p.undertone===q.undertone?100:45)*.4+(p.depth===q.depth?100:65)*.25+(p.style===q.style?100:50)*.25+(p.finish===q.finish?100:60)*.1)}
export function perfumeScore(p,q){return Math.round((p.occasion===q.occasion?100:40)*.35+(p.family===q.family?100:35)*.35+((p.season===q.season||p.season==='all')&&(p.time===q.time||p.time==='both')?100:55)*.2+(p.strength===q.strength?100:60)*.1)}
export function suggest(products,score,query,budget=Infinity){return products.filter(p=>p.price<=budget).map(product=>({product,score:score(product,query)})).sort((a,b)=>b.score-a.score).slice(0,3)}
export function fashionScore(p,q){return Math.round((p.occasion===q.occasion?100:25)*.6+(p.style===q.style?100:55)*.25+(p.colour===q.colour?100:65)*.15)}
