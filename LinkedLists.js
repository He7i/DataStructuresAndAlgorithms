export class Node{
    constructor(value){
        this.value = value
        this.next = null
    }

    
}
export class LinkedList{
    constructor(value){
        const newNode = new Node(value)
        this.head = newNode
        this.tail = this.head
        this.length = 1
    }

    //add value to the end
    push(value){
        const newNode = new Node(value)
        if(!this.head){
            this.head = newNode
            this.tail = newNode
        }else{
            this.tail.next = newNode
            this.tail = newNode
        }
        this.length++
        return this
    }

    //remove value from the end
    pop(){
        if(!this.head) return undefined
        let temp = this.head
        let pre = this.head
        while(temp.next){
            pre = temp
            temp = temp.next
        }
        this.tail = pre
        this.tail.next = null
        this.length--
        if(this.length === 0){
            this.head = null
            this.tail = null
        }
        return temp
    }

    //add value to beginning
    unshift(value){
        const newNode = new Node(value)
        if(!this.head){
            this.head = newNode
            this.tail = newNode
        }else{
            newNode.next = this.head
            this.head = newNode
        }
        this.length++
        return this
    }

    shift(){
        if(!this.head) return undefined
        let temp = this.head
        this.head = this.head.next
        temp.next = null
        this.length--
        if(this.length === 0){
            this.tail = null
        }
        temp.next = null
    }

    //retrieve value at index
    get(index){
        if(index < 0 || index >= this.length) return undefined
        let temp = this.head
        for(let i = 0;i< index;i++){
            temp = temp.next
        }
        return temp
    }

    set(index,value){
        let temp = this.get(index)
        if(temp){
            temp.value = value
            return true
        }
        return false
    }

    //insert at index
    insert(index,value){
        if(index === 0) return this.unshift(value)
        if(index === this.length) return this.push(value)
        if(index < 0 || index > this.length) return false

        const newNode = new Node(value)
        const temp = this.get(index -1)

        newNode.next = temp.next
        temp.next = newNode
        this.length++
        return true
    }

    remove(index){
        if(index < 0 || index >= this.length) return undefined
        if(index === 0) return this.shift()
        if(index === this.length - 1 ) return this.pop()
        
        const before = this.get(index - 1)
        const temp = before.next

        before.next = temp.next
        temp.next = null
        this.length--
        return temp
    }

    reverse(){
        let temp = this.head
        this.head = this.tail
        this.tail = temp

        let next = temp.next
        let prev = null

        for(let i=0;i < this.length;i++){
            next = temp.next
            temp.next = prev
            prev = temp
            temp = next
        }
        return this
    }

    findMiddleNode(){
       let slow = this.head
       let fast = this.head
       
       if(slow === null) return null

       while(fast !== null && fast.next !== null){
          fast = fast.next.next
          slow = slow.next
       }
       return slow

     }

      hasLoop(){
        
        let slow = this.head
        let fast = this.head
        
        while(fast !== null && fast.next != null){
            fast = fast.next.next
            slow = slow.next
            if(fast === slow){
                return true
            }
        }
        return false
    }

    binaryToDecimal(){
	   
	    if(this.head === null) return 0
	    let iterator = this.head
	    let num = iterator.value;
	    iterator = iterator.next
	    while(iterator !== null){
	        num = num *2
	        num = num + iterator.value
	        iterator = iterator.next
	    }
	    
	    return num
	}

}

