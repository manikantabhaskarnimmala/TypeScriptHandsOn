function scopeDiff(){

    var a=30
    const c="constant"
    let l=20
    console.log("Inside of a function "+ a)

    if(true){
        var b=10
        let l1=21;
        const cb="Constant from block";
            console.log(a+b)
            console.log(cb)
            console.log(c)
            console.log(l)
            console.log(l1)
    }
    console.log(" Inside of a block "+ b)
    // console.log(cb); this is not possible beacuse Const is accessible in block scope
    //console.log(l1); this is not possible because let is accessible in block scope

}

scopeDiff();