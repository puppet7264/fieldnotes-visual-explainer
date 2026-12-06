import test from 'node:test';
import assert from 'node:assert/strict';
import {simModel} from './model.mjs';
test('B access moves it to MRU without eviction',()=>{const s=simModel({capacity:3,accessIndex:3},'baseline');assert.deepEqual(s.queue,['B','C','A']);assert.equal(s.event,'hit')});
test('D access evicts the least recently used key',()=>{const s=simModel({capacity:3,accessIndex:4},'baseline');assert.deepEqual(s.queue,['D','B','C']);assert.equal(s.event,'miss · evicted A')});
test('capacity slider changes state replay',()=>{const small=simModel({capacity:2,accessIndex:4},'baseline'),large=simModel({capacity:4,accessIndex:4},'baseline');assert.deepEqual(small.queue,['D','B']);assert.deepEqual(large.queue,['D','B','C','A'])});
test('all output remains finite and within capacity',()=>{for(let c=1;c<=5;c++)for(let i=0;i<7;i++){const s=simModel({capacity:c,accessIndex:i},'baseline');assert.ok(s.queue.length<=c);assert.ok(!/NaN|Infinity/.test(JSON.stringify(s)))}});
test('challenge prediction is tied to the next model transition',()=>{assert.equal(simModel({capacity:1,accessIndex:5},'baseline').nextEvicted,'A');assert.notEqual(simModel({capacity:3,accessIndex:5},'baseline').nextEvicted,'A')});
