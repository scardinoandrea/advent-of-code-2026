const fs = require('fs');
const path = require('path');

// Switch between 'sample.txt' and 'input.txt'
const rawInput = fs.readFileSync(path.join(__dirname, 'sample.txt'), 'utf-8').trim();
const lines = rawInput.split('\n');

function multiplyIds(groupedIds){
   const keyIterator = groupedIds.keys();

  const firstKey = Number(keyIterator.next().value);
  const secondKey = Number(keyIterator.next().value);
  const thirdKey = Number(keyIterator.next().value);

  return firstKey * secondKey * thirdKey;

}

function solve(data) {
  // P1: 
  // an array of objects: key --> <IDs>, value --> <repetitions>
  let groupedIds = new Map()
  for(let thisId of data){
    groupedIds.set(thisId, groupedIds.has(thisId) ? groupedIds.get(thisId) + 1 : 1)
  }

  // sort repetition desc 
  let groupedIdsDesc = new Map(Array.from(groupedIds).sort((a, b) => b[1] - a[1] ));

  // multiply IDs of first 3
  const result1 = multiplyIds(groupedIdsDesc)

  // P2: 
  let groupedIdsAsc = new Map(Array.from(groupedIds).sort((a, b) => a[1] - b[1] ));

  // multiply IDs of first 3
  const result2 = multiplyIds(groupedIdsAsc)

  return {result1, result2};
}

console.log('Answer:', solve(lines));
