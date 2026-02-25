Array.prototype.myForEach = function (fn, thisArg) {
    if (typeof fn !== "function") {
        throw new TypeError("callback is not a function");
    }

    for (let i = 0; i < this.length; i++) {
        if (i in this) {
            fn.call(thisArg, this[i], i, this);
        }
    }
};

Array.prototype.myMap = function (fn, thisArg) {
    if (typeof fn !== "function") {
        throw new TypeError("callback is not a function");
    }

    const newArr = new Array(this.length);
    for (let i = 0; i < this.length; i++) {
        if (i in this) {
            newArr[i] = fn.call(thisArg, this[i], i, this);
        }
    }
    return newArr;
};

Array.prototype.myReduce = function (fn, initValue) {
    if (typeof fn !== "function") {
        throw new TypeError("callback is not a function");
    }

    let startingIndex = 0;
    let accumulator;

    if (arguments.length < 2) {
        if (this.length === 0) {
            throw new TypeError("Reduce on empty array with no initial value");
        }

        let found = false;

        for (let i = 0; i < this.length; i++) {
            if (i in this) {
                found = true;
                accumulator = this[i];
                startingIndex = i + 1;
                break;
            }
        }

        if (!found) {
            throw new TypeError("Reduce on empty array with no initial value");
        }
    } else {
        accumulator = initValue;
        startingIndex = 0;
    }

    for (let i = startingIndex; i < this.length; i++) {
        if (i in this) {
            accumulator = fn(accumulator, this[i], i, this);
        }
    }
    return accumulator;
};

Array.prototype.myFlat = function (depth = 1) {
    let result = this.slice();

    let d = 0;

    while (d < depth) {
        let hasArrays = false;
        const temp = [];
        for (let i = 0; i < result.length; i++) {
            if (i in result) {
                if (Array.isArray(result[i])) {
                    temp.push(...result[i]);
                    hasArrays = true;
                } else {
                    temp.push(result[i]);
                }
            }
        }
        result = temp;
        if (!hasArrays) break;
        d++;
    }
    return result;
};

const arr = [1, [2, [3, 4], 5], 6];

console.log(arr.myFlat(2));
