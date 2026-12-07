class Heap {
    // # makes it private
    #heap = []

    getHeap(){
        //the dots return a copy of the heap
        return [...this.heap]
    }

    #leftChild(index){
        return 2 * index + 1
    }
}