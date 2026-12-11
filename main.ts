f=require('fs'),p=f.globSync('/input/*')+''
f.writeFileSync(p.replace(/in/g,'out'),(f.readFileSync(p)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))