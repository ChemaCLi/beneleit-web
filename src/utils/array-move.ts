export function arrayMove(arr: any[], targetIdx: number, newIdx: number) {
  if (newIdx >= arr.length) {
    var k = newIdx - arr.length + 1;

    while (k--) {
      arr.push(undefined);
    }
  }

  arr.splice(newIdx, 0, arr.splice(targetIdx, 1)[0]);
  return arr;
};
