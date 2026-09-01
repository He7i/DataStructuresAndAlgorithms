import { LinkedList } from './LinkedLists.js'

// Scratchpad: edit freely, then `npm start` (or `npm run dev` to re-run on save).
const list = new LinkedList(4)
list.push(7).push(9)
list.unshift(1)

console.log('length:', list.length)
console.log('get(2):', list.get(2)?.value)
console.log('as array:', toArray(list))

list.reverse()
console.log('reversed:', toArray(list))

function toArray(list) {
    const values = []
    let temp = list.head
    while (temp) {
        values.push(temp.value)
        temp = temp.next
    }
    return values
}
