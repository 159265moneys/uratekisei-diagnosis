import test from 'node:test';
import assert from 'node:assert/strict';
import '../data.js';
import '../details.js';

test('all 16 outcomes provide distinct free value before two locked careers',()=>{
  assert.equal(URA_DETAILS.length,16);
  for(const type of URA_DATA.types){
    const detail=URA_DETAILS[type.id];
    assert.equal(detail.id,type.id);
    assert.ok(detail.headline.length>8);
    assert.equal(detail.weaponDetails.length,3);
    assert.ok(detail.weaponDetails.every(text=>text.length>=10));
    assert.ok(detail.scene.length>=45);
    assert.ok(detail.advice.length>=30);
    assert.ok(detail.careerReason.length>=40);
    assert.ok(type.careers.includes(detail.career),type.name+' free career belongs to its set');
    const locked=type.careers.filter(c=>c!==detail.career).slice(0,2);
    assert.equal(locked.length,2);
    assert.equal(new Set([detail.career,...locked]).size,3);
  }
});
