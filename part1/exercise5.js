// Bài 5: Lọc số lớn hơn ngưỡng

function filterLargeNumbers(numbers, threshold) {

    let result = [];

    for(let i = 0; i < numbers.length; i++) {

        if(numbers[i] > threshold) {

            result.push(numbers[i]);
        }
    }

    return result;
}

console.log(
    filterLargeNumbers([10,25,5,40,15],20)
);

console.log(
    filterLargeNumbers([100,200,300],150)
);