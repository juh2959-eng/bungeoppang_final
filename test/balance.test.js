// Balance self-check: node test/balance.test.js  (fails loudly when a stage/goal rule breaks)
const fs=require('fs'),path=require('path'),assert=require('assert'),vm=require('vm');
const ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../web/js/data.js'),'utf8')+';this.out={tierOf,stageGoal,STAGES}',ctx);
const {tierOf,stageGoal,STAGES}=ctx.out;
assert.strictEqual(STAGES,100);
assert.strictEqual(tierOf(60),0);assert.strictEqual(tierOf(61),1);assert.strictEqual(tierOf(65),1);assert.strictEqual(tierOf(66),2);assert.strictEqual(tierOf(100),8);
for(let n=2;n<=STAGES;n++)assert.ok(stageGoal(n)>=stageGoal(n-1),`goal drops at stage ${n}: ${stageGoal(n-1)} -> ${stageGoal(n)}`);
console.log('balance ok');
