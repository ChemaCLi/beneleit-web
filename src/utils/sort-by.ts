type Item = { [key: string]: any } | any;
type List = Item[];

export function sortBy(list: List, property: string) {
  return list.sort((a, b) => a[property] - b[property]);
}
