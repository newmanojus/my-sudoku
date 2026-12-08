(function(root){
const range=n=>Array.from({length:n},(_,i)=>i);const rows=range(81).map(i=>Math.floor(i/9)),cols=range(81).map(i=>i%9),boxes=range(81).map(i=>Math.floor(rows[i]/3)*3+Math.floor(cols[i]/3));
const peers=range(81).map(i=>range(81).filter(j=>j!==i&&(rows[i]===rows[j]||cols[i]===cols[j]||boxes[i]===boxes[j])));
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function candidates(a,i){let mask=0;for(const j of peers[i])mask|=1<<a[j];return range(9).map(x=>x+1).filter(x=>!(mask&(1<<x)))}
function count(a,limit=2){a=a.slice();let total=0;function visit(){let idx=-1,best=null;for(let i=0;i<81;i++)if(!a[i]){const c=candidates(a,i);if(!c.length)return;if(best===null||c.length<best.length){idx=i;best=c;if(c.length===1)break}}if(idx<0){total++;return}for(const n of best){a[idx]=n;visit();a[idx]=0;if(total>=limit)return}}visit();return total}
function generate(level){const target={Easy:42,Medium:35,Hard:29,Expert:25}[level]||35;let best=null;for(let trial=0;trial<4;trial++){let r=shuffle([0,1,2]).flatMap(g=>shuffle([0,1,2]).map(i=>3*g+i));let c=shuffle([0,1,2]).flatMap(g=>shuffle([0,1,2]).map(i=>3*g+i));let nums=shuffle([1,2,3,4,5,6,7,8,9]);let solution=r.flatMap(i=>c.map(j=>nums[(i*3+Math.floor(i/3)+j)%9]));let puzzle=solution.slice(),remaining=81;for(const i of shuffle(range(81))){if(remaining<=target)break;let n=puzzle[i];puzzle[i]=0;if(count(puzzle)!==1)puzzle[i]=n;else remaining--}if(!best||remaining<best.remaining)best={puzzle,solution,remaining};if(remaining<=target)break}return best}
const api={generate,count,peers,candidates};if(typeof module!=='undefined')module.exports=api;else root.Sudoku=api;
})(globalThis);
